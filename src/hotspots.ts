import * as T from "three";
import { rooms } from "./gallery";

import { activities } from "./services";
const titles = [
  "Residential",
  "Commercial",
  "Rentals",
  "Supplies",
  "Reception",
];
const positions = [
  [-8.55, 0.14, 5.9],
  [8.9, 0.22, 5],
  [-10, 1.5, -5],
  [10.16, 1.62, -5],
  [0, 1.87, -8.24],
  [-11, 1.36, 5],
  [10, 1.84, 6.7],
  [-10, 2.71, -5.9],
  [10.17, 2.97, -5],
];
// Markers are projected into the tour viewport and mirrored by keyboard controls.
export function hotspots(
  host: HTMLElement,
  scene: T.Scene,
  camera: T.Camera,
  activate: (index: number, details: boolean) => void,
) {
  const layer = document.createElement("div");
  layer.className = "hotspots";
  host.append(layer);
  const ray = new T.Raycaster(),
    direction = new T.Vector3(),
    point = new T.Vector3();
  const tags = [
    ...titles,
    ...activities,
    "Cleaning options",
    "Office cleaning",
    "Rental details",
    "Supply details",
  ].map((title, k) => {
    const i = k % 5;
    const room = rooms[i];
    const target =
      k >= 5
        ? new T.Vector3(...positions[k - 5])
        : room
          ? new T.Vector3(room[0] * 3.25, 2.22, room[1] + 1.35)
          : new T.Vector3(0, 2.15, -8.3);
    const button = document.createElement("button");
    button.type = "button";
    button.hidden = true;
    button.textContent = title;
    button.addEventListener("click", () => activate(i, k >= 10));
    layer.append(button);
    return { target, button };
  });
  function update(zone: number, paused: boolean) {
    const width = host.clientWidth,
      height = host.clientHeight;
    const used: { x: number; y: number }[] = [];
    tags.forEach(({ target, button }, k) => {
      const i = k % 5;
      const hide = () => {
        button.hidden = true;
      };
      if (paused || (zone < 0 ? k >= 5 : k < 5 || i !== zone)) return hide();
      point.copy(target).project(camera);
      if (
        Math.abs(point.x) > 1 ||
        Math.abs(point.y) > 0.94 ||
        Math.abs(point.z) > 1
      )
        return hide();
      const x = Math.max(85, Math.min(width - 85, ((point.x + 1) * width) / 2)),
        y = ((1 - point.y) * height) / 2;
      if (
        y < 88 ||
        y > height - 108 ||
        used.some((v) => Math.abs(v.x - x) < 175 && Math.abs(v.y - y) < 50)
      )
        return hide();
      direction.subVectors(target, camera.position);
      ray.far = direction.length() - 0.12;
      ray.set(camera.position, direction.normalize());
      const hit = ray
        .intersectObjects(scene.children, true)
        .find((h) => h.object.userData.zone !== i);
      if (hit) return hide();
      button.hidden = false;
      button.style.left = x + "px";
      button.style.top = y + "px";
      used.push({ x, y });
    });
  }
  return { update, dispose: () => layer.remove() };
}
