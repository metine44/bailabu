// Writes the search pages: one hub + one page per coloring picture in every language, and sitemap.xml.
// Names and PDFs come from PRINTS in index.html, the texts from tools/coloring-texts/<lang>.txt (id|subject|text). Run by build_page.sh.
// Generated folders (rewritten on every run, never edit by hand): <lang>/<hub>/, <hub>.html. Served without .html by Cloudflare Pages.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), SITE = "https://bailabu.com";
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const data = html.slice(html.indexOf("const LANGS = ["), html.indexOf("const $ = (s, el"));
const pick = name => html.match(new RegExp(`^const ${name} = .*?;$`, "ms"))[0];
const { LANGS, NATIVE, PRINTS, T, PRINT_HUB, PRINT_SUFFIX, printSlug } = new Function(
  `${data}\n${pick("PRINT_SUFFIX")}\n${pick("printSlug")}\nreturn { LANGS, NATIVE, PRINTS, T, PRINT_HUB, PRINT_SUFFIX, printSlug };`)();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const cap = (s, l) => s.charAt(0).toLocaleUpperCase(l) + s.slice(1);

const UI = {
  en: { h: "{s} Coloring Page", t: "{s} Coloring Page – Free Printable PDF", pdf: "Download PDF", online: "Color online", more: "More coloring pages", all: "All coloring pages", home: "Home",
    hubT: "Free Coloring Pages for Kids – {n} Printable PDFs", hubD: "{n} free coloring pages for children aged 1–6: animals, vehicles, fruit and the friends from Bailabu Island. Print as PDF or color online.",
    hub: "Simple outlines and large areas for small hands: animals, vehicles, fruit and the friends from Bailabu Island. Choose a picture, print the PDF or color it right on the screen.",
    tip: "The easiest pictures to start with are the ball, the star and the apple. Older children enjoy the bus, the tractor and the sea turtle.",
    meta: "Free {s} coloring page for kids, ready to print as PDF." },
  de: { h: "Ausmalbild {s}", t: "Ausmalbild {s} – kostenlos als PDF zum Ausdrucken", pdf: "PDF herunterladen", online: "Online ausmalen", more: "Weitere Ausmalbilder", all: "Alle Ausmalbilder", home: "Startseite",
    hubT: "Kostenlose Ausmalbilder für Kinder – {n} Malvorlagen als PDF", hubD: "{n} kostenlose Ausmalbilder für Kinder von 1 bis 6 Jahren: Tiere, Fahrzeuge, Obst und die Freunde der Bailabu-Insel. Als PDF ausdrucken oder online ausmalen.",
    hub: "Einfache Linien und große Flächen für kleine Hände: Tiere, Fahrzeuge, Obst und die Freunde der Bailabu-Insel. Bild aussuchen, PDF ausdrucken oder direkt am Bildschirm ausmalen.",
    tip: "Für den Anfang eignen sich Ball, Stern und Apfel am besten. Größere Kinder haben mit Bus, Traktor und Schildkröte mehr zu tun.",
    meta: "Kostenloses Ausmalbild {s} für Kinder, als PDF zum Ausdrucken." },
  es: { h: "Dibujo de {s} para colorear", t: "Dibujo de {s} para colorear – PDF gratis", pdf: "Descargar PDF", online: "Colorear en línea", more: "Más dibujos para colorear", all: "Todos los dibujos", home: "Inicio",
    hubT: "Dibujos para colorear gratis – {n} láminas en PDF", hubD: "{n} dibujos para colorear gratis para niños de 1 a 6 años: animales, vehículos, frutas y los amigos de la Isla Bailabu. Imprime el PDF o colorea en línea.",
    hub: "Líneas sencillas y espacios grandes para manos pequeñas: animales, vehículos, frutas y los amigos de la Isla Bailabu. Elige un dibujo, imprime el PDF o coloréalo en la pantalla.",
    tip: "Para empezar, lo más fácil es la pelota, la estrella y la manzana. A los más grandes les gustan el autobús, el tractor y la tortuga marina.",
    meta: "Dibujo de {s} para colorear, gratis y listo para imprimir en PDF." },
  pt: { h: "Desenho de {s} para colorir", t: "Desenho de {s} para colorir – PDF grátis", pdf: "Baixar PDF", online: "Colorir online", more: "Mais desenhos para colorir", all: "Todos os desenhos", home: "Início",
    hubT: "Desenhos para colorir grátis – {n} páginas em PDF", hubD: "{n} desenhos para colorir grátis para crianças de 1 a 6 anos: animais, veículos, frutas e os amigos da Ilha Bailabu. Imprima o PDF ou pinte online.",
    hub: "Linhas simples e espaços grandes para mãos pequenas: animais, veículos, frutas e os amigos da Ilha Bailabu. Escolha um desenho, imprima o PDF ou pinte direto na tela.",
    tip: "Para começar, os mais fáceis são a bola, a estrela e a maçã. Os maiores gostam do ônibus, do trator e da tartaruga marinha.",
    meta: "Desenho de {s} para colorir, grátis e pronto para imprimir em PDF." },
  ar: { h: "رسمة {s} للتلوين", t: "رسمة {s} للتلوين – PDF مجاني للطباعة", pdf: "تنزيل PDF", online: "لوّن على الشاشة", more: "رسومات أخرى للتلوين", all: "كل رسومات التلوين", home: "الرئيسية",
    hubT: "رسومات تلوين مجانية للأطفال – {n} صفحة PDF للطباعة", hubD: "{n} رسمة تلوين مجانية للأطفال من سنة إلى ست سنوات: حيوانات ومركبات وفواكه وأصدقاء جزيرة بايلابو. اطبعوا ملف PDF أو لوّنوا على الشاشة.",
    hub: "خطوط بسيطة ومساحات كبيرة للأيدي الصغيرة: حيوانات ومركبات وفواكه وأصدقاء جزيرة بايلابو. اختاروا رسمة واطبعوا ملف PDF أو لوّنوها على الشاشة مباشرة.",
    tip: "أسهل الرسومات للبداية هي الكرة والنجمة والتفاحة. أما الأطفال الأكبر فيستمتعون بالباص والجرار والسلحفاة البحرية.",
    meta: "رسمة {s} للتلوين للأطفال، مجانية وجاهزة للطباعة بصيغة PDF." },
  tr: { h: "{s} Boyama Sayfası", t: "{s} Boyama Sayfası – Ücretsiz PDF, Yazdır ve Boya", pdf: "PDF indir", online: "Ekranda boya", more: "Diğer boyama sayfaları", all: "Tüm boyama sayfaları", home: "Ana sayfa",
    hubT: "Ücretsiz Boyama Sayfaları – Çocuklar İçin {n} PDF", hubD: "1–6 yaş için {n} ücretsiz boyama sayfası: hayvanlar, taşıtlar, meyveler ve Tontiş Ada'nın arkadaşları. PDF olarak yazdırın ya da ekranda boyayın.",
    hub: "Minik eller için sade çizgiler ve geniş alanlar: hayvanlar, taşıtlar, meyveler ve Tontiş Ada'nın arkadaşları. Bir resim seçin, PDF olarak yazdırın ya da doğrudan ekranda boyayın.",
    tip: "Başlangıç için en kolayları top, yıldız ve elma. Büyük çocuklar otobüs, traktör ve kaplumbağayı daha çok sever.",
    meta: "Çocuklar için ücretsiz {s} boyama sayfası, PDF olarak yazdırmaya hazır." },
};
const GROUPS = [
  ["bailabu", "kiko", "bibi", "rolly", "blub", "lumi", "memo", "tonton", "dot", "miko", "kuku", "zippy", "pofi", "toby"],
  ["lulu", "mama_duck", "duckling_siblings", "farmer_ali", "tractor", "pompom", "mumu", "tula_and_the_chicks", "badi"],
  ["elephant", "flamingo", "kitten", "turtle", "toby", "kuku", "miko", "zippy", "kiko"],
  ["apple", "banana", "pear", "strawberry", "ball", "star", "car", "the_moon"],
];
const RTL = { ar: 1 };
const slug = (s, l) => {
  if (l === "de") s = s.replace(/[äÄ]/g, "ae").replace(/[öÖ]/g, "oe").replace(/[üÜ]/g, "ue").replace(/ß/g, "ss");
  return printSlug(s).replace(/_/g, "-");
};
const texts = {};
for (const l of LANGS) {
  texts[l] = {};
  for (const line of fs.readFileSync(path.join(__dirname, "coloring-texts", `${l}.txt`), "utf8").split(/\r?\n/).filter(Boolean)) {
    const [id, s, text, extra] = line.split("|");
    if (!text || extra !== undefined || texts[l][id]) throw new Error(`${l}.txt: bad line for ${id}`);
    texts[l][id] = { s, text };
  }
}
const homeUrl = l => (l === "en" ? "/" : `/${l}`);
const hubUrl = l => `${l === "en" ? "" : `/${l}`}/${PRINT_HUB[l]}`;
const pageUrl = (id, l) => `${hubUrl(l)}/${slug(texts[l === "ar" ? "en" : l][id].s, l)}`;
const fill = (s, v) => s.replace("{s}", v).replace("{n}", v);
const alternates = url => [...LANGS.map(l => [l, url(l)]), ["x-default", url("en")]];

