import { readFileSync } from "node:fs";
import path from "node:path";

export function getLogoDataUri(): string {
  const logoPath = path.join(process.cwd(), "public", "images", "logo-joji.png");
  const base64 = readFileSync(logoPath).toString("base64");
  return `data:image/png;base64,${base64}`;
}
