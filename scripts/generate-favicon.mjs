import { readFile, mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile(new URL("../src/app/icon.svg", import.meta.url));
const png = await sharp(svg).resize(64, 64).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // icon resource
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(64, 6); // width
header.writeUInt8(64, 7); // height
header.writeUInt8(0, 8); // palette count
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bit depth
header.writeUInt32LE(png.length, 14); // image bytes
header.writeUInt32LE(22, 18); // image offset
await mkdir(new URL("../public/", import.meta.url), { recursive: true });
await writeFile(new URL("../public/favicon.ico", import.meta.url), Buffer.concat([header, png]));
console.log(`Generated public/favicon.ico (${png.length} PNG payload bytes)`);
