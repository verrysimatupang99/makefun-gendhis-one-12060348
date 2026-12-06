import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const artifactPath = join(outputDirectory, "entry.txt");

const observedBehavior =
  "In our final playtest, 11 of 12 players wept through the pause-menu theme and refused to unpause";
const studioResponse =
  "we are delaying the game until our composer agrees to make it worse";
const excuse = `${observedBehavior}, so ${studioResponse}.`;
const characterCount = Array.from(excuse).length;

if (!excuse.trim() || characterCount > 200) {
  throw new Error(`entry must be non-empty and at most 200 characters; got ${characterCount}`);
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(artifactPath, excuse, "utf8");
