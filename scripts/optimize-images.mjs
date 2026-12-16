import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceDirectory = "assets/source";
const outputDirectory = "public/images";
const panelHeight = 470;

const conversions = [
  { input: "hero-gateway.png", output: "hero-gateway.webp", extract: { left: 0, top: 0, width: 1672, height: panelHeight }, width: 1800 },
  { input: "venture-ecosystem.png", output: "venture-ecosystem.webp", extract: { left: 0, top: panelHeight, width: 1672, height: 471 }, width: 1500 },
  { input: "hero-gateway.png", output: "corporate-office.webp", extract: { left: 672, top: 0, width: 1000, height: panelHeight }, width: 1100 },
  { input: "hero-gateway.png", output: "city-skyline.webp", extract: { left: 0, top: panelHeight, width: 1672, height: 471 }, width: 1000 },
  { input: "venture-ecosystem.png", output: "growth-studio.webp", extract: { left: 0, top: panelHeight, width: 1672, height: 471 }, width: 1200 },
];

await fs.mkdir(outputDirectory, { recursive: true });

for (const conversion of conversions) {
  await sharp(path.join(sourceDirectory, conversion.input))
    .extract(conversion.extract)
    .resize({ width: conversion.width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(outputDirectory, conversion.output));
}

console.log(`Optimized ${conversions.length} original images to WebP in ${outputDirectory}.`);
