#!/usr/bin/env bash
# Rebuilds assets/ from the YouTube project folders (the root is the folder that holds _pipeline). Needs ffmpeg with libwebp + libmp3lame.
set -euo pipefail
Y="$(cd "$(dirname "$0")/.." && pwd)"; while [ ! -d "$Y/_pipeline" ]; do Y="$(dirname "$Y")"; done
at() { python "$Y/_pipeline/paths.py" resolve "$1"; }   # root path or project by name, wherever it lives
QUIZ="$(at Quiz)"
A="$(cd "$(dirname "$0")/.." && pwd)/assets"
mkdir -p "$A"/{brand,songs,story,chars,sfx,fonts,print}
ff() { ffmpeg -v error -y "$@"; }

# brand
ff -i "$Y/_channels/02_BailabuIsland_EN/raw/B04_codex_v2.png" -vf "scale=2000:-2:flags=lanczos" -c:v libwebp -quality 80 "$A/brand/hero.webp"
ff -i "$Y/_channels/02_BailabuIsland_EN/raw/B04_codex_v2.png" -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630:x=(iw-1200)*0.75" -q:v 3 "$A/brand/og.jpg"
ff -i "$Y/_channels/02_BailabuIsland_EN/final/profile_800.png" -vf "scale=320:320:flags=lanczos" -c:v libwebp -quality 85 -pix_fmt yuva420p "$A/brand/badge.webp"
ff -i "$Y/_channels/02_BailabuIsland_EN/raw/B01.png" -vf "scale=512:512:flags=lanczos" -c:v libwebp -quality 85 -pix_fmt yuva420p "$A/brand/bear-round.webp"
ff -i "$Y/_channels/02_BailabuIsland_EN/raw/B01.png" -vf "scale=180:180:flags=lanczos" "$A/brand/apple-touch-icon.png"
ff -i "$Y/_channels/02_BailabuIsland_EN/raw/B01.png" -vf "scale=64:64:flags=lanczos" "$A/brand/favicon.png"
ff -i "$Y/_channels/01_TontisAdaTV_TR/final/profile_800.png" -vf "scale=320:320:flags=lanczos" -c:v libwebp -quality 85 "$A/brand/badge-tr.webp"

