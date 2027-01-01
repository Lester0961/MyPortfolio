import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";

const errors = [];
function walk(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = resolve(directory, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}
const runtime = walk(resolve("src")).filter((file) =>
  [".js", ".jsx", ".css"].includes(extname(file)),
);
const jsx = runtime
  .filter((file) => extname(file) === ".jsx")
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");
for (const id of [
  "main-content",
  "about",
  "projects",
  "about-story",
  "skills",
  "experience",
  "certifications",
  "contact",
]) {
  if (!jsx.includes(`id="${id}"`))
    errors.push(`Missing section anchor: #${id}`);
}
for (const file of runtime) {
  const source = readFileSync(file, "utf8");
  const references = [
    ...source.matchAll(/(?:from\s*|import\s*)(["'])(\.[^"']+)\1/g),
    ...source.matchAll(/url\(\s*["']?(\.[^"')]+)["']?\s*\)/g),
  ].map((match) => match[2] || match[1]);
  for (const reference of references) {
    const target = resolve(dirname(file), reference.split("?")[0]);
    if (![target, target + ".js", target + ".jsx"].some(existsSync))
      errors.push(`Unresolved local reference in ${file}: ${reference}`);
  }
  if (
    /sisp-theta|Resume-BxnAlh3s|drive-source|docs\.google\.com\/document/.test(
      source,
    )
  )
    errors.push(`Outdated or private source destination in ${file}`);
}
const required = [
  "index.html",
  "src/App.jsx",
  "src/main.jsx",
  "src/content/media.js",
  "assets/resume/John_Lester_Dematera_Resume_Public.pdf",
  "assets/images/portrait-360.webp",
  "assets/images/portrait-720.webp",
  "assets/thesis/submission-720.webp",
  "assets/thesis/submission-1080.webp",
  "assets/thesis/bound-720.webp",
  "assets/thesis/bound-1440.webp",
  "assets/fonts/inter-latin-variable.woff2",
  "assets/fonts/newsreader-latin-variable.woff2",
  "assets/fonts/newsreader-italic-latin-variable.woff2",
  "assets/desk/desk-light.webp",
  "assets/desk/desk-dark.webp",
  "public/social-preview.png",
  "public/licenses/Inter-OFL.txt",
  "public/licenses/Newsreader-OFL.txt",
];
for (const file of required)
  if (!existsSync(resolve(file))) errors.push(`Missing required file: ${file}`);
const pdf = readFileSync(
  resolve("assets/resume/John_Lester_Dematera_Resume_Public.pdf"),
);
if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-")))
  errors.push("Public resume is not a PDF.");
const published = [
  ...runtime,
  resolve("index.html"),
  resolve("scripts/public-resume.typ"),
];
for (const file of published) {
  const source = readFileSync(file, "utf8");
  if (/December 2026|johnlesterdematera0961|Volunteer Frontend/i.test(source))
    errors.push(`Outdated career detail in ${file}`);
  // The public site and resume never carry phone numbers or references.
  if (/(?:\+63|0)9\d{2}[ -]?\d{3}[ -]?\d{4}|contact references/i.test(source))
    errors.push(`Private resume detail in ${file}`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(
  `Source checks passed for ${runtime.length} runtime files and ${required.length} essential files.`,
);
