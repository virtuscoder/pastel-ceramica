const { ico, head, foot, card, page } = require('../partials');

const css = `
.cat-head { grid-template-columns: repeat(12, 1fr); }
.cat-intro { grid-column: span 8; padding: 44px 48px 40px; }
.cat-intro h1 { font-size: 76px; line-height: 1; letter-spacing: -0.03em; margin-top: 14px; }
.cat-intro p { max-width: 600px; color: var(--ink-2); font-size: 17px; margin-top: 18px; }
.cat-intro .subs { display: flex; gap: 8px; margin-top: 30px; flex-wrap: wrap; }
.cat-intro .subs .chip { background: transparent; border-color: rgba(31,28,25,.25); }
.cat-intro .subs .chip.on { background: var(--ink); border-color: var(--ink); }
.cat-intro .subs .chip small { font-size: 12px; opacity: .6; font-weight: 500; }
.cat-photo { grid-column: span 4; min-height: 330px; }

.shop { display: grid; grid-template-columns: 312px minmax(0, 1fr); gap: var(--gap); margin-top: var(--gap); align-items: start; }

/* filters */
.filters { padding: 8px 24px 24px; }
.f-top { display: flex; justify-content: space-between; align-items: center; padding: 16px 0 14px; font-weight: 600; }
.f-top span { display: inline-flex; gap: 10px; align-items: center; }
.f-top a { font-size: 13px; font-weight: 500; color: var(--ink-2); text-decoration: underline; text-underline-offset: 3px; }
.fg { border-top: 1px solid var(--line-soft); padding: 18px 0 20px; }
.fg > h4 { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 14px; }
.fg > h4 .ico { width: 14px; height: 14px; opacity: .6; }
.fg ul { display: flex; flex-direction: column; gap: 11px; }
.fg li { display: flex; align-items: center; gap: 11px; font-size: 14.500px; }
.fg li small { margin-left: auto; font-size: 12.500px; color: var(--ink-3); font-variant-numeric: tabular-nums; }
.fg .more { margin-top: 12px; font-size: 13.500px; font-weight: 600; display: inline-flex; gap: 6px; align-items: center; }
.fmt { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.fmt span { height: 38px; border: 1px solid var(--line); border-radius: var(--r); display: grid; place-items: center; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; background: var(--white); }
.fmt span.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.looks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.looks div { font-size: 12.500px; text-align: center; }
.looks i { display: block; aspect-ratio: 1; border-radius: var(--r); margin-bottom: 6px; border: 1px solid rgba(31,28,25,.1); background-size: cover; background-position: center; }
.looks .on i { outline: 2px solid var(--ink); outline-offset: 2px; }
.cols { display: flex; flex-wrap: wrap; gap: 10px; }
.cols i { width: 30px; height: 30px; border-radius: 50%; border: 1px solid rgba(31,28,25,.15); display: block; }
.cols i.on { outline: 2px solid var(--ink); outline-offset: 2px; }
.range { margin-top: 6px; }
.range .track { height: 3px; background: var(--line); border-radius: 2px; position: relative; margin: 12px 9px 22px; }
.range .track b { position: absolute; left: 14%; right: 32%; top: 0; bottom: 0; background: var(--ink); }
.range .track i { position: absolute; top: -8px; width: 19px; height: 19px; margin-left: -9px; border-radius: 50%; background: var(--paper); border: 2px solid var(--ink); }
.range .io { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; color: var(--ink-3); }
.range .input { height: 40px; font-size: 14px; padding: 0 12px; justify-content: space-between; }
.range .input small { color: var(--ink-3); font-size: 12px; }
.sel { height: 44px; border: 1px solid var(--line); border-radius: var(--r); padding: 0 14px; display: flex; align-items: center; justify-content: space-between; font-size: 14px; background: var(--white); margin-top: 14px; }
.sel span { display: inline-flex; align-items: center; gap: 8px; }

/* toolbar */
.bar { padding: 14px 16px 14px 24px; display: flex; align-items: center; gap: 12px; margin-bottom: var(--gap); }
.bar .cnt { font-weight: 600; margin-right: 8px; white-space: nowrap; }
.bar .chip { height: 34px; padding: 0 10px 0 14px; font-size: 13.500px; background: var(--grout); border-color: transparent; }
.bar .chip .ico { width: 13px; height: 13px; }
.bar .clear { white-space: nowrap; font-size: 13.500px; color: var(--ink-2); text-decoration: underline; text-underline-offset: 3px; }
.bar .sp { flex: 1; }
.seg { display: flex; border: 1px solid var(--line); border-radius: var(--r); overflow: hidden; font-size: 13.500px; font-weight: 500; }
.seg span { height: 40px; padding: 0 14px; display: inline-flex; align-items: center; gap: 8px; }
.seg span.on { background: var(--ink); color: var(--paper); }
.seg .ico { width: 16px; height: 16px; }
.bar .sel { margin-top: 0; height: 42px; min-width: 216px; white-space: nowrap; }
.bar .sel small { color: var(--ink-3); font-size: 13px; margin-right: 6px; }

.results { grid-template-columns: repeat(3, 1fr); }
.results .card h3 { font-size: 21px; }
.slot { padding: 32px; display: flex; flex-direction: column; }
.slot h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 144; font-weight: 300; font-size: 36px; line-height: 1.06; letter-spacing: -0.02em; margin-top: 14px; }
.slot p { margin-top: 14px; font-size: 15px; color: #40493a; }
.slot ul { margin-top: 20px; display: flex; flex-direction: column; gap: 10px; font-size: 14.500px; }
.slot li { display: flex; gap: 10px; align-items: center; }
.slot .cta { margin-top: auto; display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }

.pager { margin-top: var(--gap); padding: 22px 24px; display: flex; align-items: center; justify-content: space-between; }
.pager .pages { display: flex; gap: 6px; align-items: center; }
.pager .pages span { width: 42px; height: 42px; display: grid; place-items: center; border-radius: var(--r); font-size: 14.500px; font-weight: 500; font-variant-numeric: tabular-nums; }
.pager .pages span.on { background: var(--ink); color: var(--paper); }
.pager .pages span.b { border: 1px solid var(--line); }
.pager .prog { display: flex; align-items: center; gap: 14px; font-size: 14px; color: var(--ink-2); }
.pager .prog i { width: 140px; height: 3px; background: var(--line); display: block; position: relative; }
.pager .prog i::after { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 11%; background: var(--ink); }

.below { grid-template-columns: repeat(12, 1fr); margin-top: 72px; }
.seo { grid-column: span 7; padding: 44px 48px; }
.seo h2 { font-size: 34px; line-height: 1.1; }
.seo p { margin-top: 16px; color: var(--ink-2); max-width: 620px; }
.seo .link { margin-top: 22px; font-size: 14px; }
.help { grid-column: span 5; padding: 44px 48px; display: flex; flex-direction: column; }
.help h2 { font-size: 34px; line-height: 1.1; margin-top: 12px; }
.help p { margin-top: 14px; color: #3d4a54; }
.help .cta { margin-top: auto; padding-top: 28px; display: flex; gap: 20px; align-items: center; }
`;

