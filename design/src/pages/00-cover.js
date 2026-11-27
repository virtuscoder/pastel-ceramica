const { logo, page } = require('../partials');

const css = `
body { height: 900px; overflow: hidden; padding: var(--gap); }
.cv { height: 884px; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(6, 1fr); }
.cv-main { grid-column: 1 / span 6; grid-row: 1 / span 6; padding: 56px 60px 52px; display: flex; flex-direction: column; }
.cv-main .logo-type { font-size: 17px; }
.cv-main .logo-type span { font-size: 11px; }
.cv-main .logo-mark { grid-template-columns: 15px 15px; }
.cv-main .logo-mark i { width: 15px; height: 15px; }
.cv-main h1 { font-size: 92px; line-height: 0.96; letter-spacing: -0.03em; margin-top: auto; }
.cv-main p { margin-top: 28px; font-size: 19px; color: var(--ink-2); max-width: 480px; line-height: 1.5; }
.cv-main .meta { margin-top: 44px; padding-top: 22px; border-top: 1px solid var(--line-soft); display: flex; justify-content: space-between; font: 500 12.500px var(--mono); color: var(--ink-2); }
.toc { grid-column: 7 / span 3; grid-row: 4 / span 3; padding: 32px 34px; }
.toc ol { list-style: none; margin-top: 18px; display: grid; gap: 0; }
.toc li { display: flex; gap: 16px; align-items: baseline; padding: 9px 0; border-top: 1px solid rgba(31,28,25,.14); font-family: var(--serif); font-size: 20px; letter-spacing: -0.01em; }
.toc li b { font: 500 11.500px var(--mono); color: var(--ink-2); letter-spacing: 0; }
`;

const body = `
<div class="grid cv">
  <div class="tile cv-main">
    ${logo()}
    <h1 class="serif">Un site nou,<br>cu magazin <em>online.</em></h1>
    <p>Propunere de design pentru noul pastelceramica.ro: pagina de start, catalogul, pagina de produs, coșul și finalizarea comenzii.</p>
    <div class="meta"><span>PROPUNERE DE DESIGN · V1</span><span>NOIEMBRIE 2026</span></div>
  </div>
  <div class="tile" style="grid-column: 7 / span 6; grid-row: 1 / span 3"><img src="img/home-01.jpg" alt="" style="object-position:50% 60%"></div>
  <div class="tile clay toc">
    <div class="eyebrow">Cuprins</div>
    <ol>
      <li><b>01</b>Sistem vizual</li>
      <li><b>02</b>Acasă</li>
      <li><b>03</b>Categorie</li>
      <li><b>04</b>Produs</li>
      <li><b>05</b>Coș</li>
      <li><b>06</b>Finalizare comandă</li>
      <li><b>07</b>Mobil</li>
    </ol>
  </div>
  <div class="tile" style="grid-column: 10 / span 3; grid-row: 4 / span 2"><img src="img/gresie-04.jpg" alt="" style="object-position:50% 50%"></div>
  <div class="tile sky" style="grid-column: 10 / span 2; grid-row: 6"></div>
  <div class="tile sand" style="grid-column: 12; grid-row: 6"></div>
</div>
`;

module.exports = page('Pastel Ceramica – Propunere de design', css, body).replace('<body>', '<body data-h="900">');
