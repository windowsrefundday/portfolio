const mount = document.querySelector("[data-security-camera]");
const mobileCameraQuery = window.matchMedia("(max-width: 760px)");

if (mount && !mobileCameraQuery.matches) {
  const [THREE, { GLTFLoader }] = await Promise.all([
    import("three"),
    import("three/addons/loaders/GLTFLoader.js"),
  ]);
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 20);
  camera.position.set(0, 0.7, 1.4);
  camera.lookAt(0, 0.04, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9488, 3.1));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
  keyLight.position.set(1.4, 1.8, 1.3);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xffffff, 1.2);
  fillLight.position.set(-1.4, 0.6, 0.8);
  scene.add(fillLight);

  const modelRoot = new THREE.Group();
  scene.add(modelRoot);

  const pivot = new THREE.Vector3(0, 0.11, -0.16);
  const mountSplitZ = -0.16;
  const pendingAim = { yaw: 0, pitch: 0 };
  const targetAim = { yaw: 0, pitch: 0 };
  const currentAim = { yaw: 0, pitch: 0 };
  let targetZoom = 1;
  let currentZoom = 1;
  let baseScale = 1;
  let gimbal = null;
  let rigRef = null;
  const resize = () => {
    const bounds = mount.getBoundingClientRect();
    const width = Math.max(1, Math.round(bounds.width));
    const height = Math.max(1, Math.round(bounds.height));
    const aspect = width / height;

    camera.left = -aspect;
    camera.right = aspect;
    camera.top = 1;
    camera.bottom = -1;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  const setTargetFromPointer = (event) => {
    const bounds = mount.getBoundingClientRect();
    const anchorX = bounds.left + bounds.width / 2;
    const anchorY = bounds.top + bounds.height / 2;
    const spanX = Math.max(anchorX, window.innerWidth - anchorX, 1);
    const spanY = Math.max(anchorY, window.innerHeight - anchorY, 1);
    const x = (event.clientX - anchorX) / spanX;
    const y = (event.clientY - anchorY) / spanY;

    pendingAim.yaw = THREE.MathUtils.clamp(x * 0.62, -0.58, 0.58);
    pendingAim.pitch = THREE.MathUtils.clamp(y * 0.4 - 0.18, -0.34, 0.38);

    const pixelDist = Math.hypot(event.clientX - anchorX, event.clientY - anchorY);
    const maxDist = Math.hypot(spanX, spanY);
    const normDist = Math.min(pixelDist / maxDist, 1);
    targetZoom = 1 + normDist * 0.08;

    targetAim.yaw = pendingAim.yaw;
    targetAim.pitch = pendingAim.pitch;
  };

  const cloneMaterial = (material) => {
    const clone = material.clone();
    clone.side = THREE.DoubleSide;
    return clone;
  };

  const pushVertex = (arrays, geometry, index) => {
    const position = geometry.getAttribute("position");
    const normal = geometry.getAttribute("normal");
    const uv = geometry.getAttribute("uv");

    arrays.position.push(position.getX(index), position.getY(index), position.getZ(index));

    if (normal) {
      arrays.normal.push(normal.getX(index), normal.getY(index), normal.getZ(index));
    }

    if (uv) {
      arrays.uv.push(uv.getX(index), uv.getY(index));
    }
  };

  const makeGeometry = (arrays) => {
    if (!arrays.position.length) return null;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(arrays.position, 3));

    if (arrays.normal.length) {
      geometry.setAttribute("normal", new THREE.Float32BufferAttribute(arrays.normal, 3));
    } else {
      geometry.computeVertexNormals();
    }

    if (arrays.uv.length) {
      geometry.setAttribute("uv", new THREE.Float32BufferAttribute(arrays.uv, 2));
    }

    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  };

  const splitMeshGeometry = (sourceMesh, root) => {
    const sourceGeometry = sourceMesh.geometry.index
      ? sourceMesh.geometry.toNonIndexed()
      : sourceMesh.geometry.clone();
    const rootInverse = root.matrixWorld.clone().invert();
    const localMatrix = rootInverse.multiply(sourceMesh.matrixWorld);
    sourceGeometry.applyMatrix4(localMatrix);

    const fixed = { position: [], normal: [], uv: [] };
    const moving = { position: [], normal: [], uv: [] };
    const position = sourceGeometry.getAttribute("position");

    for (let i = 0; i < position.count; i += 3) {
      const centroidZ = (position.getZ(i) + position.getZ(i + 1) + position.getZ(i + 2)) / 3;
      const target = centroidZ <= mountSplitZ ? fixed : moving;

      pushVertex(target, sourceGeometry, i);
      pushVertex(target, sourceGeometry, i + 1);
      pushVertex(target, sourceGeometry, i + 2);
    }

    sourceGeometry.dispose();

    return {
      fixed: makeGeometry(fixed),
      moving: makeGeometry(moving),
    };
  };

  const translateGeometryForGimbal = (geometry) => {
    geometry.translate(-pivot.x, -pivot.y, -pivot.z);
    return geometry;
  };

  const buildCameraRig = (loadedScene) => {
    loadedScene.updateWorldMatrix(true, true);

    const rig = new THREE.Group();
    const fixedMount = new THREE.Group();
    const movingBody = new THREE.Group();
    gimbal = new THREE.Group();
    gimbal.position.copy(pivot);

    loadedScene.traverse((node) => {
      if (!node.isMesh) return;

      const materialName = Array.isArray(node.material)
        ? node.material.map((material) => material.name).join(" ")
        : node.material.name;
      const isGlass = materialName.includes("glass");
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      const material = cloneMaterial(materials[0]);

      if (isGlass) {
        const geometry = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone();
        const rootInverse = loadedScene.matrixWorld.clone().invert();
        geometry.applyMatrix4(rootInverse.multiply(node.matrixWorld));
        movingBody.add(new THREE.Mesh(translateGeometryForGimbal(geometry), material));
        return;
      }

      const parts = splitMeshGeometry(node, loadedScene);

      if (parts.fixed) {
        fixedMount.add(new THREE.Mesh(parts.fixed, material));
      }

      if (parts.moving) {
        movingBody.add(new THREE.Mesh(translateGeometryForGimbal(parts.moving), material));
      }
    });

    gimbal.add(movingBody);
    rig.add(fixedMount, gimbal);
    return rig;
  };

  const frameModel = (model) => {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const largestAxis = Math.max(size.x, size.y, size.z);

    model.position.sub(center);
    model.scale.setScalar(1.82 / largestAxis);
    model.rotation.set(0, 0, 0);
  };

  const render = () => {
    if (gimbal) {
      currentAim.yaw = targetAim.yaw;
      currentAim.pitch = targetAim.pitch;
      gimbal.rotation.set(currentAim.pitch, currentAim.yaw, 0, "YXZ");
    }

    if (rigRef) {
      currentZoom = THREE.MathUtils.lerp(currentZoom, targetZoom, 0.06);
      rigRef.scale.setScalar(baseScale * currentZoom);
    }

    renderer.render(scene, camera);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", setTargetFromPointer, { passive: true });

  const loader = new GLTFLoader();
  loader.load(
    "assets/security-camera/security_camera_01_1k.gltf",
    (gltf) => {
      const rig = buildCameraRig(gltf.scene);
      frameModel(rig);
      modelRoot.add(rig);
      rigRef = rig;
      baseScale = rig.scale.x;
      mount.classList.add("is-loaded");
      renderer.setAnimationLoop(render);
    },
    undefined,
    () => {
      mount.classList.add("is-unavailable");
    },
  );
}
