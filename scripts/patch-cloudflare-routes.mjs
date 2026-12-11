import { readFile, rm, writeFile } from "node:fs/promises";

const routesPath = new URL("../dist/_routes.json", import.meta.url);
const routes = JSON.parse(await readFile(routesPath, "utf8"));
const retainedExcludes = routes.exclude.filter(
  (route) => !route.startsWith("/assets/") && !route.startsWith("/model-oils/"),
);

routes.exclude = [...new Set([...retainedExcludes, "/assets/*", "/model-oils/*"])];

await writeFile(routesPath, `${JSON.stringify(routes, null, 2)}\n`, "utf8");

const retiredBrandAssets = [
  "../dist/model-oils/docs/yokohama",
  "../dist/model-oils/images/yokohama-products",
  "../dist/model-oils/brands/yokohama-categories",
  "../dist/model-oils/brands/yokohama-range.jpg",
  "../dist/model-oils/brands/yokohama-page-bg.png",
  "../dist/model-oils/brands/yokohama-cover.jpg",
  "../dist/model-oils/brands/yokohama-factory-hero.webp",
  "../dist/model-oils/brands/yokohama-volt.jpg",
  "../dist/model-oils/brands/facility/yokohama-branded-suv.webp",
  "../dist/model-oils/brands/facility/yokohama-branded-pickup.webp",
  "../dist/model-oils/videos/home-hero-20261001.mp4",
];

await Promise.all(
  retiredBrandAssets.map((path) => rm(new URL(path, import.meta.url), { recursive: true, force: true })),
);

const workerPath = new URL("../dist/_worker.js/index.js", import.meta.url);
let worker = await readFile(workerPath, "utf8");
const assetManifestMarker = "var public_assets_data_default = ";
const manifestStart = worker.indexOf(assetManifestMarker);
if (manifestStart < 0) throw new Error("Could not find the generated public asset manifest.");
const objectStart = manifestStart + assetManifestMarker.length;
const objectEnd = worker.indexOf("\n};", objectStart);
if (objectEnd < 0) throw new Error("Could not parse the generated public asset manifest.");
const publicAssets = JSON.parse(worker.slice(objectStart, objectEnd + 2));
for (const path of Object.keys(publicAssets)) {
  if (/yokohama|volt/i.test(path)) delete publicAssets[path];
}
worker = `${worker.slice(0, objectStart)}${JSON.stringify(publicAssets, null, 2)}${worker.slice(objectEnd + 2)}`;
await writeFile(workerPath, worker, "utf8");
