// Shared building blocks for the Pastel Ceramica mockups.
// Everything here is static markup – these are design comps, not production code.

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  heart: '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  arrowL: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
  arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  truck: '<path d="M2 6h11v10H2zM13 9h4.5L21 12.5V16h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  pin: '<path d="M12 21s-6.5-5.9-6.5-11a6.5 6.5 0 0 1 13 0c0 5.1-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  phone: '<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  v360: '<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M12 3c2.5 2.5 2.5 15.5 0 18M12 3c-2.5 2.5-2.5 15.5 0 18"/>',
  ruler: '<path d="M3 16 16 3l5 5L8 21l-5-5Z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/>',
  box: '<path d="m3 8 9-4.5L21 8v8l-9 4.5L3 16V8Z"/><path d="m3 8 9 4.5L21 8M12 12.5v8"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15 10.5"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3 10h18M7 15h4"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  rows: '<rect x="4" y="4" width="16" height="7"/><rect x="4" y="13" width="16" height="7"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/>',
  fb: '<path d="M14 8.5V7c0-.8.4-1.5 1.5-1.5H17V3h-2.5C12 3 10.5 4.8 10.5 7v1.5H8V11h2.5v10H14V11h2.5l.5-2.5H14Z"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6"/>',
  store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M10 20v-5h4v5"/>',
  sample: '<rect x="4" y="4" width="11" height="11"/><path d="M9 15v5h11V9h-5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sort: '<path d="M7 5v14M3.5 15.5 7 19l3.5-3.5M17 19V5M13.5 8.5 17 5l3.5 3.5"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  star: '<path d="m12 4 2.4 5 5.6.700-4.1 3.8 1.1 5.5L12 16.3 7 19l1.1-5.5L4 9.7 9.6 9 12 4Z"/>',
};

const ico = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const logo = () => `
  <a class="logo" href="#">
    <span class="logo-mark"><i></i><i></i><i></i><i></i></span>
    <span class="logo-type">PASTEL CERAMICA<span>Timișoara · Arad · Cluj</span></span>
  </a>`;

const head = (active = '', cart = 0) => `
<div class="util"><div class="wrap">
  <ul>
    <li>${ico('truck')} Livrare paletizată în toată țara</li>
    <li>${ico('sample')} Mostre disponibile în showroom</li>
  </ul>
  <ul>
    <li>${ico('pin')} Showroomuri: <b>Timișoara · Arad · Cluj</b></li>
    <li>${ico('clock')} L–V 09–18 · S 10–14</li>
    <li>${ico('phone')} <b>0726 255 902</b></li>
  </ul>
</div></div>
<header class="head"><div class="wrap">
  <div class="head-top">
    ${logo()}
    <div class="search">${ico('search')} Caută produse, colecții sau branduri…<kbd>Caută</kbd></div>
    <div class="acts">
      <a href="#" class="v360">${ico('v360')} Vizualizator 360°</a>
      <a href="#">${ico('user')} Cont</a>
      <a href="#">${ico('heart')}</a>
      <a href="#">${ico('bag')}${cart ? `<span class="count">${cart}</span>` : ''} Coș</a>
    </div>
  </div>
  <div class="head-nav">
    <nav class="nav">
      ${[['gresie', 'Gresie și Faianță', 1], ['sanitare', 'Obiecte Sanitare', 1], ['mobilier', 'Mobilier Baie', 1], ['parchet', 'Parchet', 1], ['brand', 'Branduri', 0], ['promo', 'Promoții', 0]]
        .map(([k, t, d]) => `<a href="#" class="${k === active ? 'on' : ''} ${k === 'promo' ? 'promo' : ''}">${t}${d ? ico('down') : ''}</a>`).join('')}
    </nav>
    <nav class="nav sec2"><a href="#">Inspirație</a><a href="#">Portofoliu</a><a href="#">Showroomuri</a><a href="#">Contact</a></nav>
  </div>
</div></header>`;

