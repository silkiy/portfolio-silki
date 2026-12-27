import {
  CompressedCubeTexture,
  DataUtils,
  HalfFloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
} from "three";

export async function loadRoomEnvironment(signal: AbortSignal) {
  const response = await fetch("/3d/ws-room-pmrem-v1.bin.gz", { signal });
  if (!response.ok || !response.body)
    throw new Error("Environment unavailable");
  const buffer = await new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const header = new DataView(buffer);
  const size = header.getUint32(0, true);
  const levels = header.getUint32(4, true);
  const range = header.getFloat32(8, true);
  if (size !== 256 || levels !== 6) throw new Error("Invalid environment data");
  const values = new Uint8Array(buffer, 12);
  const palette = Uint16Array.from({ length: 256 }, (_, value) =>
    DataUtils.toHalfFloat(Math.expm1((value / 255) * range)),
  );
  let offset = 0;
  const mipmaps = Array.from({ length: levels }, (_, lod) => {
    const width = size >> lod;
    return Array.from({ length: 6 }, () => {
      const pixels = new Uint16Array(width * width * 4);
      for (let index = 0; index < pixels.length; index += 4) {
        const light = palette[values[offset++]];
        pixels[index] = pixels[index + 1] = pixels[index + 2] = light;
        pixels[index + 3] = 15360; // Half-float 1.0, opaque lighting texels.
      }
      return { data: pixels, width, height: width };
    });
  });
  if (offset !== values.length) throw new Error("Incomplete environment data");
  const faces = Array.from({ length: 6 }, (_, face) => ({
    width: size,
    height: size,
    mipmaps: mipmaps.map((level) => level[face]),
  }));
  const texture = new CompressedCubeTexture(faces, undefined, HalfFloatType);
  texture.colorSpace = LinearSRGBColorSpace;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.isPMREMTexture = true;
  texture.needsUpdate = true;
  return texture;
}
