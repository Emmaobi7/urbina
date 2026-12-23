import { finishes } from "./finishes";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const rooms = [
  [-1, 5],
  [1, 5],
  [-1, -5],
  [1, -5],
];
export function gallery(scene: T.Scene, render: () => void, small: boolean) {
  const blocks: number[][] = [];
  const machine = new T.Group();
  machine.position.set(-10, 0, -5);
  scene.add(machine);
  const panels: T.Group[] = [];
  const marks: T.Mesh[] = [];
  const cabinet: T.Group[] = [];
  function collect(group: T.Group, start: number) {
    group.updateMatrixWorld();
    for (const item of scene.children.slice(start)) {
      item.castShadow = false;
      group.attach(item);
    }
  }
  const cube = new T.BoxGeometry(),
    circle = new T.CylinderGeometry(0.5, 0.5, 1, 32);
  const round = new RoundedBoxGeometry(1, 1, 1, 1, 0.11);
  const materials = new Map<string, T.Material>();
  const maps: T.Texture[] = [];
  const sky = "#dbedfd",
    white = "#fbf8ef",
    blue = "#39529a",
    oak = "#c39468",
    ink = "#243650",
    chrome = "#96a6b6";
  let zone = -1,
    alive = true;
  function texture(
    w: number,
    h: number,
    paint: (ctx: CanvasRenderingContext2D) => void,
  ) {
    const surface = document.createElement("canvas");
    surface.width = w;
    surface.height = h;
    // Keep the one-time grain and light-map painting off the WebGL command queue.
    paint(surface.getContext("2d", { willReadFrequently: true })!);
    const map = new T.CanvasTexture(surface);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    maps.push(map);
    return map;
  }
  const { wood, floor, linen, rug, marble, metal, studio } = finishes(
    texture,
    small,
  );
  scene.environment = studio;
  scene.environmentIntensity = 0.44;
  const garden = new T.TextureLoader().load(
    small ? "/garden-small.webp" : "/garden.webp",
    () => {
      if (alive) render();
    },
  );
  maps.push(garden);
  garden.colorSpace = T.SRGBColorSpace;
  const landscape = new T.MeshBasicMaterial({ map: garden });
  const glow = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#fff");
    g.addColorStop(1, "#fff0");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  function mat(color: string) {
    if (color === chrome) return metal;
    if (!materials.has(color)) {
      const material =
        color === sky || color === "#fff4cd"
          ? new T.MeshBasicMaterial({ color })
          : new T.MeshStandardMaterial({
              color: color === oak ? "white" : color,
              roughness: color === blue ? 0.39 : 0.78,
              map: color === oak ? wood : null,
            });
      materials.set(color, material);
    }
    return materials.get(color)!;
  }
  function part(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string | T.Material,
    geo: T.BufferGeometry = cube,
    solid = false,
  ) {
    const mesh = new T.Mesh(
      geo,
      typeof color === "string" ? mat(color) : color,
    );
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.userData.zone = zone;
    mesh.receiveShadow = true;
    mesh.castShadow = y < 4.4 && y > 0.05;
    scene.add(mesh);
    if (solid) blocks.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2]);
    return mesh;
  }
  const plane = new T.PlaneGeometry();
  const shade = new T.MeshBasicMaterial({
    map: glow,
    color: 0x473729,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });
  function shadow(x: number, z: number, w: number, d: number) {
    part(x, 0.013, z, w, d, 1, shade, plane).rotation.x = -Math.PI / 2;
  }
  function print(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    angle: number,
    text: string,
    number = "",
  ) {
    const map = texture(1024, 256, (c) => {
      c.fillStyle = blue;
      c.fillRect(0, 0, 1024, 256);
      c.fillStyle = "#aec9ff";
      c.font = "bold 66px sans-serif";
      c.fillText(number, 48, 151);
      c.fillStyle = "white";
      c.font = "bold 82px sans-serif";
      c.textAlign = "center";
      c.fillText(text, number ? 570 : 512, 154, number ? 780 : 950);
    });
    part(x, y, z, w, h, 1, new T.MeshBasicMaterial({ map }), plane).rotation.y =
      angle;
  }
  const leaf = new T.IcosahedronGeometry(0.5, 0);
  const pot = new T.CylinderGeometry(0.5, 0.38, 1, 28);
  const globe = new T.SphereGeometry(0.5, 18, 12);
  const slab = cube.clone();
  slab.setAttribute("uv1", slab.attributes.uv.clone());
  function plant(x: number, z: number) {
    shadow(x, z, 2.1, 2.1);
    part(x, 0.38, z, 0.76, 0.76, 0.76, marble, pot, true);
    part(x, 0.77, z, 0.69, 0.018, 0.69, "#493e33", circle);
    part(x, 1.38, z, 0.062, 1.3, 0.062, oak, circle);
    const count = small ? 8 : 14;
    for (let j = 0; j < count; j++) {
      const a = j * 2.4;
      const b = part(
        x + Math.cos(a) * 0.165,
        1.32 + (j / count) * 0.96,
        z + Math.sin(a) * 0.165,
        0.025,
        1.02,
        0.025,
        oak,
        circle,
      );
      b.rotation.z = -Math.cos(a) * 0.39;
      b.rotation.x = Math.sin(a) * 0.39;
      for (let i = 0; i < 12; i++) {
        const phi = i * 2.4 + a,
          r = 0.37 + Math.sin(i * 17 + j) * 0.18;
        const piece = part(
          x + Math.cos(a) * r + Math.cos(phi) * 0.18,
          1.48 + (j / count) * 0.96 + i * 0.057,
          z + Math.sin(a) * r + Math.sin(phi) * 0.18,
          0.112,
          0.27,
          0.058,
          ["#49603d", "#8ba059", "#677d41"][i % 3],
          leaf,
        );
        piece.rotation.set(Math.sin(phi) * 1.15, phi, Math.cos(phi) * 1.28);
      }
    }
  }
  part(0, -0.1, 0, 28, 0.2, 24, floor, slab);
  // Garden planes stand outside the envelope so mouldings and planting beds
  // move independently of the distant tree line.
  part(0, 3, -21, 54, 18, 1, landscape, plane);
  part(0, -0.15, 0, 54, 0.1, 48, "#83935d");
  for (const side of [-1, 1]) {
    part(side * 23, 3, 0, 54, 18, 1, landscape, plane).rotation.y =
      (-side * Math.PI) / 2;
    for (let j = -16; j <= 16; j++) {
      const y = 1.2 + Math.sin(j * 27) * 0.42;
      part(
        side * 16.2,
        y * 0.5 - 0.15,
        j,
        1.75,
        y,
        1.8,
        j % 2 ? "#758e46" : "#a1b86d",
        leaf,
      );
      if (side > 0) part(j, y * 0.5 - 0.15, -14, 1.75, y, 1.9, "#728946", leaf);
    }
    for (const j of [-9, 2, 8]) plant(side * 15, j);
  }
  part(0, 2.5, 11.9, 28, 5, 0.2, white, cube, true);
  for (let i = -14; i <= 14; i++) part(i * 0.22, 2.5, 11.7, 0.14, 5, 0.18, oak);
  print(0, 2.3, 11.54, 3, 0.75, Math.PI, "Urbina World");
  part(0, 0.15, -11.8, 28, 0.3, 0.25, white);
  part(0, 5.1, 0, 28, 0.2, 24, white);
  part(0, 4.97, 0, 5, 0.05, 24, sky);
  for (let j = -11; j <= 11; j += 2) {
    part(0, 4.9, j, 5.15, 0.14, 0.1, white);
    part(j, 2.5, -11.75, 0.08, 5, 0.1, ink);
  }
  for (const s of [-1, 1]) {
    part(s * 2.55, 4.92, 0, 0.09, 0.12, 24, chrome);
    part(s * 3.4, 4.95, 0, 0.065, 0.03, 24, "#fff4cd");
    for (const height of [0.18, 3.82, 4.95])
      part(s * 13.76, height, 0, 0.21, height === 0.18 ? 0.36 : 0.09, 24, ink);
    for (const end of [-1, 1]) {
      part(s * 8.98, 0.12, end * 11.72, 9.35, 0.24, 0.2, oak);
      part(s * 8.98, 0.12, end * 0.24, 9.35, 0.24, 0.12, oak);
    }
    part(s * 9.1, 2.5, 0, 9.8, 5, 0.25, white, cube, true);
    for (let j = -11; j < 12; j += 2) part(s * 13.7, 2.5, j, 0.1, 5, 0.07, ink);
    for (const [z, d] of [
      [-10, 4],
      [0, 4],
      [10, 4],
    ]) {
      part(s * 4.3, 2.5, z, 0.4, 5, d, white, cube, true);
      for (let k = 0; k < 18; k++)
        part(s * 4.04, 2.47, z - 1.86 + k * 0.22, 0.13, 4.94, 0.13, oak);
      shadow(s * 4, z, 2, 6);
    }
    part(s * 2.38, 0.009, 0, 0.045, 0.01, 23, blue);
    plant(s * 3.25, 0.15);
    plant(s * 3.15, -8.85);
  }
  zone = 4;
  part(0, 2.5, -11, 6.4, 5, 0.3, white, cube, true);
  part(0, 0.55, -8.8, 4.5, 1.1, 1.35, blue, round, true);
  part(0, 1.13, -8.8, 4.7, 0.1, 1.48, white);
  shadow(0, -8.8, 7, 3);
  print(0, 0.61, -8.1, 2.7, 0.56, 0, "Reception");
  for (const k of [-1, 1]) {
    for (let n = 0; n < 12; n++)
      part(k * (2.5 + n * 0.125), 2.48, -10.75, 0.09, 4.96, 0.15, oak);
    part(k * 1.62, 1.48, -8.82, 0.9, 0.53, 0.065, ink, round);
    part(k * 1.62, 1.24, -8.82, 0.09, 0.19, 0.06, chrome);
  }
  const brand = new T.TextureLoader().load("/logo.png", () => {
    if (alive) render();
  });
  maps.push(brand);
  brand.colorSpace = T.SRGBColorSpace;
  part(
    0,
    2.86,
    -10.82,
    4.68,
    0.875,
    1,
    new T.MeshBasicMaterial({ map: brand, transparent: true }),
    plane,
  );
  const ring = new T.TorusGeometry(1, 0.032, 8, 56);
  for (const z of [-7, 0, 7]) {
    part(0, 3.69, z, 1.36, 1.36, 1.36, "#fff4cd", ring).rotation.x =
      Math.PI / 2;
    for (const x of [-1.36, 1.36]) part(x, 4.3, z, 0.015, 1.26, 0.015, ink);
  }
  for (const [i, [s, z]] of rooms.entries()) {
    zone = i;
    part(4.3 * s, 4.26, z, 0.5, 1.48, 6, white);
    for (const end of [-1, 1])
      part(4.2 * s, 1.75, z + end * 2.98, 0.56, 3.5, 0.1, blue);
    // Matching oak-lined wall bays frame the garden views from the central aisle.
    const wallZ = i < 2 ? 0.27 : -0.27;
    for (const offset of [-1, 1]) {
      for (let j = 0; j < 7; j++)
        part(
          s * (8.1 + offset * (2.25 + j * 0.14)),
          2.48,
          wallZ,
          0.08,
          4.96,
          0.15,
          oak,
        );
      part(s * (8.1 + offset * 2), 2.4, wallZ, 0.042, 3.6, 0.14, chrome);
      part(
        s * (8.1 + offset * 2),
        2.4,
        wallZ + (i < 2 ? 0.09 : -0.09),
        0.046,
        2.6,
        0.05,
        "#fff4cd",
      );
    }
    const art = new T.TextureLoader().load("/room" + i + ".webp", () => {
      if (alive) render();
    });
    art.colorSpace = T.SRGBColorSpace;
    maps.push(art);
    part(s * 8.1, 2.4, wallZ, 3.05, 2.06, 0.1, ink);
    part(
      s * 8.1,
      2.4,
      wallZ + (i < 2 ? 0.06 : -0.06),
      2.97,
      1.98,
      1,
      new T.MeshBasicMaterial({ map: art }),
      plane,
    ).rotation.y = i < 2 ? 0 : Math.PI;
    const name = ["Residential", "Commercial", "Rentals", "Supplies"][i];
    print(s * 4, 3.98, z, 4, 0.92, (-s * Math.PI) / 2, name, "0" + (i + 1));
    part(s * 3.16, 2.98, z + 1.35, 2.25, 0.59, 0.09, blue);
    print(s * 3.16, 2.98, z + 1.405, 2.23, 0.56, 0, name, "0" + (i + 1));
    print(s * 3.16, 2.98, z + 1.295, 2.23, 0.56, Math.PI, name, "0" + (i + 1));
    for (const dx of [2.3, 4])
      part(s * dx, 4.1, z + 1.35, 0.024, 1.72, 0.024, ink);
    part(s * 10, 4.92, z, 6, 0.04, 0.1, "#fff4cd");
    plant(s * 12.5, z + 3.1);
    for (const j of [-1, 1]) {
      part(s * 12.4, 4.9, z + j * 2.6, 1.66, 0.08, 0.12, "#fff4cd");
      part(s * 6.8, 4.88, z + j * 2.6, 0.27, 0.09, 0.27, chrome, circle);
      part(s * 6.8, 4.82, z + j * 2.6, 0.23, 0.04, 0.23, "#fff4cd", circle);
    }
    shadow(s * 11, z, 7, 11);
    shadow(s * 13.25, z, 2.6, 13);
    if (i === 0) {
      part(-10, 0.035, z, 5, 0.045, 6, rug);
      part(-11.7, 0.62, z, 0.54, 1.18, 5.6, "#e9d9bc", round, true);
      for (let k = -1; k <= 1; k++) {
        part(-11, 0.39, z + k * 1.75, 1.36, 0.68, 1.72, linen, round, true);
        part(
          -11.3,
          1,
          z + k * 1.75,
          0.35,
          0.88,
          1.55,
          k ? linen : "#819aca",
          round,
        ).rotation.z = 0.18;
      }
      part(-11, 0.065, z, 3.5, 7.9, 1, shade, plane).rotation.x = -Math.PI / 2;
      part(-9, 0.065, z, 3.9, 3.9, 1, shade, plane).rotation.x = -Math.PI / 2;
      part(-9, 0.32, z, 1.9, 0.56, 1.9, oak, circle, true);
      part(-9, 0.64, z, 2.1, 0.12, 2.1, marble, circle);
      for (const k of [-1, 1]) {
        part(-11, 0.58, z + k * 2.68, 1.6, 1, 0.26, linen, round, true);
        const cushion = part(
          -10.92,
          0.99,
          z + k * 1.92,
          0.32,
          0.69,
          0.71,
          k > 0 ? "#46618c" : "#d7af7d",
          round,
        );
        cushion.rotation.set(0.33 * k, 0, 0.18);
      }
      for (let j = 0; j < 3; j++)
        part(
          -8.76,
          0.73 + j * 0.06,
          z + 0.53,
          0.48,
          0.058,
          0.36,
          [ink, white, oak][j],
        ).rotation.y = 0.1 * j;
      for (let j = -1; j <= 1; j++)
        part(
          -9,
          4.1 + j * 0.145,
          z + j * 0.75,
          0.014,
          1.8 - j * 0.29,
          0.014,
          chrome,
          circle,
        );
      for (let j = 0; j < 6; j++) {
        part(-9, 0.98, z, 0.025, 0.44, 0.025, "#506c36", circle).rotation.x =
          j * 0.14 - 0.3;
        part(-9, 1.17, z + j * 0.033 - 0.1, 0.13, 0.13, 0.13, white, globe);
      }
      part(-9, 0.8, z, 0.3, 0.28, 0.3, blue, circle);
      for (let k = -1; k <= 1; k++)
        part(
          -9,
          3.2 + k * 0.29,
          z + k * 0.75,
          0.52,
          0.52,
          0.52,
          "#fff4cd",
          globe,
        );
    } else if (i === 1) {
      for (const k of [-1, 1]) {
        const row = z + k * 2.1;
        part(10, 0.87, row, 1.55, 0.11, 3, oak, cube, true);
        for (const n of [-1, 1])
          part(10, 0.4, row + n * 1.32, 1.35, 0.8, 0.1, ink);
        shadow(9.5, row, 4, 3.9);
        for (let j = 0; j < 5; j++) {
          const a = (j * 2 * Math.PI) / 5;
          part(8.75, 0.13, row, 0.09, 0.06, 1, chrome).rotation.y = a;
          part(
            8.75 + Math.sin(a) * 0.49,
            0.08,
            row + Math.cos(a) * 0.49,
            0.13,
            0.13,
            0.13,
            ink,
            globe,
          );
        }
        part(9.45, 0.965, row + 0.62, 0.14, 0.06, 0.085, ink, globe);
        part(10, 1.39, row, 0.09, 0.76, 1.25, ink, round);
        part(10, 1, row, 0.16, 0.26, 0.35, chrome);
        part(9.45, 0.94, row, 0.31, 0.03, 0.84, ink);
        part(8.75, 0.58, row, 0.72, 0.18, 0.72, blue, round, true);
        part(8.42, 1, row, 0.14, 0.85, 0.74, blue, round);
        part(8.75, 0.27, row, 0.12, 0.54, 0.12, chrome, circle);
      }
    } else if (i === 2) {
      part(-10, 0.19, z, 3.5, 0.38, 4.6, marble, cube, true);
      part(-10, 0.11, z, 3.54, 0.055, 4.64, chrome);
      part(-10, 0.39, z, 3.2, 3.2, 1, shade, plane).rotation.x = -Math.PI / 2;
      const firstPiece = scene.children.length;
      for (const k of [-1, 1]) {
        part(
          -10 + k * 0.51,
          0.66,
          z - 0.64,
          0.36,
          0.16,
          0.36,
          ink,
          circle,
        ).rotation.z = Math.PI / 2;
        part(
          -10 + k * 0.51,
          2.64,
          z - 0.95,
          0.15,
          0.54,
          0.15,
          ink,
          circle,
        ).rotation.z = Math.PI / 2;
      }
      for (let j = 0; j < 5; j++)
        part(-10, 0.97 + j * 0.056, z, 1.025, 0.018, 1.025, "#233966", circle);
      part(-10, 1.41, z, 0.83, 0.09, 0.83, chrome, circle);
      part(-10, 1.49, z, 0.63, 0.09, 0.63, ink, circle);
      part(-10, 0.56, z, 1.55, 0.34, 1.55, ink, circle);
      part(-10, 0.78, z, 1.45, 0.18, 1.45, chrome, circle);
      part(-10, 1.1, z, 1, 0.58, 1, blue, circle);
      part(-10, 1.83, z - 0.48, 0.11, 1.9, 0.11, chrome, circle).rotation.x =
        -0.52;
      part(-10, 2.64, z - 0.95, 1.25, 0.12, 0.12, ink);
      collect(machine, firstPiece);
    } else {
      part(11, 0.11, z, 1.26, 0.22, 6.56, oak);
      part(11, 3.28, z, 1.32, 0.12, 6.66, oak);
      for (let j = -1; j <= 1; j++)
        part(11, 1.68, z + j * 1.64, 1.3, 3.32, 0.065, oak);
      for (let n = 0; n < 4; n++) {
        const y = 0.22 + n * 0.78;
        part(11, y, z, 1.3, 0.1, 6.5, oak, cube, n === 0);
        for (let j = 0; j < 8; j++) {
          const pos = z + (j - 3.5) * 0.82;
          if (n === 0 || n === 2) {
            for (let l = 0; l < 4; l++)
              part(
                11,
                y + 0.12 + l * 0.143,
                pos,
                0.76,
                0.14,
                0.56,
                n === 0 ? "#6d90bb" : linen,
                round,
              );
          } else if (n === 1) {
            part(11, y + 0.32, pos, 0.42, 0.54, 0.42, white, round);
            part(11, y + 0.615, pos, 0.18, 0.12, 0.18, white, circle);
            part(11, y + 0.699, pos, 0.195, 0.062, 0.195, blue, circle);
            part(10.784, y + 0.33, pos, 0.015, 0.125, 0.34, "#bbd0e6");
          } else {
            part(11, y + 0.36, pos, 0.53, 0.62, 0.53, linen, circle);
            part(11, y + 0.676, pos, 0.16, 0.018, 0.16, oak, circle);
          }
        }
      }
      for (const k of [-1, 1]) part(11, 1.7, z + k * 3.3, 1.4, 3.4, 0.1, oak);
    }
  }
  // Sliding pairs use the room's doorway as their local origin.
  const glass = new T.MeshStandardMaterial({
    color: "#91bcdd",
    transparent: true,
    opacity: 0.19,
    depthWrite: false,
    roughness: 0.17,
  });
  for (const [index, [side, z]] of rooms.entries()) {
    zone = index;
    for (const sign of [-1, 1]) {
      const door = new T.Group();
      scene.add(door);
      const x = 4.3 * side;
      const center = z + 1.49 * sign;
      const start = scene.children.length;
      part(x, 1.75, center, 0.04, 3.45, 2.94, glass);
      part(x, 1.74, z + sign * 0.035, 0.07, 3.47, 0.06, chrome);
      part(x, 1.19, z + sign * 0.19, 0.11, 0.68, 0.055, ink);
      for (const y of [0.09, 3.4]) part(x, y, center, 0.08, 0.12, 2.95, chrome);
      part(x, 1.54, center, 0.05, 0.035, 2.95, white);
      collect(door, start);
      panels.push(door);
    }
  }
  zone = 3;
  for (const side of [-1, 1]) {
    const panel = new T.Group();
    scene.add(panel);
    const start = scene.children.length;
    part(10.32, 0.98, -5 + side * 1.64, 0.06, 1.64, 3.24, glass);
    part(10.28, 0.98, -5 + side * 0.04, 0.06, 1.64, 0.06, chrome);
    part(10.22, 1, -5 + side * 0.18, 0.08, 0.52, 0.055, ink);
    collect(panel, start);
    cabinet.push(panel);
  }
  // Desk plaque carries the published wording, without mimicking a certificate.
  zone = 4;
  part(0, 1.49, -8.33, 1.42, 0.61, 0.08, ink);
  const plaque = texture(1024, 448, (c) => {
    c.fillStyle = blue;
    c.fillRect(0, 0, 1024, 448);
    c.fillStyle = "white";
    c.textAlign = "center";
    c.font = "bold 40px sans-serif";
    c.fillText("URBINA ENTERPRISES INC.", 512, 94);
    c.font = "bold 70px sans-serif";
    c.fillText("Licensed, Bonded,", 512, 223);
    c.fillText("Insured & Trained Staff", 512, 325);
  });
  part(
    0,
    1.49,
    -8.28,
    1.38,
    0.57,
    1,
    new T.MeshBasicMaterial({ map: plaque }),
    plane,
  );
  for (const index of [0, 1]) {
    zone = index;
    const stain = texture(512, 256, (c) => {
      for (let n = 0; n < 88; n++) {
        const x = 256 + Math.sin(n * 24) * Math.cos(n) * 190,
          y = 128 + Math.cos(n * 13) * 72;
        c.fillStyle = index ? "#39342e44" : "#74442134";
        c.beginPath();
        c.ellipse(x, y, 6 + (n % 26), 2 + (n % 12), n * 0.4, 0, Math.PI * 2);
        c.fill();
      }
    });
    const layer = part(
      index ? 8.9 : -8.55,
      index ? 0.019 : 0.067,
      index ? 5 : 6.76,
      1.7,
      1.1,
      1,
      new T.MeshBasicMaterial({
        map: stain,
        transparent: true,
        depthWrite: false,
      }),
      plane,
    );
    layer.rotation.order = "YXZ";
    layer.rotation.set(-Math.PI / 2, index ? -Math.PI / 2 : Math.PI / 2, 0);
    layer.visible = false;
    layer.castShadow = false;
    marks.push(layer);
  }
  function demonstrate(i: number, progress: number) {
    marks.forEach((mesh, j) => {
      mesh.visible = i === j && progress < 1;
      if (!mesh.visible) return;
      mesh.scale.x = 1.7 * (1 - progress);
      mesh.position.z = (j ? 5 : 6.76) + (j ? 1 : -1) * 0.85 * progress;
      const map = (mesh.material as T.MeshBasicMaterial).map!;
      map.offset.x = progress;
      map.repeat.x = 1 - progress;
    });
    machine.rotation.y = i === 2 ? progress * Math.PI * 2 : 0;
    cabinet.forEach(
      (panel, n) =>
        (panel.position.z = i === 3 ? (n ? 1 : -1) * progress * 2.85 : 0),
    );
  }
  function slide(x: number, z: number, seconds: number, instant: boolean) {
    let moving = false;
    rooms.forEach(([side, center], i) => {
      const near = Math.abs(x - side * 4.3) < 2.8 && Math.abs(z - center) < 3.4;
      for (let n = 0; n < 2; n++) {
        const panel = panels[2 * i + n];
        const target = near ? (n ? 1 : -1) * 2.98 : 0;
        panel.position.z = instant
          ? target
          : panel.position.z +
            T.MathUtils.clamp(
              target - panel.position.z,
              -seconds * 6,
              seconds * 6,
            );
        if (panel.position.z !== target) moving = true;
      }
    });
    return moving;
  }
  // Static architecture is batched by geometry, finish and destination.
  const groups = new Map<string, T.Mesh[]>();
  for (const item of scene.children)
    if (item instanceof T.Mesh) {
      const key = item.geometry.uuid + item.material.uuid + item.userData.zone;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(item);
    }
  for (const items of groups.values()) {
    if (items.length < 2) continue;
    const first = items[0],
      batch = new T.InstancedMesh(first.geometry, first.material, items.length);
    batch.castShadow = items.some((obj) => obj.castShadow);
    batch.receiveShadow = true;
    batch.userData.zone = first.userData.zone;
    items.forEach((obj, i) => {
      obj.updateMatrix();
      batch.setMatrixAt(i, obj.matrix);
      scene.remove(obj);
    });
    scene.add(batch);
  }
  const sun = new T.DirectionalLight(0xffecd2, 1.72);
  sun.position.set(-7, 12, 4);
  sun.castShadow = !small;
  Object.assign(sun.shadow.camera, {
    left: -20,
    right: 20,
    top: 20,
    bottom: -20,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.setScalar(1024);
  sun.shadow.normalBias = 0.045;
  scene.add(
    sun,
    new T.HemisphereLight(0xfff9ef, 0xc7b9b0, small ? 1.82 : 1.22),
  );
  return {
    blocks,
    slide,
    demonstrate,
    dispose() {
      alive = false;
      const used = new Set<T.Material>();
      scene.traverse((item) => {
        if (item instanceof T.Mesh) {
          used.add(item.material);
          if (item instanceof T.InstancedMesh) item.dispose();
        }
      });
      used.forEach((m) => m.dispose());
      maps.forEach((m) => m.dispose());
      for (const geometry of [
        cube,
        round,
        circle,
        ring,
        plane,
        leaf,
        globe,
        pot,
        slab,
      ])
        geometry.dispose();
      sun.shadow.dispose();
    },
  };
}
