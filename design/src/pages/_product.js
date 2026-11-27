const { ico, head, foot, card, page } = require('../partials');

const css = `
.pdp { grid-template-columns: repeat(12, 1fr); align-items: start; }
.gal { grid-column: span 7; display: grid; gap: var(--gap); grid-template-columns: repeat(4, 1fr); }
.gal .main { grid-column: span 4; height: 690px; }
.gal .main .tags { position: absolute; left: 16px; top: 16px; display: flex; gap: 6px; }
.gal .main .zoom { position: absolute; right: 16px; bottom: 16px; }
.gal .main .count { position: absolute; left: 16px; bottom: 16px; }
.gal .th { height: 200px; }
.gal .wide { grid-column: span 2; height: 274px; padding: 28px 30px; display: flex; gap: 28px; }
.gal .wide h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 24px; line-height: 1.12; letter-spacing: -0.01em; margin-top: 10px; }
.gal .wide p { font-size: 14px; color: var(--ink-2); margin-top: 8px; }
.gal .wide .link { margin-top: 16px; font-size: 14px; }
.gal .wide .dia { flex: none; width: 124px; display: grid; place-items: center; padding-left: 52px; padding-bottom: 14px; }
.gal .th.on { outline: 2px solid var(--ink); outline-offset: -2px; }
.gal .th.face img { transform: scale(3.4); transform-origin: 28% 92%; }
.gal .th.fmt { background: var(--paper); display: grid; place-items: center; }
.gal .th.v { padding: 18px; display: flex; flex-direction: column; justify-content: space-between; }
.gal .th.v b { font-family: var(--serif); font-weight: 400; font-size: 19px; line-height: 1.15; letter-spacing: -0.01em; }
.plate { width: 64px; height: 128px; border: 1.500px solid var(--ink); position: relative; background: var(--grout); }
.plate::before { content: "120 cm"; position: absolute; left: -62px; top: 50%; transform: translateY(-50%); font: 500 11px var(--mono); color: var(--ink-2); }
.plate::after { content: "60 cm"; position: absolute; left: 50%; bottom: -22px; transform: translateX(-50%); font: 500 11px var(--mono); color: var(--ink-2); white-space: nowrap; }

.buy { grid-column: span 5; padding: 36px 40px 36px; }
.buy .top { display: flex; justify-content: space-between; align-items: center; }
.buy .top small { font: 500 12px var(--mono); color: var(--ink-3); }
.buy h1 { font-size: 46px; line-height: 1.04; margin-top: 12px; }
.buy .sub { color: var(--ink-2); margin-top: 10px; font-size: 15.500px; }
.pr { margin-top: 24px; padding-top: 22px; border-top: 1px solid var(--line-soft); display: flex; align-items: baseline; gap: 12px; }
.pr b { font-size: 40px; font-weight: 600; letter-spacing: -0.025em; color: var(--terracotta); font-variant-numeric: lining-nums tabular-nums; line-height: 1; }
.pr b small { font-size: 17px; font-weight: 500; letter-spacing: 0; }
.pr s { color: var(--ink-3); font-size: 17px; }
.pr .tag { align-self: center; }
.pr-note { margin-top: 10px; font-size: 13.500px; color: var(--ink-2); }
.pr-note b { color: var(--ink); font-weight: 600; }

.opt { margin-top: 22px; }
.opt h4 { font-size: 13px; font-weight: 600; margin-bottom: 10px; display: flex; justify-content: space-between; }
.opt h4 span { font-weight: 400; color: var(--ink-2); }
.opt .row { display: flex; gap: 6px; flex-wrap: wrap; }
.pill { height: 42px; padding: 0 16px; border: 1px solid var(--line); border-radius: var(--r); display: inline-flex; align-items: center; font-size: 14px; font-weight: 500; background: var(--white); font-variant-numeric: tabular-nums; }
.pill.on { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.pill.off { color: var(--ink-3); background: transparent; text-decoration: line-through; }
.vars { display: flex; gap: 8px; }
.vars i { width: 52px; height: 52px; border-radius: var(--r); display: block; border: 1px solid rgba(31,28,25,.12); background-size: cover; }
.vars i.on { outline: 2px solid var(--ink); outline-offset: 2px; }

.calc { margin-top: 24px; border-radius: var(--r); background: var(--clay-soft); padding: 22px 22px 20px; }
.calc h4 { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; }
.calc h4 small { margin-left: auto; font-weight: 400; font-size: 13px; color: var(--ink-2); text-decoration: underline; text-underline-offset: 3px; }
.calc .io { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
.calc .input { justify-content: space-between; font-weight: 600; font-size: 17px; border-color: transparent; }
.calc .input small { font-weight: 400; font-size: 13px; color: var(--ink-3); }
.calc .field label { font-weight: 500; color: var(--ink-2); }
.calc .chk { display: flex; align-items: center; gap: 10px; font-size: 14px; margin-top: 14px; }
.calc .res { margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(31,28,25,.12); display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; color: var(--ink-2); }
.calc .res b { font-size: 17px; color: var(--ink); font-weight: 600; }

.add { margin-top: 16px; display: grid; grid-template-columns: 150px 1fr; gap: 8px; }
.step { height: 56px; border: 1px solid var(--ink); border-radius: var(--r); display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-weight: 600; background: var(--white); }
.step small { display: block; font-size: 11px; font-weight: 500; color: var(--ink-3); text-align: center; line-height: 1; margin-top: 2px; }
.add .btn { height: 56px; font-size: 16px; justify-content: space-between; padding: 0 22px; }
.add .btn span { display: inline-flex; gap: 10px; align-items: center; }
.alt { margin-top: 8px; display: grid; grid-template-columns: 1fr 1fr 52px; gap: 8px; }
.alt .btn { height: 48px; padding: 0 12px; font-size: 14px; }

.avail { margin-top: 26px; border-top: 1px solid var(--line-soft); }
.avail li { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--line-soft); font-size: 14.500px; }
.avail li span:first-child { display: inline-flex; gap: 10px; align-items: center; font-weight: 500; }
.perks { margin-top: 20px; display: flex; flex-direction: column; gap: 12px; font-size: 14px; color: var(--ink-2); }
.perks li { display: flex; gap: 12px; align-items: center; }
.perks b { color: var(--ink); font-weight: 600; }

/* details */
.det { grid-template-columns: repeat(12, 1fr); margin-top: 72px; align-items: start; }
.info { grid-column: span 8; padding: 0 48px 48px; }
.tabs2 { display: flex; gap: 34px; border-bottom: 1px solid var(--line-soft); margin: 0 -48px; padding: 0 48px; font-weight: 600; font-size: 15px; }
.tabs2 span { padding: 22px 0 20px; border-bottom: 2px solid transparent; margin-bottom: -1px; color: var(--ink-2); }
.tabs2 span.on { color: var(--ink); border-color: var(--ink); }
.info h2 { font-size: 36px; line-height: 1.1; margin-top: 40px; }
.info p { margin-top: 16px; color: var(--ink-2); max-width: 680px; font-size: 16.500px; line-height: 1.6; }
.spec { margin-top: 36px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 48px; }
.spec div { display: flex; justify-content: space-between; padding: 13px 0; border-bottom: 1px solid var(--line-soft); font-size: 14.500px; }
.spec div span { color: var(--ink-2); }
.spec div b { font-weight: 600; font-variant-numeric: tabular-nums; }
.docs { margin-top: 28px; display: flex; gap: 8px; }
.docs a { height: 48px; padding: 0 18px; border: 1px solid var(--line); border-radius: var(--r); display: inline-flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; }
.docs small { color: var(--ink-3); }

.side { grid-column: span 4; display: grid; gap: var(--gap); }
.side .v { padding: 32px; min-height: 250px; display: flex; flex-direction: column; }
.side .v h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 144; font-weight: 300; font-size: 34px; line-height: 1.06; letter-spacing: -0.02em; margin-top: 12px; }
.side .v .btn { margin-top: auto; align-self: flex-start; }
.side .x { padding: 28px 32px; }
.side .x h4 { font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; }
.side .x p { font-size: 13.500px; color: var(--ink-2); margin-top: 6px; }
.mini { display: flex; gap: 14px; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--line-soft); }
.mini:last-child { border: 0; padding-bottom: 0; }
.mini .im { width: 60px; height: 60px; border-radius: var(--r); flex: none; display: grid; place-items: center; font: 600 10px var(--mono); color: var(--ink-2); text-align: center; line-height: 1.2; }
.mini b { display: block; font-size: 14.500px; font-weight: 600; line-height: 1.25; }
.mini span { font-size: 13px; color: var(--ink-2); }
.mini .round { margin-left: auto; width: 38px; height: 38px; }
.prods { grid-template-columns: repeat(4, 1fr); }

/* cart drawer */
.veil { position: absolute; inset: 0; background: rgba(31,28,25,.5); z-index: 5; }
.drawer { position: absolute; top: 0; right: 0; width: 500px; height: 900px; background: var(--paper); z-index: 6; display: flex; flex-direction: column; }
.dr-head { padding: 26px 32px 22px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--line-soft); }
.dr-head h2 { font-size: 30px; line-height: 1; }
.dr-head h2 small { font-family: var(--sans); font-size: 14px; color: var(--ink-2); letter-spacing: 0; margin-left: 8px; font-weight: 400; }
.dr-ok { margin: 16px 32px 0; padding: 12px 16px; border-radius: var(--r); background: var(--sage-soft); display: flex; gap: 10px; align-items: center; font-size: 14px; font-weight: 500; color: #2f4d3a; }
.dr-items { padding: 6px 32px 0; flex: 1; }
.ci { display: grid; grid-template-columns: 92px 1fr; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line-soft); }
.ci .im { width: 92px; height: 92px; border-radius: var(--r); overflow: hidden; }
.ci .brand { font-size: 11px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-3); }
.ci h3 { font-family: var(--serif); font-weight: 400; font-size: 19px; line-height: 1.2; letter-spacing: -0.01em; margin-top: 2px; }
.ci .meta { font-size: 13px; color: var(--ink-2); margin-top: 3px; }
.ci .row { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; }
.ci .step { height: 38px; width: 124px; padding: 0 10px; border-color: var(--line); font-size: 14px; }
.ci .step .ico { width: 14px; height: 14px; }
.ci .row b { font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
.ci .rm { font-size: 12.500px; color: var(--ink-3); text-decoration: underline; text-underline-offset: 3px; }
.dr-up { margin: 18px 32px 0; padding: 14px 16px; border-radius: var(--r); background: var(--grout); display: flex; gap: 14px; align-items: center; }
.dr-up .mini { padding: 0; border: 0; flex: 1; }
.dr-foot { padding: 20px 32px 28px; border-top: 1px solid var(--line-soft); }
.dr-foot .tot { display: flex; justify-content: space-between; align-items: baseline; }
.dr-foot .tot span { font-size: 15px; font-weight: 600; }
.dr-foot .tot b { font-size: 26px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.dr-foot p { font-size: 13px; color: var(--ink-2); margin-top: 4px; }
.dr-foot .btn { margin-top: 16px; height: 56px; font-size: 16px; }
.dr-foot .sec2 { margin-top: 8px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dr-foot .sec2 .btn { margin-top: 0; height: 46px; font-size: 14px; }
`;

