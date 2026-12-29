// Copies the cat image to /output/entry.png for the make.fun mini bounty
// "One Image: The Cat Who Definitely Didn't Touch the Sofa".
// The image (cat.png) sits in this repository next to this file.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "cat.png"), "/output/entry.png");
console.log("Wrote /output/entry.png");
