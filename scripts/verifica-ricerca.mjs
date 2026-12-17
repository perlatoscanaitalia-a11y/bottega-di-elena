// Eseguire dopo npm run build con node scripts/verifica-ricerca.mjs.
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseHTML } from "linkedom";

const pages = new Map();
for (const file of fs
  .readdirSync("dist", { recursive: true })
  .filter((x) => x.endsWith(".html"))) {
  const { document } = parseHTML(fs.readFileSync("dist/" + file, "utf8"));
  assert.equal(document.querySelectorAll("#es-bar button").length, 1, file);
  pages.set(
    "/" + file.replaceAll("\\", "/").replace(/index.html$/, ""),
    document,
  );
}
const catalog = pages.get("/prodotti/").querySelectorAll(".catalog-details li");
assert(catalog.length);
for (const lang of ["it", "en", "fr", "de", "es", "zh", "ja"]) {
  const rows = JSON.parse(
    fs.readFileSync("dist/elena-" + lang + ".json", "utf8"),
  );
  for (const { link, img, name } of rows) {
    const [url, id] = link.split("#");
    assert(name && pages.has(url), link);
    if (id) assert(pages.get(url).getElementById(decodeURIComponent(id)), link);
    assert(fs.existsSync("dist" + img), img);
  }
  for (const item of catalog)
    assert(
      rows.some(
        (row) =>
          row.link === "/prodotti/#" + item.id &&
          row.name === item.textContent.trim(),
      ),
      item.textContent,
    );
  const menu = "/menu/" + lang + "/";
  for (const dish of pages.get(menu).querySelectorAll(".menu-product")) {
    assert(
      rows.some((row) => row.link === menu + "#" + dish.id && row.body.trim()),
      dish.id,
    );
  }
  console.log(lang, rows.length);
}
