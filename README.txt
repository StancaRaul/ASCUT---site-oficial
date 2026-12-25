# Site Web Oficial — ASCUT UTCN

Acest proiect reprezintă site-ul web oficial realizat pentru organizația **ASCUT** (**Asociația Studenților Constructori din Universitatea Tehnică din Cluj-Napoca**, Facultatea de Construcții). Platforma are rolul de a prezenta activitatea asociației, proiectele și evenimentele studențești, resursele utile pentru studenți și modalitățile de contact.

## Descrierea proiectului

Site-ul este construit ca o aplicație web statică, orientată pe claritate, accesibilitate și funcționare bună atât pe desktop, cât și pe mobil:

- **Prezentare și identitate**: pagina principală (`index.html`) cu slideshow hero, bandă de impact și filtrare rapidă a evenimentelor, completată de `despre.html` (istoric, board de conducere, structura departamentelor).
- **Proiecte și galerie**: secțiuni dedicate proiectelor (`proiecte.html`, `consens.html`, `ascutim-zambete.html`, `sncss.html`, `conaliada.html`) și galeriei media (`galerie.html`) cu filtre pentru foto/video.
- **Resurse pentru studenți**: ghidul bobocului, informații utile și anunțuri (`studenti.html`, `anunturi.html`).
- **Formular de contact**: integrare cu **Web3Forms** (`contact.html` + `script.js`) pentru trimiterea mesajelor fără backend propriu.
- **Suport multilingv**: selector personalizat de limbă (steaguri SVG + etichete, cu dropdown pe mobil/desktop) bazat pe cookie-ul `googtrans` și integrarea Google Translate.

## Structura proiectului

- `index.html` — pagina principală.
- `Pagini Principale/` — paginile secundare (`despre.html`, `proiecte.html`, `galerie.html`, `studenti.html`, `contact.html`, `anunturi.html` și paginile de proiecte).
- `Styles/` — fișierele CSS (`main.css`, `sectiuni.css` etc.) pentru layout responsive, carduri și header.
- `Imagini/` — logo-uri și resurse vizuale locale (iar media voluminoasă poate fi găzduită extern, ex. Cloudflare R2).
- `script.js` — logica de interfață (meniu mobil, filtre, slideshow, dropdown limbi, submit formular).