const related = [
  { img: 'gresie-16.jpg', brand: 'Marazzi', name: 'Allmarble Statuario', meta: 'Gresie porțelanată · 60×120 cm · Lux', price: '229,00', sw: ['#f0eee9', '#8f8a84'], stock: ['În stoc · Timișoara'] },
  { img: 'gresie-13.jpg', brand: 'Marazzi', name: 'Allmarble Capraia', meta: 'Gresie porțelanată · 120×278 cm · Mat', price: '412,00', tags: [['Nou']], sw: ['#d9cdbd', '#7a5a3f'], stock: ['La comandă · 10–14 zile', 'order'] },
  { img: 'gresie-20.jpg', brand: 'Undefasa', name: 'Larvik Negro', meta: 'Gresie porțelanată · 60×120 cm · Lucios', price: '176,00', old: '196,00', tags: [['−10%', 'sale']], sw: ['#1d1d1f', '#e8e4dc'], stock: ['În stoc · Arad, Cluj'] },
  { img: 'parchet-07.jpg', brand: 'Haro', name: 'Stejar Afumat Universal', meta: 'Parchet stratificat · 2200×240 mm', price: '318,00', sw: ['#4a3626', '#a98c63'], stock: ['În stoc · Timișoara'] },
];

const drawer = `
<div class="veil"></div>
<aside class="drawer">
  <div class="dr-head"><h2 class="serif">Coșul tău <small>2 produse</small></h2><span class="round">${ico('x')}</span></div>
  <div class="dr-ok">${ico('check')} Allmarble Saint Laurent a fost adăugat în coș.</div>
  <div class="dr-items">
    <div class="ci">
      <div class="im"><img src="img/gresie-03.jpg" alt=""></div>
      <div>
        <div class="brand">Marazzi</div>
        <h3>Allmarble Saint Laurent</h3>
        <div class="meta">60×120 cm · Lux · 19 cutii = 27,36 m²</div>
        <div class="row"><div class="step">${ico('minus')}<span class="num">19 cutii</span>${ico('plus')}</div><b>5.991,84 lei</b></div>
      </div>
    </div>
    <div class="ci">
      <div class="im"><img src="img/sanitare-12.jpg" alt=""></div>
      <div>
        <div class="brand">Artceram</div>
        <h3>Lavoar pe blat Cup Ø 46 cm</h3>
        <div class="meta">Ceramică · Alb lucios</div>
        <div class="row"><div class="step">${ico('minus')}<span class="num">1 buc.</span>${ico('plus')}</div><b>1.240,00 lei</b></div>
      </div>
    </div>
  </div>
  <div class="dr-up">
    <div class="mini"><div class="im tile sand">ADEZIV<br>C2TE S1</div><div><b>Adeziv flexibil pentru plăci mari</b><span>6 saci × 25 kg · 78,00 lei / sac</span></div></div>
    <a class="btn sm ghost">Adaugă</a>
  </div>
  <div class="dr-foot">
    <div class="tot"><span>Subtotal</span><b>7.231,84 lei</b></div>
    <p>TVA inclus. Livrarea și reducerile se calculează la finalizarea comenzii.</p>
    <a class="btn block">Finalizează comanda ${ico('arrow')}</a>
    <div class="sec2"><a class="btn ghost">Vezi coșul</a><a class="btn ghost">Solicită ofertă pentru coș</a></div>
  </div>
</aside>`;

