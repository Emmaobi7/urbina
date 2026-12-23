import { hotspots } from "./hotspots";
import * as T from "three";
import { gallery, rooms } from "./gallery";

export type Walk = NonNullable<ReturnType<typeof start>>;
export function start(
  host: HTMLElement,
  zone: (i: number) => void,
  moved: () => void,
  inspect: (i: number) => void,
  lost: () => void,
  activity: (i: number) => void,
) {
  const canvas = document.createElement("canvas");
  const small = innerWidth < 850 || navigator.hardwareConcurrency <= 4;
  const context = canvas.getContext("webgl2", { antialias: !small });
  if (!context) return null;
  const engine = new T.WebGLRenderer({ canvas, context });
  engine.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 1.5));
  engine.shadowMap.enabled = !small;
  engine.shadowMap.autoUpdate = false;
  engine.shadowMap.needsUpdate = true;
  const scene = new T.Scene();
  scene.background = new T.Color("#e5effc");
  const camera = new T.PerspectiveCamera(67, 1, 0.045, 55);
  camera.rotation.order = "YXZ";
  const keys = new Set<string>();
  const ray = new T.Raycaster();
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let frame = 0,
    last = 0,
    paused = false,
    disposed = false,
    current = -1,
    hasMoved = false;
  let yaw = 0,
    pitch = 0;
  const layout = gallery(scene, request, small);
  host.append(canvas);
  const tags = hotspots(host, scene, camera, (i, details) => {
    started();
    if (details) inspect(i);
    else if (current === i) activity(i);
    else jump(i);
  });
  function demonstrate(i: number, value: number) {
    layout.demonstrate(i, value);
    request();
  }
  function frameActivity(i: number) {
    jump(i);
    if (i === 0) camera.position.set(-6.45, 1.6, 6.76);
    if (i === 1) camera.position.set(6.2, 1.6, 5);
    if (i < 2) pitch = -0.56;
    request();
  }
  function request() {
    if (!disposed && !frame) frame = requestAnimationFrame(draw);
  }
  function blocked(x: number, z: number) {
    return (
      Math.abs(x) > 13.25 ||
      Math.abs(z) > 11.38 ||
      layout.blocks.some(
        ([a, b, c, d]) =>
          x > a - 0.34 && x < b + 0.34 && z > c - 0.34 && z < d + 0.34,
      )
    );
  }
  function move(forward: number, side: number, turn: number) {
    yaw += turn;
    const p = camera.position;
    const x = p.x + side * Math.cos(yaw) - forward * Math.sin(yaw);
    const z = p.z - forward * Math.cos(yaw) - side * Math.sin(yaw);
    if (!blocked(x, p.z)) p.x = x;
    if (!blocked(p.x, z)) p.z = z;
    const next =
      Math.abs(p.x) > 4.3
        ? (p.z > 0 ? 0 : 2) + (p.x > 0 ? 1 : 0)
        : p.z < -6.3
          ? 4
          : -1;
    if (next !== current) {
      current = next;
      zone(next);
    }
  }
  function draw(time: number) {
    frame = 0;
    if (document.hidden || disposed) return;
    const dt = Math.min(0.05, (time - last) / 1000);
    last = time;
    if (!paused && keys.size) {
      const held = (...codes: string[]) =>
        Number(codes.some((code) => keys.has(code)));
      move(
        (held("KeyW", "ArrowUp") - held("KeyS", "ArrowDown")) * dt * 3.9,
        (held("KeyD") - held("KeyA")) * dt * 3.9,
        (held("ArrowLeft") - held("ArrowRight")) * dt * 1.65,
      );
      request();
    }
    camera.rotation.set(pitch, yaw, 0);
    if (layout.slide(camera.position.x, camera.position.z, dt, reduced.matches))
      request();
    engine.render(scene, camera);
    tags.update(current, paused);
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.fov = w < h ? 85 : 65;
    camera.updateProjectionMatrix();
    engine.setSize(w, h, false);
    request();
  }
  let drag:
    | { x: number; y: number; id: number; angle: number; tilt: number }
    | undefined;
  function reset() {
    keys.clear();
    drag = undefined;
  }
  function jump(i: number) {
    reset();
    current = i;
    const room = rooms[i];
    camera.position.set(
      room ? room[0] * 5.45 : 0,
      1.63,
      room ? room[1] : i === 4 ? -6.55 : 11.1,
    );
    yaw = room ? (-room[0] * Math.PI) / 2 : 0;
    pitch = room ? -0.075 : 0.04;
    layout.slide(camera.position.x, camera.position.z, 0, true);
    zone(i);
    request();
  }
  function started() {
    if (!hasMoved) {
      hasMoved = true;
      moved();
    }
  }
  function press(code: string, on: boolean) {
    if (paused) return;
    if (on) {
      started();
      keys.add(code);
      request();
    } else keys.delete(code);
  }
  function step(code: string) {
    if (paused) return;
    started();
    move(
      code === "ArrowUp" ? 0.42 : code === "ArrowDown" ? -0.42 : 0,
      0,
      code === "ArrowLeft" ? 0.25 : code === "ArrowRight" ? -0.25 : 0,
    );
    request();
  }
  function keyboard(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey || paused) return;
    if (
      ![
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "KeyW",
        "KeyA",
        "KeyS",
        "KeyD",
      ].includes(e.code)
    )
      return;
    e.preventDefault();
    press(e.code, e.type === "keydown");
  }
  function cursor(e: PointerEvent) {
    if (paused || drag || e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) * 2) / rect.width - 1,
        1 - ((e.clientY - rect.top) * 2) / rect.height,
      ),
      camera,
    );
    const hit = ray.intersectObjects(scene.children, true)[0];
    canvas.style.cursor =
      hit && hit.object.userData.zone >= 0 ? "pointer" : "grab";
  }
  function down(e: PointerEvent) {
    if (paused || !e.isPrimary) return;
    canvas.style.cursor = "grabbing";
    canvas.setPointerCapture(e.pointerId);
    drag = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      angle: yaw,
      tilt: pitch,
    };
  }
  function look(e: PointerEvent) {
    if (!drag || paused || e.pointerId !== drag.id) return;
    started();
    yaw = drag.angle - (e.clientX - drag.x) * 0.005;
    pitch = T.MathUtils.clamp(
      drag.tilt - (e.clientY - drag.y) * 0.004,
      -0.92,
      0.85,
    );
    request();
  }
  function up(e: PointerEvent) {
    if (!drag || e.pointerId !== drag.id) return;
    const click = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7;
    drag = undefined;
    canvas.style.cursor = "grab";
    if (!click || paused) return;
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        (2 * (e.clientX - bounds.left)) / bounds.width - 1,
        1 - (2 * (e.clientY - bounds.top)) / bounds.height,
      ),
      camera,
    );
    const hit = ray.intersectObjects(scene.children, true)[0];
    if (!hit) return;
    const i = hit.object.userData.zone;
    if (i >= 0) {
      started();
      if (i === current) inspect(i);
      else jump(i);
    } else if (hit.point.y < 0.12) {
      const delta = hit.point.clone().sub(camera.position);
      const distance = Math.hypot(delta.x, delta.z);
      if (distance < 0.15) return;
      const stride = Math.min(distance, reduced.matches ? 0.5 : 2.4);
      for (let n = 0; n < 12; n++)
        move(
          ((-delta.x * Math.sin(yaw) - delta.z * Math.cos(yaw)) * stride) /
            distance /
            12,
          ((delta.x * Math.cos(yaw) - delta.z * Math.sin(yaw)) * stride) /
            distance /
            12,
          0,
        );
      started();
      request();
    }
  }
  const events = new AbortController(),
    opts = { signal: events.signal };
  window.addEventListener("keydown", keyboard, opts);
  window.addEventListener("keyup", keyboard, opts);
  window.addEventListener("blur", reset, opts);
  document.addEventListener(
    "visibilitychange",
    () => {
      reset();
      request();
    },
    opts,
  );
  canvas.addEventListener("webglcontextlost", lost, opts);
  canvas.addEventListener("pointerdown", down, opts);
  canvas.addEventListener("pointermove", look, opts);
  canvas.addEventListener("pointermove", cursor, opts);
  canvas.addEventListener("pointerup", up, opts);
  canvas.addEventListener("pointercancel", reset, opts);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  jump(-1);
  return {
    jump,
    demonstrate,
    frameActivity,
    press,
    step,
    pause(value: boolean) {
      paused = value;
      request();
      reset();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      events.abort();
      observer.disconnect();
      tags.dispose();
      layout.dispose();
      engine.dispose();
      canvas.remove();
    },
  };
}
