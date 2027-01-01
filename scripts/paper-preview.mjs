// Render the actual first page instead of maintaining a second cover.
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const png = execFileSync(
  "pdftoppm",
  [
    "-png",
    "-scale-to",
    "1000",
    "-singlefile",
    "public/documents/rldcoin-whitepaper.pdf",
  ],
  { maxBuffer: 5000000 },
);
await sharp(png)
  .webp({ quality: 92 })
  .toFile("public/images/whitepaper-cover.webp");