function page({ l, url, title, desc, image, crumbs, body }) {
  const langs = LANGS.map(c => `<a href="${url(c)}" hreflang="${c}" lang="${c}"${c === l ? ' aria-current="true"' : ""}>${NATIVE[c]}</a>`).join("");
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })) };
  return `<!doctype html>
<html lang="${l}" dir="${RTL[l] ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${url(l)}">
${alternates(url).map(([c, u]) => `<link rel="alternate" hreflang="${c}" href="${SITE}${u}">`).join("\n")}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Bailabu">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url(l)}">
<meta property="og:image" content="${SITE}${image}">
<meta name="theme-color" content="#3DB8F5">
<link rel="icon" type="image/png" href="/assets/brand/favicon.png">
<link rel="stylesheet" href="/assets/pages.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
<script src="/assets/pages.js" defer></script>
</head>
<body>
<header><a class="brand" href="${homeUrl(l)}"><img src="/assets/brand/badge.webp" alt="" width="48" height="48">Bailabu</a>
<nav><a href="${homeUrl(l)}#videos">${esc(T[l].nav_videos)}</a><a href="${homeUrl(l)}#play">${esc(T[l].nav_play)}</a><a href="${hubUrl(l)}">${esc(T[l].nav_coloring)}</a></nav></header>
<main>
<p class="crumbs">${crumbs.map(([n, u], i) => (i < crumbs.length - 1 ? `<a href="${u}">${esc(n)}</a> › ` : `<span>${esc(n)}</span>`)).join("")}</p>
${body}
</main>
<footer><p class="langs">${langs}</p><p>© Bailabu · Tontiş Ada · <a href="${homeUrl(l)}">bailabu.com</a></p></footer>
</body>
</html>
`;
}
const card = (id, l) => `<li><a href="${pageUrl(id, l)}"><img src="/assets/print/${id}.webp" alt="" width="320" height="400" loading="lazy"><span>${esc(cap(texts[l][id].s, l))}</span></a></li>`;
const write = (url, content) => { const f = path.join(root, `${url}.html`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); };