const cb = (on) => `<span class="cb ${on ? 'on' : ''}">${on ? ico('check') : ''}</span>`;
const list = (rows) => `<ul>${rows.map(([t, n, on]) => `<li>${cb(on)} ${t}<small>${n}</small></li>`).join('')}</ul>`;

const tex = {
  marble: 'linear-gradient(115deg, transparent 38%, rgba(120,120,125,.35) 39%, transparent 41%, transparent 62%, rgba(120,120,125,.25) 63%, transparent 64.500%), #f1efeb',
  concrete: 'radial-gradient(circle at 30% 30%, #b9b6b0, #9d9a94)',
  wood: 'repeating-linear-gradient(90deg, #b08b62 0 9px, #a57f57 9px 10px, #b99670 10px 21px, #9f7a52 21px 22px)',
  stone: 'radial-gradient(circle at 70% 60%, #d8cfc0 0 18%, transparent 19%), radial-gradient(circle at 25% 35%, #cfc4b2 0 14%, transparent 15%), #e2dacd',
  plain: '#ecc9b6',
  decor: 'conic-gradient(from 45deg at 50% 50%, #2f4858 25%, #f1efeb 0 50%, #2f4858 0 75%, #f1efeb 0) 0 0 / 50% 50%',
};

const products = [
  { img: 'gresie-03.jpg', brand: 'Marazzi', name: 'Allmarble Saint Laurent', meta: 'Gresie porțelanată · 60×120 cm · Lux', price: '219,00', old: '259,00', tags: [['−15%', 'sale'], ['360°', 'v360']], sw: ['#1d1d1f', '#e9e6df', '#b9a78f'], stock: ['În stoc · Timișoara, Arad'] },
  { img: 'gresie-13.jpg', brand: 'Apavisa', name: 'Patagonia Natural', meta: 'Gresie porțelanată · 120×260 cm · Mat', price: '389,00', tags: [['Nou']], sw: ['#d9cdbd', '#7a5a3f'], stock: ['La comandă · 10–14 zile', 'order'] },
  { img: 'gresie-04.jpg', brand: 'Marazzi', name: 'Chill Terracotta', meta: 'Faianță · 25×76 cm · Mat', price: '164,00', sw: ['#b96f56', '#e8dccb', '#8a9a8b'], stock: ['În stoc · Timișoara, Cluj'], pos: '50% 55%' },
  { img: 'gresie-05.jpg', brand: 'Marazzi', name: 'Treverksoul Grey', meta: 'Gresie aspect lemn · 20×120 cm · Mat', price: '149,00', tags: [['360°', 'v360']], sw: ['#a8a39a', '#c9b08c', '#6f5a45'], stock: ['În stoc · toate showroomurile'] },
  null,
  { img: 'gresie-16.jpg', brand: 'Grespania', name: 'Marmorea Calacata', meta: 'Gresie porțelanată · 60×120 cm · Lucios', price: '239,00', sw: ['#f0eee9', '#8f8a84'], stock: ['În stoc · Arad'] },
  { img: 'gresie-19.jpg', brand: 'Apavisa', name: 'Zinc Green Hexagon', meta: 'Gresie porțelanată · 25×29 cm · Relief', price: '246,00', tags: [['360°', 'v360']], sw: ['#7fb3a3', '#3c3c3c', '#b9b3a6'], stock: ['La comandă · 10–14 zile', 'order'] },
  { img: 'gresie-02.jpg', brand: 'Undefasa', name: 'Geo Gris Decor', meta: 'Faianță decor · 25×75 cm · Mat', price: '119,00', old: '139,00', tags: [['−14%', 'sale']], sw: ['#c9c7c2', '#efede8'], stock: ['În stoc · Timișoara'] },
  { img: 'gresie-15.jpg', brand: 'Marazzi', name: 'Cementum Carbon', meta: 'Gresie porțelanată · 60×60 cm · Mat', price: '132,00', sw: ['#55524e', '#a29d95', '#d6d0c5'], stock: ['În stoc · toate showroomurile'], pos: '50% 70%' },
  { img: 'gresie-12.jpg', brand: 'Grespania', name: 'Sajonia Blanco', meta: 'Faianță · 30×90 cm · Lucios', price: '158,00', tags: [['Nou']], sw: ['#f3f1ec', '#cfc8ba'], stock: ['În stoc · Cluj'] },
  { img: 'gresie-08.jpg', brand: 'Marazzi', name: 'Caracter Mix', meta: 'Gresie exterior 20 mm · 60×60 cm', price: '198,00', tags: [['Exterior', 'dark']], sw: ['#b8b2a6', '#7d776c'], stock: ['La comandă · 7–10 zile', 'order'] },
  { img: 'gresie-22.jpg', brand: 'Cuna', name: 'Decus Hexagon Madera', meta: 'Gresie porțelanată · 20×24 cm · Mat', price: '139,00', sw: ['#8c8c8c', '#e7e4de', '#3a3a3a'], stock: ['În stoc · Timișoara'] },
];

