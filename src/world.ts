import * as T from "three";

export function mount(host: HTMLElement, ids: string[], fallback: () => void) {
  const canvas = document.createElement("canvas");
  const lightMode = innerWidth < 1024 || navigator.hardwareConcurrency <= 4;
  const context = canvas.getContext("webgl2", {
    antialias: !lightMode,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context });
  renderer.setClearColor(0xffffff);
  renderer.setPixelRatio(Math.min(devicePixelRatio, lightMode ? 1 : 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(27, 1.5, 0.5, 65);
  const sun = new T.DirectionalLight(0xffeed8, 2.55);
  sun.position.set(-8, 10, 16);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -15,
    right: 15,
    top: 15,
    bottom: -15,
  });
  sun.shadow.mapSize.setScalar(lightMode ? 512 : 1024);
  sun.shadow.radius = 3;
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.03;
  scene.add(sun, new T.HemisphereLight(0xffffff, 0xe1d5c9, 1.65));
  const cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 24);
  const cube: T.BufferGeometry = new T.BoxGeometry();
  const mats = new Map<string, T.MeshStandardMaterial>();
  let room = -1;
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color = "#eeeae4",
  ) {
    const key = color + room;
    if (!mats.has(key))
      mats.set(
        key,
        new T.MeshStandardMaterial({
          color,
          roughness:
            color === windowTint
              ? 0.12
              : color === metal
                ? 0.26
                : color === floor
                  ? 0.21
                  : color === blue
                    ? 0.36
                    : color === oak
                      ? 0.57
                      : 0.79,
          metalness: color === metal ? 0.62 : 0,
          transparent: color === windowTint,
          opacity: color === windowTint ? 0.32 : 1,
          depthWrite: color !== windowTint,
          emissive: color === "#fff7d4" ? 0x493423 : 0,
        }),
      );
    const obj = new T.Mesh(cube, mats.get(key));
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.castShadow = color !== windowTint;
    obj.receiveShadow = true;
    obj.userData.room = room;
    scene.add(obj);
    return obj;
  }
  const oak = "#c5986d",
    blue = "#6e8fef",
    glass = "#a6c3ea",
    windowTint = "#8fb6df",
    floor = "#c5cbd2",
    metal = "#8594aa";
  for (const y of [0, 8]) box(0, y, 0, 18.6, 0.28, 6.5);
  for (const sign of [-1, 1]) box(sign * 5.35, 4, 0, 7.9, 0.28, 6.5);
  box(0, 4, -2.83, 2.8, 0.28, 0.84);
  box(0, 6, -3, 2.9, 4, 0.14, oak);
  for (let i = 0; i < 4; i++) {
    room = i;
    const x = i % 2 ? 5.2 : -5.2,
      y = i < 2 ? 4 : 0;
    box(x, y + 2, -3, 7.6, 4, 0.15, oak);
    for (let k = -8; k <= 8; k++)
      box(x + k * 0.42, y + 2, -2.86, 0.09, 4, 0.15, "#dcba93");
    for (const side of [-1, 1]) {
      box(
        x + side * 3.65,
        y + 2,
        0,
        0.12,
        4,
        6,
        side * x > 0 ? windowTint : "#eeeae4",
      );
      box(x + side * 3.65, y + 2, 2.9, 0.2, 4, 0.2);
    }
    // Tall mullions, recessed floor joints and a continuous ceiling reveal.
    const outer = x + Math.sign(x) * 3.65;
    for (const z of [-1.55, 0, 1.55])
      box(outer, y + 2, z, 0.15, 3.76, 0.065, metal);
    box(x, y + 3.72, -2.58, 6.9, 0.045, 0.15, "#fff7d4");
    for (let j = -2; j <= 2; j++)
      box(
        x + j * 1.4,
        y + 0.152,
        0,
        1.385,
        0.025,
        5.96,
        i === 1 ? floor : "#dfd7cf",
      );
    if (i === 0) {
      box(x, 4.18, 0.7, 5.6, 0.05, 3.5, "#cfbaa3");
      box(x, 5, -1.25, 5, 1.6, 0.5);
      for (const k of [-1, 0, 1])
        box(x + 1.65 * k, 4.57, -0.2, 1.6, 0.84, 1.7, "#fffaf3");
      box(x, 4.42, 1.65, 1, 0.44, 1, oak).geometry = cylinder;
      box(x, 4.7, 1.65, 2, 0.14, 1.25, oak).geometry = cylinder;
      for (const k of [-1, 1])
        box(
          x + k * 1.6,
          5.25,
          -0.72,
          0.85,
          0.8,
          0.26,
          k === 1 ? glass : oak,
        ).rotation.x = -0.24;
      box(x + 2, 7.22, -1, 0.04, 1.34, 0.04, oak);
      box(x + 2, 6.55, -1, 0.94, 0.42, 0.94, "#fff7d4").geometry = cylinder;
    } else if (i === 1) {
      box(x, 5.95, -2.7, 6.35, 3.32, 0.06, "#c1d6ed");
      for (let j = -2; j <= 2; j++)
        box(x + 1.48 * j, 5.95, -2.61, 0.065, 3.35, 0.07, metal);
      for (const k of [-1, 1]) {
        const a = x + 1.55 * k;
        box(a, 5.3, 0, 2.8, 0.14, 1.6);
        for (const j of [-1, 1]) box(a + j, 4.72, 0, 0.13, 1.2, 1.45, oak);
        box(a, 5.94, 0, 1.45, 0.95, 0.11, "#344560");
        box(a, 5.47, 0, 0.16, 0.38, 0.15);
        box(a, 4.39, 1.5, 0.16, 0.6, 0.16, oak);
        box(a, 4.7, 1.5, 1, 0.25, 1, glass);
        box(a, 5.12, 2, 1, 1, 0.12, glass);
      }
    } else if (i === 2) {
      box(x, 0.92, 0.7, 4.8, 1.55, 1.55, "#decfbc");
      box(x, 1.75, 0.7, 5, 0.14, 1.7);
      // Unbranded floor cleaner beside the pickup desk.
      const machine = x + 2.52;
      box(machine, 0.39, 2, 1.24, 0.45, 1.24, "#35425b").geometry = cylinder;
      box(machine, 0.77, 2, 1, 0.48, 1, blue).geometry = cylinder;
      box(machine, 1.85, 1.56, 0.12, 2.16, 0.12, metal).rotation.x = -0.45;
      box(machine, 2.8, 1.1, 1, 0.15, 0.15, "#35425b");
      for (let n = 0; n < 16; n++)
        box(x - 2.2 + n * 0.23, 0.95, 1.52, 0.09, 1.35, 0.12, oak);
    } else {
      for (let k = 0; k < 4; k++) {
        box(x, 0.4 + k * 0.85, -1.1, 6, 0.12, 1.3, oak);
        for (let j = -3; j <= 3; j++) {
          const product = box(
            x + j * 0.8,
            0.71 + k * 0.85,
            -1,
            0.7,
            0.5,
            0.95,
            (j + k) % 3 ? "#fbf8ed" : glass,
          );
          if (k % 2) {
            product.geometry = cylinder;
            if (k === 1) {
              product.scale.set(0.44, 0.5, 0.44);
              box(x + j * 0.8, 1.9, -1, 0.21, 0.18, 0.21, "#39529a").geometry =
                cylinder;
            }
          }
        }
      }
    }
  }
  room = -1;
  // Soft footprint on the white studio floor, shared by every shot.
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 256;
  shadowCanvas.height = 128;
  const brush = shadowCanvas.getContext("2d")!;
  brush.filter = "blur(10px)";
  brush.fillStyle = "rgba(36,46,65,.34)";
  brush.fillRect(28, 30, 200, 68);
  const shadowMap = new T.CanvasTexture(shadowCanvas);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(24, 12),
    new T.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.17;
  scene.add(shadow);
  // Open stairwell and curved blue stringers connect the galleries.
  for (let k = 0; k < 18; k++) {
    const y = 0.22 * k;
    const x = 0.16 * Math.sin(k * 0.36);
    box(x, 0.16 + y / 2, 4.18 - k * 0.38, 2.44, y + 0.2, 0.36, blue);
    for (const sign of [-1, 1])
      box(x + sign * 1.2, 0.69 + y, 4.18 - k * 0.38, 0.12, 1.15, 0.35, blue);
  }
  const foliage = new T.IcosahedronGeometry(0.54, 0);
  for (let i = 0; i < 4; i++) {
    room = i;
    const x = i % 2 ? 8.4 : -8.4,
      y = i < 2 ? 4 : 0;
    box(x, y + 0.44, 2.54, 1.14, 0.67, 1.12);
    box(x, y + 1.46, 2.54, 0.12, 1.7, 0.12, "#775437");
    for (let k = 0; k < 9; k++) {
      const leaf = box(
        x + 0.39 * Math.cos(k * 2.4),
        y + 1.95 + k * 0.115,
        2.54 + 0.33 * Math.sin(k * 2.4),
        1,
        0.95,
        1,
        k % 2 ? "#718456" : "#869468",
      );
      leaf.geometry = foliage;
    }
  }
  // Batch repeated slats, foliage and fixtures per room, retaining room picking.
  const groups = new Map<string, T.Mesh[]>();
  for (const child of scene.children) {
    if (!(child instanceof T.Mesh) || child === shadow) continue;
    const key = child.geometry.uuid + child.material.uuid;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(child);
  }
  const batches: T.InstancedMesh[] = [];
  for (const parts of groups.values()) {
    if (parts.length < 2) continue;
    const first = parts[0];
    const batch = new T.InstancedMesh(
      first.geometry,
      first.material,
      parts.length,
    );
    batch.userData.room = first.userData.room;
    batch.castShadow = first.castShadow;
    batch.receiveShadow = true;
    parts.forEach((part, i) => {
      part.updateMatrix();
      batch.setMatrixAt(i, part.matrix);
      scene.remove(part);
    });
    batches.push(batch);
    scene.add(batch);
  }
  host.append(canvas);
  const ray = new T.Raycaster();
  let highlight = -1,
    frame = 0;
  // World-space eye and aim pairs set each shot's distance and sight line.
  const shot = (eye: number[], look: number[], ms: number) => ({
    eye: new T.Vector3().fromArray(eye),
    look: new T.Vector3().fromArray(look),
    ms,
  });
  const overview = shot([5.8, 10.2, 31], [0, 4, 0], 760);
  const rooms = [
    shot([-1.8, 7.9, 15.6], [-4.9, 5.9, 0], 690),
    shot([2.6, 7.1, 15], [5, 5.85, 0], 740),
    shot([-2.4, 4, 15.6], [-4.65, 2, 0.45], 780),
    shot([2, 3.6, 14.8], [5, 2, 0], 700),
  ];
  const target = overview.look.clone();
  camera.position.copy(overview.eye);
  const startEye = camera.position.clone(),
    startLook = target.clone();
  let destination = overview,
    started = 0,
    travel = 0;
  function focus(index: number) {
    const next = rooms[index] ?? overview;
    if (next === destination) return;
    destination = next;
    startEye.copy(camera.position);
    startLook.copy(target);
    started = performance.now();
    travel = Math.min(1, startLook.distanceTo(next.look) / 9);
    host.dataset.shot = ids[index] ?? "overview";
    request();
  }
  function draw(time: number) {
    frame = 0;
    const rect = host.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight || document.hidden) return;
    const t = T.MathUtils.clamp((time - started) / destination.ms, 0, 1);
    const eased = t * t * (3 - 2 * t);
    camera.position.lerpVectors(startEye, destination.eye, eased);
    // Pull back across the stair before settling into the opposite wing.
    const arc = Math.sin(Math.PI * eased) * travel;
    camera.position.z += arc * 4;
    camera.position.y += arc * 1.35;
    target.lerpVectors(startLook, destination.look, eased);
    camera.lookAt(target);
    renderer.render(scene, camera);
    if (t < 1) request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    request();
  }
  function pick(e: PointerEvent | MouseEvent) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ),
      camera,
    );
    return (
      ray
        .intersectObjects(scene.children, false)
        .find((hit) => hit.object.userData.room >= 0)?.object.userData.room ??
      -1
    );
  }
  function hover(e: PointerEvent) {
    const next = e.type === "pointerleave" ? -1 : pick(e);
    if (next === highlight) return;
    highlight = next;
    canvas.style.cursor = next < 0 ? "default" : "pointer";
    mats.forEach((mat, key) =>
      mat.emissive.set(
        next >= 0 && key.slice(7) === String(next) ? 0x273960 : 0,
      ),
    );
    request();
  }
  function visit(e: MouseEvent) {
    const id = ids[pick(e)];
    if (id) {
      focus(ids.indexOf(id));
      location.hash = id;
    }
  }
  canvas.setAttribute("aria-hidden", "true");
  canvas.addEventListener("pointermove", hover);
  canvas.addEventListener("pointerleave", hover);
  canvas.addEventListener("click", visit);
  canvas.addEventListener("webglcontextlost", fallback);
  const visibility = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) request();
  });
  visibility.observe(host);
  document.addEventListener("visibilitychange", request);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return {
    focus,
    dispose: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", request);
      shadowMap.dispose();
      shadow.geometry.dispose();
      shadow.material.dispose();
      canvas.removeEventListener("pointermove", hover);
      canvas.removeEventListener("pointerleave", hover);
      canvas.removeEventListener("click", visit);
      canvas.removeEventListener("webglcontextlost", fallback);
      batches.forEach((batch) => batch.dispose());
      cylinder.dispose();
      cube.dispose();
      foliage.dispose();
      mats.forEach((mat) => mat.dispose());
      sun.shadow.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
