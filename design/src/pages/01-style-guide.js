const { ico, logo, card, page } = require('../partials');

const css = `
body { padding: 64px var(--pad) 72px; }
.sg-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; }
.sg-head h1 { font-size: 64px; line-height: 1; margin-top: 14px; }
.sg-head p { max-width: 500px; color: var(--ink-2); font-size: 17px; }
.sg { grid-template-columns: repeat(12, 1fr); }
.sg .tile { padding: 36px 40px; }
.sg h2 { font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-2); margin-bottom: 22px; display: flex; justify-content: space-between; }
.sg h2 span { font: 500 12px var(--mono); letter-spacing: 0; color: var(--ink-3); text-transform: none; }

/* concept */
.concept { grid-column: span 7; display: flex; gap: 40px; }
.concept h3 { font-size: 40px; line-height: 1.06; }
.concept p { margin-top: 16px; color: var(--ink-2); max-width: 430px; }
.concept ul { margin-top: 22px; display: grid; gap: 10px; font-size: 14.500px; }
.concept li { display: flex; gap: 12px; }
.concept li b { font: 500 12px var(--mono); color: var(--ink-3); padding-top: 3px; }
.wall { flex: none; width: 300px; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 69px; gap: 8px; background: var(--grout); padding: 8px; border-radius: var(--r); align-self: stretch; align-content: center; }
.wall i { border-radius: var(--r); background: var(--paper); display: block; }
.identity { grid-column: span 5; display: flex; flex-direction: column; }
.identity .lockup { display: grid; place-items: center; background: var(--grout); border-radius: var(--r); min-height: 118px; }
.identity .lockup .logo-type { font-size: 21px; }
.identity .lockup .logo-type span { font-size: 12px; margin-top: 6px; }
.identity .lockup .logo-mark { grid-template-columns: 19px 19px; gap: 3px; }
.identity .lockup .logo-mark i { width: 19px; height: 19px; }
.identity .lockup.dk { background: var(--ink); color: #fff; }
.identity .lockup.dk .logo-mark i:nth-child(4) { background: var(--sage); }
.identity .two { display: grid; grid-template-columns: 1fr; gap: 8px; flex: 1; }
.identity p { font-size: 13.500px; color: var(--ink-2); margin-top: 16px; }

/* colour */
.colors { grid-column: span 12; }
.pal { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px; }
.swt { border-radius: var(--r); overflow: hidden; }
.swt i { display: block; height: 124px; border: 1px solid rgba(31,28,25,.08); border-radius: var(--r); }
.swt b { display: block; font-size: 14px; font-weight: 600; margin-top: 10px; }
.swt span { display: block; font: 500 11.500px var(--mono); color: var(--ink-3); margin-top: 2px; }
.swt small { display: block; font-size: 12.500px; color: var(--ink-2); margin-top: 6px; line-height: 1.35; }

/* type */
.type { grid-column: span 7; }
.spec-row { display: grid; grid-template-columns: 150px 1fr; gap: 24px; padding: 20px 0; border-top: 1px solid var(--line-soft); align-items: baseline; }
.spec-row:first-of-type { border-top: 0; padding-top: 0; }
.spec-row small { font: 500 11.500px var(--mono); color: var(--ink-3); line-height: 1.6; }
.spec-row small b { display: block; font: 600 13px var(--sans); color: var(--ink); }
.t-display { font-size: 76px; line-height: 0.98; letter-spacing: -0.03em; }
.t-h2 { font-size: 44px; line-height: 1.05; }
.t-h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 36; font-size: 24px; letter-spacing: -0.01em; }
.t-body { font-size: 16px; color: var(--ink-2); max-width: 520px; }
.t-price { font-size: 30px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums lining-nums; }
.t-price small { font-size: 15px; font-weight: 500; letter-spacing: 0; color: var(--ink-2); }

/* components */
.comps { grid-column: span 5; }
.crow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 18px 0; border-top: 1px solid var(--line-soft); }
.crow:first-of-type { border-top: 0; padding-top: 0; }
.crow > small { width: 100%; font: 500 11.500px var(--mono); color: var(--ink-3); margin-bottom: 4px; }
.step { height: 48px; width: 150px; border: 1px solid var(--ink); border-radius: var(--r); display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-weight: 600; background: var(--white); }
.pill { height: 42px; padding: 0 16px; border: 1px solid var(--line); border-radius: var(--r); display: inline-flex; align-items: center; font-size: 14px; font-weight: 500; background: var(--white); }
.pill.on { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.cardrow { grid-column: span 12; display: grid; grid-template-columns: 300px 300px 1fr; gap: 40px; align-items: start; }
.cardrow .card { box-shadow: 0 0 0 1px var(--line-soft); }
.notes { display: grid; gap: 18px; align-content: start; }
.notes div { display: grid; grid-template-columns: 28px 1fr; gap: 14px; font-size: 14.500px; color: var(--ink-2); }
.notes div b { color: var(--ink); display: block; font-size: 15px; }
.notes div i { font: 500 12px var(--mono); color: var(--ink-3); font-style: normal; padding-top: 2px; }
`;

