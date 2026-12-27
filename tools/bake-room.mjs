import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import zlib from "node:zlib";
import { chromium } from "@playwright/test";
import { DataUtils } from "three";
const root = path.resolve("node_modules/three");
const html = `<!doctype html><script type="importmap">{"imports":{"three":"/three/build/three.module.js"}}</script><script type="module">
import * as THREE from '/three/build/three.module.js';
import { RoomEnvironment } from '/three/examples/jsm/environments/RoomEnvironment.js';
const renderer = new THREE.WebGLRenderer({antialias:false});
document.body.appendChild(renderer.domElement);
const room = new RoomEnvironment();
const generator = new THREE.PMREMGenerator(renderer);
const target = generator.fromScene(room, 0.04);
const size = target.width, levels = target.texture.mipmaps.length;
const data = [];
const gl = renderer.getContext();
for(let lod=0;lod<levels;lod++){
  const width=size>>lod;
  for(let face=0;face<6;face++){
    renderer.setRenderTarget(target,face,lod);
    const pixels=new Uint16Array(width*width*4);
    gl.readPixels(0,0,width,width,gl.RGBA,gl.HALF_FLOAT,pixels);
    if(gl.getError()!==gl.NO_ERROR)throw Error('Environment read failed');
    for(const value of pixels)data.push(value);
  }
}
window.baked = {size,levels,data,colorSpace:target.texture.colorSpace,mapping:target.texture.mapping,minFilter:target.texture.minFilter,magFilter:target.texture.magFilter,flipY:target.texture.flipY};
</script>`;
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.end(html);
    return;
  }
  const file = path.resolve(
    root,
    decodeURIComponent(req.url).replace(/^\/three\//, ""),
  );
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) {
    res.statusCode = 404;
    res.end();
    return;
  }
  res.setHeader("Content-Type", "text/javascript");
  fs.createReadStream(file).pipe(res);
});
(async () => {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(4319, "127.0.0.1", resolve);
  });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    headless: true,
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const page = await browser.newPage();
    page.on("pageerror", (error) => console.error(error.message));
    await page.goto("http://127.0.0.1:4319");
    await page.waitForFunction(() => Boolean(window.baked), { timeout: 60000 });
    const { data, ...info } = await page.evaluate(() => window.baked);
    let max = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] !== data[i + 1] || data[i] !== data[i + 2])
        throw Error("Expected grayscale room lighting");
      max = Math.max(max, DataUtils.fromHalfFloat(data[i]));
    }
    const logMax = Math.fround(Math.log1p(max));
    const pixels = Buffer.alloc(data.length / 4);
    for (let i = 0; i < pixels.length; i++)
      pixels[i] = Math.round(
        (Math.log1p(DataUtils.fromHalfFloat(data[i * 4])) / logMax) * 255,
      );
    const header = Buffer.alloc(12);
    header.writeUInt32LE(info.size, 0);
    header.writeUInt32LE(info.levels, 4);
    header.writeFloatLE(logMax, 8);
    const compressed = zlib.gzipSync(Buffer.concat([header, pixels]), {
      level: 9,
    });
    fs.mkdirSync("public/3d", { recursive: true });
    fs.writeFileSync("public/3d/ws-room-pmrem-v1.bin.gz", compressed);
    fs.mkdirSync("artifacts/redesign/seo-audit", { recursive: true });
    fs.writeFileSync(
      "artifacts/redesign/seo-audit/environment-bake.json",
      JSON.stringify(
        { ...info, compressedBytes: compressed.length, pixels: data.length },
        null,
        2,
      ),
    );
    console.log({ ...info, compressedBytes: compressed.length });
  } finally {
    await browser.close();
    server.close();
  }
})().catch((error) => {
  console.error(error);
  server.close();
  process.exitCode = 1;
});
