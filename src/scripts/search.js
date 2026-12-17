const bar = document.getElementById("es-bar");
const lang = bar.dataset.lang;
const [title, close, empty, error, count] = JSON.parse(bar.dataset.copy);
function setup() {
  const box = document.createElement("dialog");
  document.body.append(box);
  box.id = "es-dialog";
  box.setAttribute("aria-label", title);
  box.innerHTML =
    '<div><input autofocus type="search" autocomplete="off"><button type="button">×</button></div><small role="status"></small><section></section>';
  const input = box.querySelector("input"),
    status = box.querySelector("small"),
    list = box.querySelector("section");
  input.placeholder = title;
  input.setAttribute("aria-label", title);
  box.querySelector("button").setAttribute("aria-label", close);
  box.querySelector("button").onclick = () => box.close();
  box.onclick = (e) => {
    if (e.target === box || e.target.closest("a")) box.close();
  };
  const norm = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
      .trim();
  let rows;
  function update() {
    if (!rows) return;
    list.replaceChildren();
    const q = norm(input.value);
    status.textContent = "";
    if (!q) return;
    const words = q.split(" ");
    const hits = rows.filter((r) => words.every((w) => r.text.includes(w)));
    const rank = (r) =>
      (r.key === q || (r.alias && norm(r.alias).startsWith(q))
        ? 100
        : r.key.startsWith(q)
          ? 50
          : r.key.includes(q)
            ? 30
            : 0) +
      (r.lang === lang ? 5 : 0) +
      (r.link.includes("#") ? 2 : 0);
    hits.sort((a, b) => rank(b) - rank(a));
    if (!hits.length && q === "ignalat") {
      const ask = {
        it: "Chiedi la disponibilità in bottega",
        en: "Ask the shop about availability",
        de: "Verfügbarkeit im Laden erfragen",
        fr: "Vérifier la disponibilité en boutique",
        es: "Consultar disponibilidad en la tienda",
        zh: "向店铺询问库存",
        ja: "店舗に在庫を問い合わせる",
      };
      hits.push({
        link: "/dove-siamo/",
        name: "Ignalat · " + ask[lang],
        img: "/images/facciata-panificio-elena.png",
        lang: "it",
      });
    }
    status.textContent = hits.length ? count + " · " + hits.length : empty;
    for (const r of hits) {
      const a = document.createElement("a"),
        img = new Image();
      a.href = r.link;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = () => {
        img.onerror = null;
        img.src = "/favicon-512x512.png";
      };
      img.src = r.img;
      a.append(img, r.name + (r.lang === lang ? "" : " · IT"));
      list.append(a);
    }
    list.scrollTop = 0;
  }
  const open = async () => {
    box.showModal();
    input.focus();
    if (rows) return;
    status.textContent = "…";
    try {
      const res = await fetch("/elena-" + lang + ".json");
      if (!res.ok) throw Error();
      rows = (await res.json()).map((r) => ({
        ...r,
        key: norm(r.name),
        text: norm(
          r.name +
            " " +
            r.body +
            " " +
            (r.alias || "") +
            " " +
            r.link.split("#")[0],
        ),
      }));
      update();
    } catch {
      status.textContent = error;
    }
  };
  input.oninput = update;
  box.onkeydown = (e) => {
    if (e.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      box.close();
      return;
    }
    const a = e.target.closest("a");
    if (e.key === "Enter" && !a && e.target === input) list.firstChild?.click();
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (e.key === "ArrowDown") (a ? a.nextSibling : list.firstChild)?.focus();
      else (a?.previousSibling || input).focus();
    }
  };
  return open;
}

let openSearch;
bar.querySelector("button").onclick = () => {
  openSearch ??= setup();
  openSearch();
};
