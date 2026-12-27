import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";

export function buildSearch(dir) {
  const root = fileURLToPath(dir);
  const pages = [];
  for (const file of fs
    .readdirSync(root, { recursive: true })
    .filter((x) => path.basename(x) === "index.html")) {
    const src = path.join(root, file),
      html = fs.readFileSync(src, "utf8");
    const url = "/" + file.replaceAll("\\", "/").slice(0, -10);
    const { document: d } = parseHTML(html);
    if (/policy|^\/privacy\/$|^\/menu\/$/.test(url)) continue;
    const lang = d.documentElement.getAttribute("lang").split("-")[0];
    const key = url.replace(/\/(it|en|de|es|fr|ja|zh)\/$/, "/");
    const main = d.querySelector("main") || d.body;
    const clean = (s) => s?.textContent.replace(/\s+/g, " ").trim() || "";
    const rows = [];
    const photo = (n) => n.querySelector("img[src]")?.getAttribute("src");
    const fallback = photo(main) || "/images/banco-elena-ottimizzato.webp";
    const add = (name, node, body, id = "") => {
      if (name)
        rows.push({
          name,
          link: url + (id ? "#" + encodeURIComponent(id) : ""),
          img: photo(node) || fallback,
          body,
          lang,
        });
    };
    main
      .querySelectorAll(
        "script,style,form,[data-favola-panel][hidden],footer,nav,button,dialog",
      )
      .forEach((n) => n.remove());

    add(
      clean(main.querySelector("h1")) || d.title.split("|")[0],
      main,
      d.querySelector("meta[name=description]")?.getAttribute("content") +
        " " +
        (key === "/menu/" ? "menu schiacciate" : clean(main).slice(0, 6000)),
    );
    for (const n of main.querySelectorAll(
      ".menu-product,.season-product,.truffle-recipe,.menu-category,.pastrami-product",
    )) {
      const cat = n.matches(".menu-category");
      add(
        clean(n.querySelector("h2,h3")),
        n,
        cat
          ? "menu"
          : n.matches(".menu-product")
            ? clean(n.querySelector(".product-description")) +
              " " +
              Array.from(
                n.querySelectorAll(".ingredients-list li"),
                clean,
              ).join(" ") +
              " " +
              clean(n.closest("section").querySelector("h2"))
            : clean(n).slice(0, 1600),
        n.id,
      );
    }
    if (key != "/menu/" && key != "/") {
      for (const li of main.querySelectorAll(".catalog-details li")) {
        add(
          clean(li),
          li,
          clean(li.closest("details").querySelector("summary")),
          li.id,
        );
      }
      for (const card of main.querySelectorAll(".product-editorial article")) {
        const name = clean(card.querySelector("h3"));
        const link = card.querySelector("a")?.getAttribute("href");
        if (name && link?.startsWith("/"))
          rows.push({
            name,
            link,
            img: photo(card) || fallback,
            body: clean(card),
            lang,
          });
      }
      for (const h of main.querySelectorAll("h2,h3")) {
        if (
          !h.id &&
          !h.closest("section[id],article[id]") &&
          !/ricett|recipe|aglio/.test(url)
        )
          continue;
        if (
          h.closest(".season-product,.truffle-recipe,.pastrami-product,footer,nav") ||
          h.closest("a[href]")
        )
          continue;
        const n = h.closest("article,section") || h.parentElement;
        if (
          n.querySelectorAll("h2,h3").length > 1 &&
          !h.id &&
          !h.parentElement.querySelector("img")
        )
          continue;
        if (h.id && h.nextElementSibling?.matches(".calugi-recipe-photo")) {
          const parts = [];
          for (
            let item = h.nextElementSibling;
            item && !item.matches("h2,h3");
            item = item.nextElementSibling
          )
            parts.push(clean(item));
          add(clean(h), h.nextElementSibling, parts.join(" "), h.id);
          continue;
        }
        const box = h.parentElement.querySelector("img") ? h.parentElement : n;
        add(clean(h), box, clean(box).slice(0, 800), h.id || n.id);
      }
    }
    pages.push({ lang, key, rows });
  }
  for (const lang of ["it", "en", "fr", "de", "es", "ja", "zh"]) {
    const localized = new Set(
      pages.filter((p) => p.lang === lang).map((p) => p.key),
    );
    const rows = pages
      .filter(
        (p) => p.lang === lang || (p.lang === "it" && !localized.has(p.key)),
      )
      .flatMap((p) => p.rows);
    if (!localized.has("/menu/")) throw Error("Missing menu: " + lang);
    // Preserve the Italian producer name in translated articles.
    for (const row of rows)
      if (
        row.link.startsWith("/blog/tartufi-calugi-firenze/") &&
        !row.link.includes("#")
      )
        row.alias = "Tartufi Calugi";
    fs.writeFileSync(
      path.join(root, "elena-" + lang + ".json"),
      JSON.stringify(rows),
    );
    console.log(lang, rows.length);
  }
}