const ids = PRINTS.map(p => p[0]);
let pages = 0;
for (const l of LANGS) {
  const u = UI[l], n = ids.length;
  if (Object.keys(texts[l]).length !== n || ids.some(id => !texts[l][id])) throw new Error(`${l}.txt does not match PRINTS`);
  if (new Set(ids.map(id => pageUrl(id, l))).size !== n) throw new Error(`${l}: two pictures share an address`);
  fs.rmSync(path.join(root, hubUrl(l)), { recursive: true, force: true });
  write(hubUrl(l), page({ l, url: hubUrl, title: fill(u.hubT, n), desc: fill(u.hubD, n), image: "/assets/brand/og.jpg", crumbs: [[u.home, homeUrl(l)], [T[l].coloring_title, hubUrl(l)]],
    body: `<h1>${esc(T[l].coloring_title)}</h1>
<p class="lead">${esc(u.hub)}</p>
<p><a class="btn alt" href="${homeUrl(l)}#color-online">${esc(u.online)}</a></p>
<ul class="grid">${ids.map(id => card(id, l)).join("\n")}</ul>
<p>${esc(u.tip)}</p>
<p class="hint">${esc(T[l].coloring_hint)}</p>` }));
  for (const [id, names] of PRINTS) {
    const { s, text } = texts[l][id], S = cap(s, l), name = names[l] || names.all;
    const head = fill(u.h, l === "en" || l === "tr" || l === "de" ? S : s);
    const pdf = `/assets/print/${l}/${l === "ar" ? id : printSlug(name)}_${PRINT_SUFFIX[l]}.pdf`;
    if (!fs.existsSync(path.join(root, pdf))) throw new Error(`missing ${pdf}`);
    const near = [...new Set([...GROUPS.filter(g => g.includes(id)).flat(), ...ids])].filter(x => x !== id);
    const at = ids.indexOf(id) % 3;   // not the same six neighbours on every page
    const more = [...near.slice(at, at + 6)];
    write(pageUrl(id, l), page({ l, url: c => pageUrl(id, c), title: fill(u.t, l === "en" || l === "tr" || l === "de" ? S : s), desc: `${text.split(/(?<=[.!?؟]) /)[0]} ${fill(u.meta, l === "en" ? s.toLowerCase() : l === "tr" ? s.toLocaleLowerCase("tr") : s)}`, image: `/assets/print/bailabu-coloring-${id}.png`,
      crumbs: [[u.home, homeUrl(l)], [T[l].coloring_title, hubUrl(l)], [S, pageUrl(id, l)]],
      body: `<div class="sheet"><img src="/assets/print/bailabu-coloring-${id}.png" alt="${esc(head)}" width="2160" height="2700">
<div><h1>${esc(head)}</h1>
<p class="lead">${esc(text)}</p>
<p><a class="btn" href="${pdf}" download data-count="print-${id}">${esc(u.pdf)}</a> <a class="btn alt" href="${homeUrl(l)}#color-online">${esc(u.online)}</a></p>
<p class="hint">${esc(T[l].coloring_hint)}</p></div></div>
<h2>${esc(u.more)}</h2>
<ul class="grid">${more.map(x => card(x, l)).join("\n")}</ul>
<p><a class="all" href="${hubUrl(l)}">${esc(u.all)} (${n})</a></p>` }));
    pages++;
  }
}
const entry = url => LANGS.map(l => `  <url>\n    <loc>${SITE}${url(l)}</loc>\n${alternates(url).map(([c, x]) => `    <xhtml:link rel="alternate" hreflang="${c}" href="${SITE}${x}"/>`).join("\n")}\n  </url>`).join("\n");
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[homeUrl, hubUrl, ...ids.map(id => l => pageUrl(id, l))].map(entry).join("\n")}
</urlset>
`);
console.log(`build_pages: ${pages} coloring pages, ${LANGS.length} hubs, sitemap ${(ids.length + 2) * LANGS.length} addresses`);