const slot = `
<div class="tile sage slot">
  <div class="eyebrow" style="color:#40493a">Consultanță gratuită</div>
  <h3>Nu ești sigur ce cantitate îți trebuie?</h3>
  <p>Trimite-ne schița sau dimensiunile încăperii și primești calculul de necesar în aceeași zi.</p>
  <ul><li>${ico('check')} Calcul cu rezervă pentru tăieturi</li><li>${ico('check')} Recomandări de adeziv și chit</li><li>${ico('check')} Mostre în showroom</li></ul>
  <div class="cta"><a class="btn sm">Solicită ofertă ${ico('arrow')}</a><span style="font-size:13.500px">sau sună la <b>0726 255 902</b></span></div>
</div>`;

const body = `
${head('gresie', 2)}
<main class="wrap">
  <div class="crumbs"><span>Acasă</span>${ico('right')}<b>Gresie și Faianță</b></div>

  <div class="grid cat-head">
    <div class="tile clay cat-intro">
      <div class="eyebrow">25 de colecții · 186 de produse</div>
      <h1 class="serif">Gresie și <em>Faianță</em></h1>
      <p>Colecții moderne de gresie și faianță pentru baie, bucătărie, living și exterior, de la producători din Italia și Spania. Prețuri pe m², stoc actualizat în timp real.</p>
      <div class="subs">
        <span class="chip on">Toate</span>
        <span class="chip">Gresie interior <small>84</small></span>
        <span class="chip">Gresie exterior <small>22</small></span>
        <span class="chip">Faianță baie <small>46</small></span>
        <span class="chip">Faianță bucătărie <small>18</small></span>
        <span class="chip">Plăci format mare <small>10</small></span>
        <span class="chip">Decor și mozaic <small>18</small></span>
      </div>
    </div>
    <div class="tile cat-photo"><img src="img/gresie-14.jpg" alt="" style="object-position: 70% 50%"></div>
  </div>

  <div class="shop">
    <aside class="tile filters">
      <div class="f-top"><span>${ico('sliders')} Filtre</span><a>Resetează</a></div>

      <div class="fg"><h4>Disponibilitate ${ico('minus')}</h4>
        ${list([['În stoc', 128, 1], ['La comandă', 58, 0], ['Promoție', 24, 0]])}
        <div class="sel"><span>${ico('pin', 'sm')} Stoc în: Toate showroomurile</span>${ico('down', 'sm')}</div>
      </div>

      <div class="fg"><h4>Tip produs ${ico('minus')}</h4>
        ${list([['Gresie porțelanată', 112, 0], ['Faianță', 46, 0], ['Decor și mozaic', 18, 0], ['Plăci format mare', 10, 0]])}
      </div>

      <div class="fg"><h4>Brand ${ico('minus')}</h4>
        ${list([['Marazzi', 64, 0], ['Undefasa', 38, 0], ['Apavisa', 31, 0], ['Grespania', 27, 0], ['Novabell', 12, 0]])}
        <a class="more">Vezi toate brandurile (8) ${ico('down', 'sm')}</a>
      </div>

      <div class="fg"><h4>Format (cm) ${ico('minus')}</h4>
        <div class="fmt num"><span>30×60</span><span>60×60</span><span class="on">60×120</span><span>80×80</span><span>120×120</span><span>20×120</span><span>120×260</span><span>25×75</span><span>Hexagon</span></div>
      </div>

      <div class="fg"><h4>Aspect ${ico('minus')}</h4>
        <div class="looks">
          ${[['Marmură', 'marble', 1], ['Beton', 'concrete'], ['Lemn', 'wood'], ['Piatră', 'stone'], ['Uni', 'plain'], ['Decor', 'decor']].map(([t, k, on]) => `<div class="${on ? 'on' : ''}"><i style="background:${tex[k]}"></i>${t}</div>`).join('')}
        </div>
      </div>

      <div class="fg"><h4>Culoare ${ico('minus')}</h4>
        <div class="cols">${['#f4f2ed', '#e3d5bf', '#b9b5ad', '#6d6a66', '#1d1d1f', '#8a6a4b', '#b96f56', '#7fa392', '#6f8aa3'].map((c, i) => `<i class="${i === 0 ? 'on' : ''}" style="background:${c}"></i>`).join('')}</div>
      </div>

      <div class="fg"><h4>Preț (lei / m²) ${ico('minus')}</h4>
        <div class="range">
          <div class="track"><b></b><i style="left:14%"></i><i style="left:68%"></i></div>
          <div class="io num"><div class="input">120 <small>lei</small></div>–<div class="input">390 <small>lei</small></div></div>
        </div>
      </div>

      <div class="fg"><h4>Finisaj ${ico('plus')}</h4></div>
      <div class="fg"><h4>Utilizare ${ico('plus')}</h4></div>
      <div class="fg" style="padding-bottom:0"><h4 style="margin-bottom:0">Grosime ${ico('plus')}</h4></div>
    </aside>

    <div>
      <div class="tile bar">
        <span class="cnt">64 de produse</span>
        <span class="chip">În stoc ${ico('x')}</span>
        <span class="chip">60×120 cm ${ico('x')}</span>
        <span class="chip">Marmură ${ico('x')}</span>
        <a class="clear">Șterge tot</a>
        <span class="sp"></span>
        <div class="seg"><span class="on">${ico('grid')} Produse</span><span>${ico('rows')} Colecții</span></div>
        <div class="sel"><span><small>Sortează:</small> Recomandate</span>${ico('down', 'sm')}</div>
      </div>

      <div class="grid results">
        ${products.map((p) => (p ? card(p) : slot)).join('')}
      </div>

      <div class="tile pager">
        <div class="prog num">Afișezi 11 din 64 de produse <i></i></div>
        <a class="btn ghost sm">Încarcă încă 12 produse</a>
        <div class="pages num"><span class="on">1</span><span>2</span><span>3</span><span>…</span><span>6</span><span class="b">${ico('arrow', 'sm')}</span></div>
      </div>
    </div>
  </div>

  <div class="grid below">
    <div class="tile seo">
      <h2 class="serif">Cum alegi gresia și faianța potrivite</h2>
      <p>Gresia și faianța sunt accesoriile rafinate care reușesc să desăvârșească orice încăpere și să aducă locuinței un design personalizat. Pentru pardoseli alege gresie porțelanată rectificată, rezistentă la uzură; pentru pereți, faianța îți oferă libertate de culoare și decor.</p>
      <a class="link">Citește ghidul complet ${ico('arrow', 'sm')}</a>
    </div>
    <div class="tile sky help">
      <div class="eyebrow" style="color:#3d4a54">Showroom</div>
      <h2 class="serif">Vino să vezi plăcile <em>pe viu.</em></h2>
      <p>Culoarea și textura se aleg cel mai bine la lumină naturală. Te așteptăm în Timișoara, Arad și Cluj.</p>
      <div class="cta"><a class="btn">Programează o vizită</a><a class="link">Vezi showroomurile</a></div>
    </div>
  </div>
</main>
${foot()}
`;

module.exports = page('Pastel Ceramica – Gresie și Faianță', css, body);
