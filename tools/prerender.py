"""Writes the English lists into index.html, so crawlers and link previews see them without JavaScript, and the same page
in the other languages as es.html, de.html, pt.html, ar.html, tr.html (bailabu.com/es ...; generated, never edit them by hand).
The page script replaces the lists on load (language switch, filters). Needs Microsoft Edge or Playwright's Chromium."""
import html as H, json, os, re, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, "index.html")
import glob
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if not os.path.exists(EDGE):  # WSL: Playwright's Chromium instead of Windows Edge
    EDGE = (sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome"))) or [EDGE])[-1]
GRIDS = ["langMenu", "friendsGrid", "gameTeaser", "videoShelves", "coloringGrid", "channelGrid"]
# videoShelves holds nested divs: its end is marked by the comment <!--/videoShelves--> right after it

LANGS = ["en", "es", "de", "pt", "ar", "tr"]
LOCALE = dict(es="es_ES", de="de_DE", pt="pt_BR", ar="ar_AR", tr="tr_TR")


def dump(lang):
    with tempfile.TemporaryDirectory() as profile:
        url = "file:///" + PAGE.replace("\\", "/") + "?lang=" + lang
        return subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--allow-file-access-from-files", f"--user-data-dir={profile}",
                               "--virtual-time-budget=3000", "--dump-dom", url],
                              capture_output=True, encoding="utf-8", timeout=120).stdout


def fill(src, dom):
    for g in GRIDS:
        tag = "div" if g == "videoShelves" else "ul"
        end = rf'</{tag}><!--/{g}-->' if g == "videoShelves" else rf'</{tag}>'
        inner = re.search(rf'<{tag} id="{g}"[^>]*>(.*?){end}', dom, re.S).group(1).strip()
        assert inner, g
        src, n = re.subn(rf'(<{tag} id="{g}"[^>]*>).*?({end})', lambda x: x.group(1) + inner + x.group(2), src, count=1, flags=re.S)
        assert n == 1, g
    return src


def one(pattern, repl, src):
    src, n = re.subn(pattern, lambda m: repl, src, count=1, flags=re.S)
    assert n == 1, pattern
    return src


def translate(src, lang):
    """The static part of applyLang() in index.html: texts, labels, head."""
    cut = src.index("<script>\n")
    body, script = src[:cut], src[cut:]
    t = lambda k: str(TEXTS[lang].get(k, TEXTS["en"].get(k, k)))
    body = re.sub(r'(<(\w+)\b[^>]*\sdata-i18n="(\w+)"[^>]*>)[^<]*(</\2>)', lambda m: m[1] + H.escape(t(m[3]), quote=False) + m[4], body)
    for data, attr in (("aria", "aria-label"), ("alt", "alt")):
        def tag(m):
            key = re.search(rf'data-i18n-{data}="(\w+)"', m[0])[1]
            value = f' {attr}="{H.escape(t(key))}"'
            return re.sub(rf'\s{attr}="[^"]*"', lambda _: value, m[0], count=1) if re.search(rf'\s{attr}="', m[0]) else m[0][:-1] + value + ">"
        body = re.sub(rf'<[a-z][^>]*data-i18n-{data}="[^>]*>', tag, body)
    title, desc, url = H.escape(t("title")), H.escape(t("desc")), f"https://bailabu.com/{lang}"
    for pattern, repl in (
        (r'<html lang="en" dir="ltr">', f'<html lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}">'),
        (r'<title>.*?</title>', f'<title>{title}</title>'),
        (r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">'),
        (r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">'),
        (r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{title}">'),
        (r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{desc}">\n<meta property="og:locale" content="{LOCALE[lang]}">'),
        (r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">'),
        (r'(?<=id="langCur" class="notranslate" translate="no">)EN', lang.upper()),
        (r'(?<=id="printsHub" class="font-bold underline" href=")[^"]*', f'{url}/{HUBS[lang]}'),
    ):
        body = one(pattern, repl, body)
    return body + script


raw = open(PAGE, encoding="utf-8", newline="").read()
crlf = "\r\n" in raw
src = raw.replace("\r\n", "\n")
TEXTS, HUBS = json.loads(subprocess.run(["node", "-e", """
const h = require("fs").readFileSync(process.argv[1], "utf8");
process.stdout.write(JSON.stringify(new Function(h.slice(h.indexOf("const LANGS = ["), h.indexOf("const $ = (s, el")) + "; return [T, PRINT_HUB];")()));
""", PAGE], capture_output=True, encoding="utf-8", check=True).stdout)
with ThreadPoolExecutor(3) as pool:
    doms = dict(zip(LANGS, pool.map(dump, LANGS)))
for lang in LANGS:
    out = fill(src, doms[lang])
    if lang != "en":
        out = translate(out, lang)
    with open(PAGE if lang == "en" else os.path.join(ROOT, lang + ".html"), "w", encoding="utf-8", newline="") as f:
        f.write(out.replace("\n", "\r\n") if crlf else out)
    print(lang, len(out))
