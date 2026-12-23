import * as T from "three";

export type PaintMap = (
  width: number,
  height: number,
  paint: (c: CanvasRenderingContext2D) => void,
) => T.CanvasTexture;

// Use the same grain and weave on every visit. No texture generation during movement.
export function finishes(texture: PaintMap, small: boolean) {
  let seed = 73;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wood = texture(512, 512, (c) => {
    c.fillStyle = "#c3956b";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1900; i++) {
      const x = rand() * 512;
      c.strokeStyle = i % 2 ? "#ffeac620" : "#652d0b1b";
      c.lineWidth = 0.25 + rand() * 1.6;
      c.beginPath();
      for (let y = 0; y <= 512; y += 8)
        c.lineTo(x + Math.cos(y * 0.012 + x * 0.05) * 1.9 + rand() * 0.45, y);
      c.stroke();
    }
  });
  const textile = texture(256, 256, (c) => {
    c.fillStyle = "#f6f3ee";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 256; i += 3) {
      c.fillStyle = "#67554826";
      c.fillRect(i, 0, 1, 256);
      c.fillRect(0, i, 256, 1);
    }
    for (let i = 0; i < 12000; i++) {
      c.fillStyle = i % 2 ? "#ffffff40" : "#51413524";
      c.fillRect(rand() * 256, rand() * 256, rand() * 4, 1);
    }
  });
  textile.wrapS = textile.wrapT = T.RepeatWrapping;
  textile.repeat.set(3, 3);
  const size = small ? 256 : 512;
  const stone = texture(size, size, (c) => {
    c.fillStyle = "#ded9d2";
    c.fillRect(0, 0, size, size);
    for (let i = 0; i < 24000; i++) {
      c.fillStyle = i % 2 ? "#fff3" : "#524a4210";
      c.fillRect(rand() * size, rand() * size, 2, 1);
    }
    c.strokeStyle = "#92887e";
    c.lineWidth = size / 230;
    c.strokeRect(0, 0, size, size);
  });
  stone.wrapS = stone.wrapT = T.RepeatWrapping;
  stone.repeat.set(19, 16);
  // A second UV channel spans the ground slab. Bake soft light from the glazing
  // and narrow pools of sunlight below the roof trusses into a single map.
  const density = small ? 28 : 56;
  const illumination = texture(28 * density, 24 * density, (c) => {
    c.scale(density, density);
    c.translate(14, 12);
    c.fillStyle = "#958f89";
    c.fillRect(-14, -12, 28, 24);
    c.save();
    c.filter = "blur(" + density * 0.09 + "px)";
    c.transform(1, 0.24, 0, 1, 0, 0);
    for (let i = -12; i < 12; i += 2) {
      c.fillStyle = "#fff7e3";
      c.fillRect(-1.45, i, 4.46, 1.84);
      for (const s of [-1, 1]) {
        c.fillStyle = "#f6f1e6";
        c.fillRect(s > 0 ? 8.2 : -14, i, 5.8, 1.86);
      }
    }
    c.restore();
    for (let i = 0; i < 90; i++) {
      const x = i % 2 ? 10 : -10,
        z = rand() * 22 - 11;
      const gradient = c.createRadialGradient(x, z, 0, x, z, 1.9);
      gradient.addColorStop(0, "#fff9ea0b");
      gradient.addColorStop(1, "#fff9ea00");
      c.fillStyle = gradient;
      c.fillRect(x - 2, z - 2, 4, 4);
    }
  });
  illumination.channel = 1;
  // AO samples linear data.
  illumination.colorSpace = T.NoColorSpace;
  const floor = new T.MeshStandardMaterial({
    map: stone,
    roughness: 0.32,
    aoMap: illumination,
    aoMapIntensity: 0.94,
  });
  const linen = new T.MeshStandardMaterial({
    map: textile,
    roughness: 0.94,
    color: "#fbf6ee",
    bumpMap: small ? null : textile,
    bumpScale: 0.012,
  });
  const rug = new T.MeshStandardMaterial({
    color: "#cdc3b2",
    map: textile,
    roughness: 1,
  });
  const marble = new T.MeshStandardMaterial({
    color: "#f3eee5",
    roughness: 0.34,
  });
  const metal = new T.MeshStandardMaterial({
    color: "#c6cbd0",
    roughness: 0.24,
    metalness: small ? 0.2 : 0.78,
  });
  if (small) return { wood, floor, linen, rug, marble, metal, studio: null };
  const studio = texture(256, 128, (c) => {
    c.scale(0.5, 0.5);
    const light = c.createLinearGradient(0, 0, 0, 256);
    light.addColorStop(0, "#f3f6ff");
    light.addColorStop(0.45, "#b9c4d5");
    light.addColorStop(0.53, "#776858");
    light.addColorStop(1, "#d4cbbe");
    c.fillStyle = light;
    c.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 512; i += 64) {
      c.fillStyle = "white";
      c.fillRect(i, 46, 42, 82);
      c.fillStyle = "#313440";
      c.fillRect(i + 44, 46, 7, 90);
    }
  });
  studio.mapping = T.EquirectangularReflectionMapping;
  return { wood, floor, linen, rug, marble, metal, studio };
}