module.exports = ({ withDrawer = false } = {}) => page('Pastel Ceramica – Allmarble Saint Laurent', css, `
${head('gresie', withDrawer ? 2 : 1)}
<main class="wrap">
  <div class="crumbs"><span>Acasă</span>${ico('right')}<span>Gresie și Faianță</span>${ico('right')}<span>Marazzi</span>${ico('right')}<span>Allmarble</span>${ico('right')}<b>Allmarble Saint Laurent 60×120</b></div>

  <div class="grid pdp">
    <div class="gal">
      <div class="tile main">
        <img src="img/gresie-03.jpg" alt="">
        <div class="tags"><span class="tag sale">−15%</span><span class="tag">În stoc</span></div>
        <span class="tag count num">1 / 6</span>
        <span class="round paper zoom">${ico('search')}</span>
      </div>
      <div class="tile th on"><img src="img/gresie-03.jpg" alt=""></div>
      <div class="tile th face"><img src="img/gresie-03.jpg" alt=""></div>
      <div class="tile th"><img src="img/home-06.jpg" alt="" style="object-position:50% 80%"></div>
      <div class="tile lilac th v"><span class="round">${ico('v360')}</span><b>Vezi placa în Vizualizatorul 360°</b></div>
      <div class="tile wide">
        <div class="dia"><div class="plate"></div></div>
        <div><div class="eyebrow">Format și ambalare</div><h3 style="white-space:nowrap;font-size:21px">60×120 cm<br>rectificată, 10 mm</h3><p>2 plăci / cutie = 1,44 m²<br>31 kg / cutie<br>32 de cutii / palet</p></div>
      </div>
      <div class="tile sage wide" style="flex-direction:column;gap:0">
        <div class="eyebrow" style="color:#40493a">Mostre</div><h3>Vrei să vezi placa la tine acasă?</h3><p style="color:#40493a">Comandă o mostră 20×20 cm sau vino în showroom să o vezi la lumină naturală.</p>
        <a class="link" style="margin-top:auto;align-self:flex-start">Comandă o mostră ${ico('arrow', 'sm')}</a>
      </div>
    </div>

    <div class="tile buy">
      <div class="top"><div class="eyebrow">Marazzi · Colecția Allmarble</div><small>Cod PC-10482</small></div>
      <h1 class="serif">Allmarble <em>Saint Laurent</em></h1>
      <p class="sub">Gresie porțelanată rectificată cu aspect de marmură neagră, pentru pardoseală și perete.</p>

      <div class="pr"><b>219,00 <small>lei / m²</small></b><s class="num">259,00 lei</s><span class="tag sale">Economisești 15%</span></div>
      <p class="pr-note"><b class="num">315,36 lei / cutie</b> · 1 cutie = 1,44 m² (2 plăci) · TVA inclus</p>

      <div class="opt"><h4>Format <span>60×120 cm</span></h4>
        <div class="row"><span class="pill">60×60</span><span class="pill on">60×120</span><span class="pill">120×120</span><span class="pill off">120×278</span></div></div>
      <div class="opt"><h4>Finisaj <span>Lux (lucios)</span></h4>
        <div class="row"><span class="pill on">Lux</span><span class="pill">Mat</span><span class="pill">Silk</span></div></div>

      <div class="calc">
        <h4>${ico('calc')} Calculator de necesar <small>Cum măsor?</small></h4>
        <div class="io">
          <div class="field"><label>Suprafața de acoperit</label><div class="input focus num">24 <small>m²</small></div></div>
          <div class="field"><label>Cantitate necesară</label><div class="input num">19 <small>cutii · 27,36 m²</small></div></div>
        </div>
        <div class="chk"><span class="cb on">${ico('check')}</span> Adaugă 10% rezervă pentru tăieturi și pierderi</div>
        <div class="res"><span>38 de plăci · aprox. 590 kg</span><span>Total <b class="num">5.991,84 lei</b></span></div>
      </div>

      <div class="add">
        <div class="step">${ico('minus')}<span class="num">19<small>cutii</small></span>${ico('plus')}</div>
        <a class="btn"><span>${ico('bag')} Adaugă în coș</span><span class="num">5.991,84 lei</span></a>
      </div>
      <div class="alt">
        <a class="btn ghost">${ico('sample')} Comandă o mostră</a>
        <a class="btn ghost">${ico('mail')} Solicită ofertă</a>
        <a class="btn ghost" style="padding:0">${ico('heart')}</a>
      </div>

      <ul class="avail">
        <li><span>${ico('pin')} Showroom Timișoara</span><span class="stock">În stoc · 42 de cutii</span></li>
        <li><span>${ico('pin')} Showroom Arad</span><span class="stock">În stoc · 18 cutii</span></li>
        <li><span>${ico('pin')} Showroom Cluj</span><span class="stock order">La comandă · 7–10 zile</span></li>
      </ul>
      <ul class="perks">
        <li>${ico('truck')} <span><b>Livrare paletizată</b> în 3–5 zile lucrătoare, oriunde în țară</span></li>
        <li>${ico('store')} <span><b>Ridicare gratuită</b> din showroom</span></li>
        <li>${ico('shield')} <span><b>Plată securizată</b> cu cardul sau prin transfer bancar</span></li>
      </ul>
    </div>
  </div>

  <div class="grid det">
    <div class="tile info">
      <div class="tabs2"><span class="on">Descriere</span><span>Specificații tehnice</span><span>Livrare și retur</span><span>Documente (3)</span><span>Întrebări (4)</span></div>
      <h2 class="serif">Eleganța marmurei, fără <em>grijile</em> ei.</h2>
      <p>Allmarble reinterpretează cele mai apreciate marmuri naturale într-o gresie porțelanată rezistentă, ușor de întreținut. Saint Laurent aduce un negru profund, traversat de vene albe și aurii, pentru spații cu personalitate: livinguri, băi, holuri sau spații comerciale.</p>
      <div class="spec">
        ${[['Brand', 'Marazzi · Italia'], ['Colecție', 'Allmarble'], ['Material', 'Gresie porțelanată'], ['Format', '60×120 cm'], ['Grosime', '10 mm'], ['Finisaj', 'Lux (lucios)'], ['Margini', 'Rectificate'], ['Utilizare', 'Interior · pardoseală și perete'], ['Rezistență la îngheț', 'Da'], ['Plăci / cutie', '2'], ['m² / cutie', '1,44'], ['Greutate / cutie', '31 kg']].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="docs">
        <a>${ico('file')} Fișă tehnică <small>PDF · 1,2 MB</small></a>
        <a>${ico('file')} Catalog Allmarble <small>PDF · 18 MB</small></a>
        <a>${ico('file')} Ghid de montaj <small>PDF</small></a>
      </div>
    </div>
    <div class="side">
      <div class="tile lilac v">
        <div class="eyebrow" style="color:#4b4763">Vizualizator 360°</div>
        <h3>Vezi cum arată Saint Laurent în camera ta.</h3>
        <a class="btn sm">${ico('v360')} Deschide vizualizatorul</a>
      </div>
      <div class="tile x">
        <h4>Ai nevoie și de</h4>
        <p>Recomandate de consultanții noștri pentru montajul acestei plăci.</p>
        <div style="margin-top:10px">
          <div class="mini"><div class="im tile sand">ADEZIV<br>C2TE S1</div><div><b>Adeziv flexibil pentru plăci mari</b><span>25 kg · 78,00 lei</span></div><span class="round">${ico('plus')}</span></div>
          <div class="mini"><div class="im tile sky">CHIT<br>2 kg</div><div><b>Chit de rosturi antracit</b><span>2 kg · 46,00 lei</span></div><span class="round">${ico('plus')}</span></div>
          <div class="mini"><div class="im tile sage">CLIPS<br>1 mm</div><div><b>Sistem de nivelare, 100 buc.</b><span>1 mm · 59,00 lei</span></div><span class="round">${ico('plus')}</span></div>
        </div>
      </div>
    </div>
  </div>

  <section class="sec" style="padding-top:72px">
    <div class="sec-head">
      <div><div class="eyebrow">Din aceeași colecție și alternative</div><h2 class="serif">Se potrivește <em>cu</em></h2></div>
      <a class="link">Vezi colecția Allmarble ${ico('arrow', 'sm')}</a>
    </div>
    <div class="grid prods">${related.map(card).join('')}</div>
  </section>
</main>
${foot()}
${withDrawer ? drawer : ''}
`).replace('<body>', withDrawer ? '<body data-h="900" style="height:900px;overflow:hidden;position:relative">' : '<body>');