const sw = (name, hex, note, border) => `<div class="swt"><i style="background:${hex}"></i><b>${name}</b><span>${hex.toUpperCase()}</span><small>${note}</small></div>`;

const body = `
<div class="sg-head">
  <div><div class="eyebrow">Sistem vizual</div><h1 class="serif">Culori, litere și <em>componente</em></h1></div>
  <p>Un set restrâns de reguli, ca site-ul să arate la fel de îngrijit și peste un an, după ce echipa Pastel Ceramica adaugă singură sute de produse și promoții.</p>
</div>

<div class="grid sg">
  <div class="tile concept">
    <div>
      <h2>Conceptul</h2>
      <h3 class="serif">Pagina e un perete <em>placat.</em></h3>
      <p>Fiecare bloc de conținut este o „placă”, iar fundalul joacă rolul rostului. Plăcile pot fi fotografii, text sau culoare pastel, în formate inspirate din cele reale: 60×60, 60×120, 30×60.</p>
      <ul>
        <li><b>01</b> Rost constant de 8 px între toate plăcile</li>
        <li><b>02</b> Colțuri aproape drepte (3 px), ca muchia unei plăci rectificate</li>
        <li><b>03</b> Fără umbre și degradeuri: suprafețe mate, culoare plină</li>
      </ul>
    </div>
    <div class="wall">
      <i style="grid-column:span 2;grid-row:span 2;background:var(--clay)"></i><i></i><i style="background:var(--sky)"></i>
      <i style="grid-column:span 2;background:var(--ink)"></i>
      <i style="background:var(--sand)"></i><i style="grid-column:span 2;grid-row:span 2"></i><i style="background:var(--sage)"></i>
      <i></i><i style="background:var(--lilac)"></i>
    </div>
  </div>

  <div class="tile identity">
    <h2>Identitate <span>propunere</span></h2>
    <div class="two"><div class="lockup">${logo()}</div><div class="lockup dk">${logo()}</div></div>
    <p>Păstrăm literele late și apăsate din logo-ul actual. Simbolul din patru plăci este o propunere și poate fi înlocuit cu logo-ul final al brandului.</p>
  </div>

  <div class="tile colors">
    <h2>Culori <span>câte un pastel pentru fiecare familie de produse</span></h2>
    <div class="pal">
      ${sw('Rost', '#ece5da', 'Fundalul paginii')}
      ${sw('Hârtie', '#fbf9f5', 'Suprafața plăcilor')}
      ${sw('Cerneală', '#1f1c19', 'Text, butoane')}
      ${sw('Lut', '#ecc9b6', 'Gresie și Faianță')}
      ${sw('Cer', '#c3d3dd', 'Obiecte Sanitare')}
      ${sw('Salvie', '#cbd5c0', 'Mobilier Baie')}
      ${sw('Nisip', '#ead9b0', 'Parchet')}
      ${sw('Lila', '#d2cde8', 'Vizualizator 360°')}
      ${sw('Teracotă', '#b24a2a', 'Promoții, preț redus')}
      ${sw('Pădure', '#3f6b4f', 'Stoc, confirmări')}
    </div>
  </div>

  <div class="tile type">
    <h2>Tipografie <span>cu diacritice românești complete</span></h2>
    <div class="spec-row"><small><b>Titlu principal</b>Fraunces Light<br>100 / 96</small><div class="serif t-display">Îndrăznește să fii <em>diferit.</em></div></div>
    <div class="spec-row"><small><b>Titlu de secțiune</b>Fraunces Light<br>52 / 54</small><div class="serif t-h2">Colecții <em>noi</em> în showroom</div></div>
    <div class="spec-row"><small><b>Nume produs</b>Fraunces Regular<br>22 / 26</small><div class="t-h3">Allmarble Saint Laurent · Patagonia Natural</div></div>
    <div class="spec-row"><small><b>Text</b>Instrument Sans<br>16 / 24</small><div class="t-body">Gresie și faianță din Italia și Spania, obiecte sanitare, mobilier de baie și parchet. Șlefuită, țesătură, înălțime, câștig.</div></div>
    <div class="spec-row"><small><b>Preț</b>Instrument Sans SemiBold<br>cifre tabulare</small><div class="t-price">219,00 lei <small>/ m²</small> &nbsp; <span style="color:var(--terracotta)">5.991,84 lei</span></div></div>
    <div class="spec-row"><small><b>Etichetă</b>Instrument Sans SemiBold<br>12, majuscule, +14%</small><div class="eyebrow">Showroom &amp; magazin online · Promoții de sezon</div></div>
  </div>

  <div class="tile comps">
    <h2>Componente</h2>
    <div class="crow"><small>Butoane</small><a class="btn sm">Adaugă în coș ${ico('arrow')}</a><a class="btn sm ghost">Solicită ofertă</a><span class="round">${ico('arrowUR')}</span><a class="link" style="font-size:14px;margin-left:6px">Vezi tot ${ico('arrow', 'sm')}</a></div>
    <div class="crow"><small>Etichete produs</small><span class="tag dark">Nou</span><span class="tag sale">−15%</span><span class="tag v360">360°</span><span class="tag" style="box-shadow:inset 0 0 0 1px var(--line)">În stoc</span><span class="tag dark">Exterior</span></div>
    <div class="crow"><small>Filtre și variante</small><span class="chip on">Toate</span><span class="chip">Faianță baie</span><span class="pill on">60×120</span><span class="pill">120×120</span></div>
    <div class="crow"><small>Disponibilitate</small><span class="stock">În stoc · Timișoara, Arad</span><span style="width:18px"></span><span class="stock order">La comandă · 7–10 zile</span></div>
    <div class="crow"><small>Formular</small>
      <div class="input ph-txt" style="width:200px">Adresa de e-mail</div>
      <div class="input focus" style="width:128px;justify-content:space-between;font-weight:600">24 <span style="font-weight:400;font-size:13px;color:var(--ink-3)">m²</span></div>
      <div class="step">${ico('minus')}<span>19</span>${ico('plus')}</div>
    </div>
    <div class="crow"><small>Navigare</small>
      <span style="display:inline-flex;gap:10px;align-items:center;font-size:13.500px;color:var(--ink-2);margin-right:18px">Acasă ${ico('right', 'sm')} Gresie și Faianță ${ico('right', 'sm')} <b style="color:var(--ink);font-weight:500">Marazzi</b></span>
      <span class="pill on" style="width:42px;padding:0;justify-content:center;background:var(--ink);color:var(--paper)">1</span><span class="pill" style="width:42px;padding:0;justify-content:center">2</span><span class="pill" style="width:42px;padding:0;justify-content:center">3</span>
    </div>
    <div class="crow"><small>Selecție</small><span class="cb on">${ico('check')}</span><span style="font-size:14px;margin-right:14px">Marazzi</span><span class="cb"></span><span style="font-size:14px;margin-right:14px">Apavisa</span><span class="rd on"></span><span style="font-size:14px;margin-right:14px">Card online</span><span class="rd"></span><span style="font-size:14px">Transfer</span></div>
  </div>

  <div class="tile cardrow">
    <div><h2>Card produs</h2>${card({ img: 'gresie-03.jpg', brand: 'Marazzi', name: 'Allmarble Saint Laurent', meta: 'Gresie porțelanată · 60×120 cm · Lux', price: '219,00', old: '259,00', tags: [['−15%', 'sale'], ['360°', 'v360']], sw: ['#1d1d1f', '#e9e6df', '#b9a78f'], stock: ['În stoc · Timișoara, Arad'] })}</div>
    <div><h2>&nbsp;</h2>${card({ img: 'sanitare-11.jpg', brand: 'Sanycces', name: 'Cadă freestanding Dalia', meta: 'Compozit mineral · 170×80 cm', price: '6.480,00', unit: 'buc.', from: false, tags: [['Nou', 'dark']], stock: ['La comandă · 10–14 zile', 'order'] })}</div>
    <div class="notes">
      <h2>Ce poate administra clientul, fără programator</h2>
      <div><i>01</i><span><b>Produse, prețuri și stoc</b>Preț pe m², pe cutie sau pe bucată; stoc separat pe fiecare showroom.</span></div>
      <div><i>02</i><span><b>Promoții și vouchere</b>Reduceri pe produs, colecție sau brand, cu perioadă de valabilitate; etichetele apar automat.</span></div>
      <div><i>03</i><span><b>Plăcile promoționale</b>Bannerele pastel din pagina de start și din listări se editează ca orice text.</span></div>
      <div><i>04</i><span><b>Conținut</b>Articole de blog, portofoliu, showroomuri, pagini legale.</span></div>
    </div>
  </div>
</div>
`;

module.exports = page('Pastel Ceramica – Sistem vizual', css, body);