# song cards (16:9 key art, no text)
song() { ff -i "$(at "$1")" -vf "scale=800:450:force_original_aspect_ratio=increase,crop=800:450" -c:v libwebp -quality 78 "$A/songs/$2.webp"; }
song "Kücük Kurbaga/images/final/I01.png"         kiko
song "Renkli Otobüs/images/final/I02.png"         rolly
song "Bes Kücük Ördek/images/final/I01.png"       ducks
song "Ari Viz Viz/images/final/I03.png"           bibi
song "Baby Shark/images/final/I02.png"            finny
song "Ali Babanin Ciftligi/images/final/I03.png"  tractor
song "Parla Yildiz/images/final/I01.png"          lumi
song "Aydede ile Iyi Geceler/images/final/I01.png" moon
song "Ciftlikte Uyku Vakti/images/final/I03.png"  sleepy
song "Minik Balik/Bilder/V2/N05_Flucht_mit_Schwarm_v1.png" minik
song "Sayilari Ögreniyorum/images/final/G10.png"  count10
song "Bas Omuz Diz Ayak/images/final/I01.png"      headtoes
song "Harfleri Ögreniyorum/images/final/T03.png"  abc
song "Renkleri Ögreniyorum/lang/tr/output/thumbnail.jpg" colortrain
song "Cucu Cantaba la Rana/images/final/T01.png"  cucu   # ES only so far (TR/EN phase 2)
# video cards of the other formats = the real YouTube thumbnail; -tr = Turkish variant where the thumbnail has text
song "Quiz/episodes/E01_Hangisi_Farkli/lang/tr/output/thumbnail.jpg" odd
song "Quiz/episodes/E02_Kimin_Golgesi/lang/tr/output/thumbnail.jpg"  shadow
song "Quiz/episodes/E03_Bu_Ses_Kimin/lang/tr/output/thumbnail.jpg" sound
song "Quiz/episodes/E04_Ce_Kim_Saklandi/lang/tr/output/thumbnail.jpg" peekaboo
song "Quiz/episodes/E05_Renk_Avi/lang/tr/output/thumbnail.jpg" colorhunt
song "Quiz/episodes/E06_Kac_Tane/lang/tr/output/thumbnail.jpg" howmany
song "Quiz/episodes/E07_Kim_Ne_Yer/lang/tr/output/thumbnail.jpg" whoeats
song "Quiz/episodes/E08_Ne_Eksik/lang/tr/output/thumbnail.jpg" missing
song "Quiz/episodes/E09_Bilmece/lang/tr/output/thumbnail.jpg" riddles
song "Quiz/episodes/E11_Kutuda_Ne_Var/lang/tr/output/thumbnail.jpg" box
song "Quiz/episodes/E12_Bahcede_Ne_Var/lang/tr/output/thumbnail.jpg" garden
song "Geschichten/episodes/D01_Kim_Yedi_Bali/lang/en/output/thumbnail.en.jpg" honey
song "Geschichten/episodes/D01_Kim_Yedi_Bali/lang/tr/output/thumbnail.tr.jpg" honey-tr
song "Bilderbuch/episodes/E01_Meyveler/lang/en/output/thumbnail.en.jpg" fruits
song "Bilderbuch/episodes/E01_Meyveler/lang/tr/output/thumbnail.tr.jpg" fruits-tr
song "Bilderbuch/episodes/E02_Sebzeler/lang/en/output/thumbnail.en.jpg" veggies
song "Bilderbuch/episodes/E02_Sebzeler/lang/tr/output/thumbnail.tr.jpg" veggies-tr
song "Bilderbuch/episodes/E03_Tasitlar/lang/en/output/thumbnail.en.jpg" vehicles
song "Bilderbuch/episodes/E03_Tasitlar/lang/tr/output/thumbnail.tr.jpg" vehicles-tr
song "Bilderbuch/episodes/E04_Evimizde/lang/en/output/thumbnail.en.jpg" home
song "Bilderbuch/episodes/E04_Evimizde/lang/tr/output/thumbnail.tr.jpg" home-tr
song "Bilderbuch/episodes/E06_InsaatAraclari/lang/en/output/thumbnail.en.jpg" dig
song "Bilderbuch/episodes/E06_InsaatAraclari/lang/tr/output/thumbnail.tr.jpg" dig-tr
song "Bilderbuch/episodes/E07_CiftlikHayvanlari/lang/en/output/thumbnail.en.jpg" farmbook
song "Bilderbuch/episodes/E07_CiftlikHayvanlari/lang/tr/output/thumbnail.tr.jpg" farmbook-tr
song "Bilderbuch/episodes/S01_KucukKirmiziTavuk/lang/en/output/thumbnail.en.jpg" redhen
song "Bilderbuch/episodes/S01_KucukKirmiziTavuk/lang/tr/output/thumbnail.tr.jpg" redhen-tr
song "Bilderbuch/episodes/S02_KurabiyeAdam/lang/en/output/thumbnail.en.jpg" gingerbread
song "Bilderbuch/episodes/S02_KurabiyeAdam/lang/tr/output/thumbnail.tr.jpg" gingerbread-tr
song "Geschichten/episodes/K01_Rapunzel/lang/en/output/thumbnail.en.jpg" rapunzel
song "Geschichten/episodes/K01_Rapunzel/lang/tr/output/thumbnail.tr.jpg" rapunzel-tr
song "Geschichten/episodes/M11_Sus_Tospik_Sus/lang/en/output/thumbnail.en.jpg" toto
song "Geschichten/episodes/M11_Sus_Tospik_Sus/lang/tr/output/thumbnail.tr.jpg" toto-tr
song "Geschichten/episodes/K03_Uc_Ayi/lang/en/output/thumbnail.en.jpg" goldie
song "Geschichten/episodes/K03_Uc_Ayi/lang/tr/output/thumbnail.tr.jpg" goldie-tr
song "Geschichten/episodes/M01_Pisir_Tencerem/lang/en/output/thumbnail.en.jpg" pot
song "Geschichten/episodes/M01_Pisir_Tencerem/lang/tr/output/thumbnail.tr.jpg" pot-tr
song "Geschichten/episodes/W01_Su_Birikintisi/lang/en/output/thumbnail.en.jpg" puddle
song "Geschichten/episodes/W01_Su_Birikintisi/lang/tr/output/thumbnail.tr.jpg" puddle-tr
song "Geschichten/episodes/W02_Gunes_Nereye_Gider/lang/en/output/thumbnail.en.jpg" sunnight
song "Geschichten/episodes/W02_Gunes_Nereye_Gider/lang/tr/output/thumbnail.tr.jpg" sunnight-tr
song "Geschichten/episodes/W03_Ay_Kim_Isirdi/lang/en/output/thumbnail.en.jpg" moonbite
song "Geschichten/episodes/W03_Ay_Kim_Isirdi/lang/tr/output/thumbnail.tr.jpg" moonbite-tr
song "Geschichten/episodes/W04_Dondurmam_Nereye_Gitti/lang/en/output/thumbnail.en.jpg" icecream
song "Geschichten/episodes/W04_Dondurmam_Nereye_Gitti/lang/tr/output/thumbnail.tr.jpg" icecream-tr
song "Geschichten/episodes/W05_Beni_Kim_Takip_Ediyor/lang/en/output/thumbnail.en.jpg" follow
song "Geschichten/episodes/W05_Beni_Kim_Takip_Ediyor/lang/tr/output/thumbnail.tr.jpg" follow-tr
song "Geschichten/episodes/W06_Gokkusaginin_Ucunda_Ne_Var/lang/en/output/thumbnail.en.jpg" rainbowend
song "Geschichten/episodes/W06_Gokkusaginin_Ucunda_Ne_Var/lang/tr/output/thumbnail.tr.jpg" rainbowend-tr
song "Geschichten/episodes/F01_Parlanin_Buyuk_Yolculugu/lang/en/output/thumbnail.en.jpg" journey
song "Geschichten/episodes/F01_Parlanin_Buyuk_Yolculugu/lang/tr/output/thumbnail.tr.jpg" journey-tr
song "Geschichten/episodes/W07_Neden_Hapsiririz/lang/en/output/thumbnail.en.jpg" sneeze
song "Geschichten/episodes/W07_Neden_Hapsiririz/lang/tr/output/thumbnail.tr.jpg" sneeze-tr
song "Geschichten/episodes/W08_Arilar_Neden_Dans_Eder/lang/en/output/thumbnail.en.jpg" beedance
song "Geschichten/episodes/W08_Arilar_Neden_Dans_Eder/lang/tr/output/thumbnail.tr.jpg" beedance-tr
song "Geschichten/episodes/K05_Acil_Sofram/lang/en/output/thumbnail.en.jpg" sofra
song "Geschichten/episodes/K05_Acil_Sofram/lang/tr/output/thumbnail.tr.jpg" sofra-tr
song "_shared/thumbnails/raw/K06.png" yogurt   # TR only: no EN thumbnail, the raw hero art serves the other languages
song "Geschichten/episodes/K06_Hoca_Gole_Maya/lang/tr/output/thumbnail.tr.jpg" yogurt-tr
song "_shared/thumbnails/raw/K02.png" hodjamoon   # TR only, like K06
song "Geschichten/episodes/K02_Hoca_Ayi_Kurtariyor/lang/tr/output/thumbnail.tr.jpg" hodjamoon-tr
song "_shared/thumbnails/raw/K07.png" colibri   # ES only: the raw hero art (no lettering) serves every language
song "_shared/thumbnails/raw/K08.png" gallo   # ES only, like K07
song "_shared/thumbnails/raw/E01.png" cake
song "_shared/thumbnails/raw/E02.png" ball
song "_shared/thumbnails/raw/E03.png" turn
song "_shared/thumbnails/raw/E04.png" rain
song "_shared/thumbnails/raw/E05.png" seed
song "_shared/thumbnails/raw/E06.png" toys
song "_shared/thumbnails/raw/E07.png" feelings
song "_shared/thumbnails/raw/E08.png" picnic
song "_shared/thumbnails/raw/E09.png" brave
song "_shared/thumbnails/raw/E10.png" booboo
song "_shared/thumbnails/raw/E11.png" notyet
song "_shared/thumbnails/raw/E12.png" carfactory
song "_shared/thumbnails/raw/E13.png" lemonade
song "_shared/thumbnails/raw/E14.png" bread
song "Tontis Ada/episodes/E01_Gokkusagi/images/final/T01.png" rainbow

