# Matematik – övning, förklaring och förhör

En webbplats där eleverna övar med slumpade uppgifter, får förklaringar steg för steg
med visuellt stöd, förhör sig själva och följer sina framsteg. Allt körs i webbläsaren;
ingen server, inget konto och ingen elevdata lämnar datorn.

## Struktur

```
index.html            Startsida – väljer kapitel
kapitel.html          Ett kapitel: kapitel.html?k=algebra
framsteg.html         Mina framsteg för alla kapitel (kan sparas som PDF)
assets/
  css/app.css         All design
  fonts/              Inter, Source Serif 4, STIX Two Text (SIL Open Font License)
  js/site.js          Sidans namn, årskurser och kapitel  ← ändra här
  js/art.js           Bilderna (SVG) på startsidan och i kapitlen
  js/engine.js        Motorn: nivåer, övning, förhör, provläge, rättning, framsteg
  js/chapters/        Ett innehållspaket per kapitel
    algebra.js        Algebra och matematiska samband
    _mall.js          Mall för ett nytt kapitel
```

## Köra lokalt

Öppna `index.html` direkt i webbläsaren. Vill du testa som på riktigt
(samma adress för alla sidor) kan du köra en enkel server i mappen:

```
python3 -m http.server
```

och gå till http://localhost:8000.

## Publicera med GitHub Pages

1. Skapa ett repo och lägg upp innehållet i den här mappen.
2. Settings → Pages → Source: *Deploy from a branch*, välj `main` och `/ (root)`.
3. Sidan hamnar på `https://<användarnamn>.github.io/<repo>/`.

## Lägga till ett kapitel

1. Kopiera `assets/js/chapters/_mall.js` till t.ex. `geometri.js`
   och ändra `registerChapter({id:'geometri', …})`.
2. Ändra raden för kapitlet i `assets/js/site.js` till `ready:true`.
   Där står också vilken årskurs (`grade`), vilket nummer (`nr`), vilken bild (`art`)
   och vilken bakgrundsfärg (`bg`) kapitlet har.
3. Ge gärna varje område en egen liten bild med `art:'<svg …>'` i kapitelfilen.

En ny årskurs öppnas genom att sätta `ready:true` på den i `grades` i `site.js`.

Inga HTML-sidor behöver ändras.

## Sparad data (localStorage)

| Nyckel | Innehåll |
|---|---|
| `matte-framsteg` | Mina framsteg: övning per område och dag, förhör och prov |
| `matte-vis` | Om visuellt stöd är på eller av |
| `matte-sb` | Om sidopanelen är ihopfälld |
| `matte-ak` | Vilken årskurs eleven senast valde |

Data finns bara i den webbläsare där eleven övar. Godkänt-gränsen (70 %) ändras
med `PASS` i `engine.js`.

## Testa innan du publicerar

I mappen `tests/` finns ett automatiskt test som går igenom alla funktioner
(övning på alla nivåer, förklaringar, förhör, provläge, Mina framsteg, PDF, mobil).
Det kräver Python och Playwright:

```
pip install playwright && playwright install chromium
python3 -m http.server 8765 &
python3 tests/e2e.py http://localhost:8765/ tests/resultat
```
