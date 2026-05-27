/**
 * 🖼️ Image to WebP Converter (ES Module)
 * Run: node convert-to-webp.mjs
 */

import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─── CONFIG ───────────────────────────────────────────────
const INPUT_FOLDER = "./src/assets/webp";
const WEBP_QUALITY = 80;
// ──────────────────────────────────────────────────────────

const SUPPORTED = [".jpg", ".jpeg", ".png"];

let totalFound = 0;
let totalConverted = 0;
let totalSkipped = 0;
let errors = [];

function getAllImageFiles(dirPath, allFiles = []) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      getAllImageFiles(fullPath, allFiles);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED.includes(ext)) allFiles.push(fullPath);
    }
  }
  return allFiles;
}

async function convertImage(filePath) {
  const dir = path.dirname(filePath);
  const baseName = path.basename(filePath, path.extname(filePath));
  const outputPath = path.join(dir, baseName + ".webp");

  if (fs.existsSync(outputPath)) {
    console.log(`  ⏭️  Skip: ${path.relative(INPUT_FOLDER, outputPath)}`);
    totalSkipped++;
    return;
  }

  await sharp(filePath).webp({ quality: WEBP_QUALITY }).toFile(outputPath);
  console.log(`  ✅ Converted: ${path.relative(INPUT_FOLDER, filePath)}  →  ${baseName}.webp`);
  totalConverted++;
}

async function main() {
  console.log("🚀 WebP Converter Start\n");
  console.log(`📁 Folder: ${INPUT_FOLDER}`);
  console.log(`🎨 Quality: ${WEBP_QUALITY}\n`);
  console.log("─".repeat(60));

  if (!fs.existsSync(INPUT_FOLDER)) {
    console.error(`\n❌ ERROR: Folder nahi mila: "${INPUT_FOLDER}"`);
    process.exit(1);
  }

  const imageFiles = getAllImageFiles(INPUT_FOLDER);
  totalFound = imageFiles.length;

  if (totalFound === 0) {
    console.log("\n⚠️  Koi JPG/PNG file nahi mili.");
    process.exit(0);
  }

  console.log(`\n🔍 Total images mili: ${totalFound}\n`);

  for (const filePath of imageFiles) {
    try {
      await convertImage(filePath);
    } catch (err) {
      console.error(`  ❌ Error: ${filePath} — ${err.message}`);
      errors.push({ file: filePath, error: err.message });
    }
  }

  console.log("\n" + "─".repeat(60));
  console.log("📊 SUMMARY:");
  console.log(`   ✅ Converted : ${totalConverted}`);
  console.log(`   ⏭️  Skipped   : ${totalSkipped}`);
  console.log(`   ❌ Errors    : ${errors.length}`);
  console.log(`   📁 Total     : ${totalFound}`);

  if (errors.length > 0) {
    console.log("\n⚠️  In files mein error aayi:");
    errors.forEach((e) => console.log(`   - ${e.file}: ${e.error}`));
  } else {
    console.log("\n🎉 Sab kuch successfully convert ho gaya!");
  }
}

main();