# story: Memo & Tonton E01 (raw 3:2 → 16:9), newest variant wins
R="$(at "Memo ve Tonton/episodes/E01_Cilekli_Pasta/images/raw")"
n=1
for i in I04 I13 I15 I16 I25 I27 I31 I34 I38; do
  f="$R/$i.png"; [ -f "$R/${i}_v2.png" ] && f="$R/${i}_v2.png"
  ff -i "$f" -vf "crop=1536:864,scale=1280:720:flags=lanczos" -c:v libwebp -quality 78 "$A/story/cake-$(printf %02d $n).webp"
  n=$((n+1))
done

# character cut-outs (transparent)
for c in afacan balli bailabu_bear findik kuku minik_balik pamuk paytak renkli apple_red banana pear_green strawberry star_yellow ball_blue car_blue elephant flamingo_pink kitten_white turtle_green; do
  ff -i "$QUIZ/assets/objects/cut/$c.png" -vf "scale=360:360:force_original_aspect_ratio=decrease:flags=lanczos" -c:v libwebp -quality 82 -pix_fmt yuva420p "$A/chars/$c.webp"
done

# coloring pages: the picture is the same in every language, so one 300-dpi PNG (big preview) + small grid preview; the printable PDFs per language come from build_prints.py
P="$Y/_shared/printables/en"
mkdir -p "$A/print"
rm -rf "$A/print"/*
for f in "$P"/*_lineart.png; do
  n=$(basename "$f" _lineart.png)
  cp "$f" "$A/print/bailabu-coloring-$n.png"
  ff -i "$f" -vf "scale=320:-2:flags=lanczos" -c:v libwebp -quality 80 "$A/print/$n.webp"
done
python "$(dirname "$0")/build_prints.py"

# sfx (locally synthesized, Quiz/scripts/make_sfx.py)
for s in ding pop cheer confetti quack honk buzz blub swish tick; do
  ff -i "$QUIZ/assets/sfx/$s.wav" -ac 1 -ar 44100 -c:a libmp3lame -b:a 64k "$A/sfx/$s.mp3"
done
du -sh "$A"/*

# fonts (self-hosted subsets, no Google Fonts request): needs uv
F="$Y/_shared/fonts"
uv run -q --with fonttools --with brotli pyftsubset "$F/Baloo2-VF.ttf" --unicodes="U+0000-00FF,U+0100-017F,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212" --layout-features='*' --flavor=woff2 --output-file="$A/fonts/baloo2.woff2"
uv run -q --with fonttools --with brotli pyftsubset "$F/BalooBhaijaan2-VF.ttf" --unicodes="U+0020-007E,U+00A0-00FF,U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F,U+2000-206F" --layout-features='*' --flavor=woff2 --output-file="$A/fonts/baloo-bhaijaan2.woff2"
cp "$F/OFL_BalooBhaijaan2.txt" "$A/fonts/OFL.txt"
