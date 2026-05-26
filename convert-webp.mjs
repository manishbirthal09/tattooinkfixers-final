import { execSync } from "child_process";
import { readdirSync, statSync, mkdirSync } from "fs";
import { join, dirname, extname } from "path";

const INPUT_DIR = "src/assets";
const OUTPUT_DIR = "src/assets/webp";
const QUALITY = 85;

function getAllImages(dir) {
  let files = [];
  for (const file of readdirSync(dir)) {
    const full = join(dir, file);
    if (statSync(full).isDirectory()) {
      files = files.concat(getAllImages(full));
    } else if ([".webp", ".jpeg", ".webp"].includes(extname(file).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

const images = getAllImages(INPUT_DIR);
console.log(`Found ${images.length} images\n`);

for (const img of images) {
  const relative = img.replace(INPUT_DIR, "").replace(/\\/g, "/");
  const outPath = join(OUTPUT_DIR, relative.replace(/\.(jpg|jpeg|png)$/i, ".webp"));
  mkdirSync(dirname(outPath), { recursive: true });

  execSync(`npx imagemin "${img}" --plugin.webp.quality=${QUALITY} --out-dir="${dirname(outPath)}"`);
  console.log(`✅ Done: ${relative}`);
}

console.log("\n🎉 Saari photos convert ho gayi!");