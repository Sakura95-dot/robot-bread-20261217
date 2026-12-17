// Robot Bread — one-image entry for make.fun
// bounty u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef
//
// The entry picture lives in this repository as base64 text
// (image.b64, the encoding of a 1024x1024 JPEG). This program
// decodes it and writes the image to /output/entry.png.
//
// Deterministic and offline: every run writes identical bytes
// (sha256 39d7d166e6e55cba1f143dd9123812daa435ff6b52ad4f9f07ad6f49a481cd15).
// Storing the picture as text keeps the repository text-only while
// the decoded output is byte-for-byte the shipped image.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const encoded = readFileSync(join(here, "image.b64"), "ascii");
const image = Buffer.from(encoded.replace(/\s+/g, ""), "base64");

const dest = "/output/entry.png";
mkdirSync(dirname(dest), { recursive: true });
writeFileSync(dest, image);
console.log(`robot-bread: wrote ${dest} (${image.length} bytes)`);