const foot = () => `
<section class="news wrap">
  <div class="tile sand">
    <div>
      <div class="eyebrow">Newsletter</div>
      <h2 class="serif" style="margin-top:12px">Fii primul care află despre<br>colecțiile noi și <em>ofertele</em> noastre.</h2>
    </div>
    <div>
      <form>
        <div class="input ph-txt">Adresa ta de e-mail</div>
        <a class="btn">Abonează-mă ${ico('arrow')}</a>
      </form>
      <p style="font-size:12.5px;color:var(--ink-2);margin-top:12px">Prin abonare ești de acord cu <u>Politica de confidențialitate</u>. Te poți dezabona oricând.</p>
    </div>
  </div>
</section>
<footer class="foot-main"><div class="wrap">
  <div class="foot-cols">
    <div>
      ${logo()}
      <p class="foot-about">Gresie, faianță, obiecte sanitare, mobilier de baie și parchet de la branduri europene. Showroomuri în Timișoara, Arad și Cluj.</p>
      <div class="foot-social"><a>${ico('fb')}</a><a>${ico('ig')}</a></div>
    </div>
    <div><h4>Produse</h4><ul><li>Gresie și Faianță</li><li>Obiecte Sanitare</li><li>Mobilier Baie</li><li>Parchet Haro</li><li>Promoții</li><li>Vizualizator 360°</li></ul></div>
    <div><h4>Informații</h4><ul><li>Livrare și ridicare</li><li>Modalități de plată</li><li>Retur și garanție</li><li>Întrebări frecvente</li><li>Portofoliu</li><li>Blog · Inspirație</li></ul></div>
    <div><h4>Legal</h4><ul><li>Termeni și condiții</li><li>Politica de confidențialitate</li><li>Politica de cookies</li><li>Setări cookies</li><li>ANPC</li><li>SOL · Litigii online</li></ul></div>
    <div><h4>Contact</h4><ul>
      <li style="color:#fff;font-size:20px;font-weight:600">0726 255 902</li>
      <li>contact@pastelceramica.ro</li>
      <li style="margin-top:16px;color:#b9b1a4">Luni – Vineri: 09 – 18<br>Sâmbătă: 10 – 14</li>
      <li style="margin-top:16px"><span class="link" style="font-size:14px;color:#fff">Vezi showroomurile ${ico('arrow', 'sm')}</span></li>
    </ul></div>
  </div>
  <div class="foot-legal">
    <span>© 2026 Pastel Ceramica. Toate drepturile rezervate.</span>
    <div class="badges">
      <span class="badge">${ico('card', 'sm')} Plată securizată · Netopia</span>
      <span class="badge">${ico('truck', 'sm')} FAN Courier · Sameday</span>
      <span class="badge lt">ANPC · SAL</span>
      <span class="badge lt">SOL · Soluționarea online a litigiilor</span>
    </div>
  </div>
</div></footer>`;

// product card
// p = { img, brand, name, meta, price, old, unit, tags: [['Nou'], ['−15%','sale'], ['360°','v360']], sw: ['#..'], stock, pos }
const card = (p) => `
<article class="card">
  <div class="ph">
    <img src="img/${p.img}" alt="" style="${p.pos ? `object-position:${p.pos}` : ''}">
    ${p.tags ? `<div class="tags">${p.tags.map(([t, c]) => `<span class="tag ${c || ''}">${t}</span>`).join('')}</div>` : ''}
    <span class="fav">${ico('heart')}</span>
  </div>
  <div class="body">
    <div class="brand">${p.brand}</div>
    <h3>${p.name}</h3>
    <div class="meta">${p.meta}</div>
    ${p.stock ? `<div class="stock ${p.stock[1] || ''}">${p.stock[0]}</div>` : ''}
    <div class="foot">
      <div class="price ${p.old ? 'sale' : ''}">${p.from === false ? '' : 'de la '}${p.old ? `<s class="num">${p.old}</s>` : ''}<b>${p.price} lei</b>${p.unit === '' ? '' : ' / ' + (p.unit || 'm²')}</div>
      ${p.sw ? `<div class="sw">${p.sw.map((c) => `<i style="background:${c}"></i>`).join('')}</div>` : ''}
    </div>
  </div>
</article>`;

const page = (title, css, body) => `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<title>${title}</title>
<link rel="stylesheet" href="css/base.css">
<style>${css}</style>
</head>
<body>
${body}
</body>
</html>
`;

module.exports = { ico, logo, head, foot, card, page };
