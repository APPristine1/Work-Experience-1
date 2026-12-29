const sharp = require("sharp");
const fs = require("node:fs");
const path = require("node:path");

const files = [
  "hero-weekly-plan.jpg",
  "feature-goal-builder.jpg",
  "feature-growth-plan.jpg",
  "feature-monday-checkin.jpg",
  "playbook-reviews.jpg",
  "playbook-referrals.jpg",
  "playbook-rebooking.jpg",
  "team-workshop.jpg",
];

async function main() {
  const imageFolder = path.join(__dirname, "public", "images");

  for (const file of files) {
    const imagePath = path.join(imageFolder, file);
    const metadata = await sharp(imagePath).metadata();
    const size = Math.round(fs.statSync(imagePath).size / 1024);

    console.log(
      `${file} | ${metadata.width} x ${metadata.height} | ${size} KiB`,
    );
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
