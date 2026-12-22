// photos/ 폴더를 훑어서 photos.json 을 만드는 스크립트 (Node.js 만 있으면 됩니다)
//   실행:  node build.js
// photos/<폴더>/ 와 photos/<폴더>/<하위폴더>/ (한 단계 아래까지)를 읽습니다.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "photos");
const EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const out = {};
if (!fs.existsSync(ROOT)) fs.mkdirSync(ROOT, { recursive: true });

const byName = (a, b) => a.localeCompare(b, "en", { numeric: true });
const images = (dir) => fs.readdirSync(dir).filter((f) => EXT.test(f)).sort(byName);
const folders = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith("."));

for (const top of folders(ROOT)) {
  const topDir = path.join(ROOT, top.name);
  out[top.name] = images(topDir);
  for (const sub of folders(topDir)) {
    out[`${top.name}/${sub.name}`] = images(path.join(topDir, sub.name));
  }
}

fs.writeFileSync(path.join(__dirname, "photos.json"), JSON.stringify(out, null, 2));
const total = Object.values(out).reduce((n, a) => n + a.length, 0);
console.log(`photos.json 생성 완료 — 사진 ${total}장`);
