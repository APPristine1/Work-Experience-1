const sharp = require("sharp");
const fs = require("node:fs/promises");
const path = require("node:path");

const images = [
  "hero-weekly-plan",
  "feature-goal-builder",
  "feature-growth-plan",
  "feature-monday-checkin",
  "playbook-reviews",
  "playbook-referrals",
  "playbook-rebooking",
  "team-workshop",
];

async function main() {
  const sourceFolder = path.join(__dirname, "public", "images");
  const outputFolder = path.join(sourceFolder, "optimized");

  await fs.mkdir(outputFolder, { recursive: true });

  for (const name of images) {
    const widths =
      name === "team-workshop"
        ? [480, 800, 1200, 1600, 2304]
        : [480, 800, 1200];

    for (const width of widths) {
      const filename = `${name}-${width}.webp`;

      const info = await sharp(path.join(sourceFolder, `${name}.jpg`))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(path.join(outputFolder, filename));

      console.log(
        `${filename} | ${info.width} x ${info.height} | ` +
          `${Math.round(info.size / 1024)} KiB`,
      );
    }
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
