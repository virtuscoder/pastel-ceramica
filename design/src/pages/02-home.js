const { ico, head, foot, card, page } = require('../partials');

const css = `
/* hero mosaic */
.hero { padding-top: var(--gap); }
.hero .mosaic { grid-template-rows: 440px 224px; }
.hero-copy { grid-column: 1 / span 6; grid-row: 1 / span 2; padding: 56px 56px 44px; display: flex; flex-direction: column; }
.hero-copy h1 { font-size: 100px; line-height: 0.96; margin-top: 28px; letter-spacing: -0.03em; }
.hero-copy p { font-size: 18px; line-height: 1.55; color: var(--ink-2); max-width: 470px; margin-top: 28px; }
.hero-copy .cta { display: flex; gap: 10px; margin-top: 36px; }
.hero-copy .brands { margin-top: auto; padding-top: 24px; border-top: 1px solid var(--line-soft); display: flex; gap: 22px; align-items: baseline; font-size: 13px; color: var(--ink-3); }
.hero-copy .brands b { font-family: var(--serif); font-weight: 400; font-size: 17px; color: var(--ink-2); letter-spacing: 0; }
.hero-photo { grid-column: 7 / span 6; grid-row: 1; }
.hero-photo .cap { position: absolute; left: 16px; bottom: 16px; display: flex; gap: 6px; }
.hero-photo .dots { position: absolute; right: 16px; bottom: 16px; display: flex; gap: 6px; }
.hero-photo .dots .round { width: 40px; height: 40px; }
.hero-a { grid-column: 7 / span 3; grid-row: 2; padding: 26px 28px; display: flex; flex-direction: column; }
.hero-b { grid-column: 10 / span 3; grid-row: 2; padding: 26px 28px; display: flex; flex-direction: column; }
.hero-a .big { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 144; font-weight: 300; font-size: 76px; line-height: 0.9; letter-spacing: -0.04em; margin-top: 12px; display: flex; align-items: baseline; gap: 10px; }
.hero-a .big small { font-size: 22px; letter-spacing: -0.01em; font-style: italic; }
.hero-a p, .hero-b p { font-size: 14.500px; line-height: 1.45; margin-top: 8px; color: var(--ink-2); }
.hero-b h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 26px; line-height: 1.12; letter-spacing: -0.01em; margin-top: 10px; }
.hero-a .link, .hero-b .link { margin-top: auto; align-self: flex-start; font-size: 14px; }

/* categories */
.cats { margin-top: var(--gap); grid-template-columns: repeat(4, 1fr); }
.cat { display: flex; flex-direction: column; }
.cat .ph { height: 300px; }
.cat .lbl { padding: 22px 24px 24px; display: flex; align-items: flex-end; justify-content: space-between; }
.cat h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 28px; line-height: 1.1; letter-spacing: -0.015em; }
.cat span.n { display: block; font-size: 13.500px; color: var(--ink-2); margin-top: 6px; }

/* usp strip */
.usp { margin-top: var(--gap); grid-template-columns: repeat(4, 1fr); }
.usp .tile { padding: 22px 24px; display: flex; gap: 16px; align-items: center; }
.usp b { display: block; font-size: 15px; font-weight: 600; }
.usp span { font-size: 13.500px; color: var(--ink-2); }

/* products row */
.tabs { display: flex; gap: 8px; }
.prods { grid-template-columns: repeat(4, 1fr); }

/* 360 + rooms */
.viz { grid-template-columns: repeat(12, 1fr); }
.viz-main { grid-column: span 8; height: 480px; padding: 56px; display: flex; flex-direction: column; justify-content: center; }
.viz-main h2 { font-size: 52px; line-height: 1.04; max-width: 520px; margin-top: 14px; }
.viz-main p { max-width: 440px; margin-top: 18px; color: #4b4763; font-size: 17px; }
.viz-main .cta { margin-top: 30px; display: flex; gap: 22px; align-items: center; }
.viz-main .hand { position: absolute; right: 36px; bottom: -40px; width: 330px; height: auto; }
.viz-main .hand img { height: auto; }
.viz-main .ring { position: absolute; right: -40px; top: 50%; width: 520px; height: 520px; margin-top: -260px; border-radius: 50%; border: 1px solid rgba(31,28,25,.16); }
.viz-main .ring.r2 { width: 380px; height: 380px; margin-top: -190px; right: 30px; }
.viz-side { grid-column: span 4; height: 480px; }
.viz-side .cap { position: absolute; left: 16px; right: 16px; bottom: 16px; background: var(--paper); border-radius: var(--r); padding: 18px 20px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.viz-side .cap b { font-family: var(--serif); font-weight: 400; font-size: 21px; letter-spacing: -0.01em; display: block; line-height: 1.15; }
.viz-side .cap div span { font-size: 13px; color: var(--ink-2); }

.rooms { grid-template-columns: repeat(12, 1fr); grid-template-rows: 300px 300px; }
.room { position: relative; }
.room .lab { position: absolute; left: 16px; bottom: 16px; background: var(--paper); height: 44px; padding: 0 8px 0 18px; border-radius: 999px; display: inline-flex; align-items: center; gap: 12px; font-weight: 600; font-size: 15px; }
.room .lab i { width: 30px; height: 30px; border-radius: 50%; background: var(--ink); color: var(--paper); display: grid; place-items: center; }
.room .lab .ico { width: 14px; height: 14px; }
.room .lab small { font-weight: 400; color: var(--ink-2); font-size: 13.500px; }

/* wellness feature */
.well { grid-template-columns: repeat(12, 1fr); }
.well-photo { grid-column: span 7; height: 520px; }
.well-copy { grid-column: span 5; padding: 52px; display: flex; flex-direction: column; }
.well-copy h2 { font-size: 48px; line-height: 1.05; margin-top: 14px; }
.well-copy p { color: #c9c1b4; margin-top: 18px; max-width: 420px; }
.specs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; margin-top: 32px; border-top: 1px solid #3f3a34; }
.specs div { padding: 18px 0 0; }
.specs b { display: block; font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 300; font-size: 38px; line-height: 1; letter-spacing: -0.02em; }
.specs span { font-size: 12.500px; color: #a59d90; letter-spacing: .04em; }
.well-copy .cta { margin-top: auto; display: flex; gap: 22px; align-items: center; }

/* portfolio */
.port { grid-template-columns: repeat(3, 1fr); }
.proj .ph { height: 440px; }
.proj .body { padding: 22px 24px 24px; }
.proj h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 24px; letter-spacing: -0.01em; line-height: 1.15; }
.proj p { font-size: 14.500px; color: var(--ink-2); margin-top: 8px; }
.proj .who { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line-soft); display: flex; justify-content: space-between; font-size: 13px; color: var(--ink-2); }
.proj .who b { color: var(--ink); font-weight: 600; }

/* brands */
.brandbar { margin-top: var(--gap); padding: 30px 40px; display: flex; align-items: center; justify-content: space-between; }
.brandbar .eyebrow { max-width: 120px; line-height: 1.5; }
.brandbar b { font-family: var(--serif); font-variation-settings: "SOFT" 0, "opsz" 72; font-weight: 400; font-size: 25px; letter-spacing: 0.01em; color: var(--ink-2); }

/* showrooms */
.shows { grid-template-columns: repeat(3, 1fr); }
.show { padding: 36px; display: flex; flex-direction: column; min-height: 340px; }
.show h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 144; font-weight: 300; font-size: 48px; line-height: 1; letter-spacing: -0.02em; margin-top: 12px; }
.show ul { margin-top: 26px; display: flex; flex-direction: column; gap: 10px; font-size: 15px; }
.show li { display: flex; gap: 12px; align-items: flex-start; }
.show li .ico { width: 18px; height: 18px; margin-top: 2px; }
.show .cta { margin-top: auto; padding-top: 28px; display: flex; gap: 20px; align-items: center; }

/* journal */
.journal { grid-template-columns: 1.35fr 1fr 1fr; }
.post .ph { height: 320px; }
.post .body { padding: 24px 26px 28px; }
.post h3 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 26px; line-height: 1.15; letter-spacing: -0.01em; margin-top: 12px; }
.post p { font-size: 14.500px; color: var(--ink-2); margin-top: 10px; }
.post .link { margin-top: 20px; font-size: 14px; }
`;

const products = [
  { img: 'gresie-03.jpg', brand: 'Marazzi', name: 'Allmarble Saint Laurent', meta: 'Gresie porțelanată · 60×120 cm · Lux', price: '219,00', old: '259,00', tags: [['−15%', 'sale'], ['360°', 'v360']], sw: ['#1d1d1f', '#e9e6df', '#b9a78f'] },
  { img: 'gresie-13.jpg', brand: 'Apavisa', name: 'Patagonia Natural', meta: 'Gresie porțelanată · 120×260 cm · Mat', price: '389,00', tags: [['Nou']], sw: ['#d9cdbd', '#7a5a3f'] },
  { img: 'parchet-09.jpg', brand: 'Haro', name: 'Stejar Emilia Light Grey', meta: 'Parchet stratificat · 2200×180 mm', price: '274,00', tags: [['Nou']], sw: ['#d7c6aa', '#a98c63', '#5d4630'] },
  { img: 'gresie-19.jpg', brand: 'Apavisa', name: 'Zinc Green Hexagon', meta: 'Gresie porțelanată · 25×29 cm · Relief', price: '246,00', tags: [['360°', 'v360']], sw: ['#7fb3a3', '#3c3c3c', '#b9b3a6'] },
];

const body = `
${head('', 2)}

<section class="hero wrap">
  <div class="grid g12 mosaic">
    <div class="tile hero-copy">
      <div class="eyebrow">Showroom &amp; magazin online</div>
      <h1 class="serif">Îndrăznește<br>să fii <em>diferit.</em></h1>
      <p>Gresie și faianță din Italia și Spania, obiecte sanitare, mobilier de baie și parchet Haro. Comandă online sau vino să le vezi și să le atingi în showroomurile noastre.</p>
      <div class="cta">
        <a class="btn">Descoperă colecțiile ${ico('arrow')}</a>
        <a class="btn ghost">${ico('v360')} Vizualizator 360°</a>
      </div>
      <div class="brands"><span>Branduri partenere</span><b>Marazzi</b><b>Apavisa</b><b>Grespania</b><b>Haro</b><b>Kerasan</b></div>
    </div>
    <div class="tile hero-photo">
      <img src="img/home-01.jpg" alt="" style="object-position: 50% 62%">
      <div class="cap"><span class="tag">Colecția Fluid</span><span class="tag dark">Plăci format mare</span></div>
      <div class="dots"><span class="round paper">${ico('arrowL')}</span><span class="round paper">${ico('arrow')}</span></div>
    </div>
    <div class="tile clay hero-a">
      <div class="eyebrow">Promoții de sezon</div>
      <div class="big"><small>până la</small>−20%</div>
      <p>la colecții selectate de gresie și parchet.</p>
      <a class="link">Vezi ofertele ${ico('arrow', 'sm')}</a>
    </div>
    <div class="tile sage hero-b">
      <div class="eyebrow">Showroom</div>
      <h3>Vezi, atinge, compară. Te așteptăm cu mostre și idei.</h3>
      <a class="link">Programează o vizită ${ico('arrow', 'sm')}</a>
    </div>
  </div>

  <div class="grid cats">
    ${[
      ['clay', 'gresie-04.jpg', 'Gresie și Faianță', '25 de colecții · 8 branduri', '50% 55%'],
      ['sky', 'sanitare-11.jpg', 'Obiecte Sanitare', 'Lavoare, vase WC, căzi, baterii', '50% 60%'],
      ['sage', 'mobilier-06.jpg', 'Mobilier Baie', 'Visobath · Taberner', '50% 40%'],
      ['sand', 'parchet-06.jpg', 'Parchet', 'Haro · made in Germany', '50% 70%'],
    ].map(([c, img, t, n, pos]) => `
    <a class="tile ${c} cat">
      <div class="ph"><img src="img/${img}" alt="" style="object-position:${pos}"></div>
      <div class="lbl"><div><h3>${t}</h3><span class="n">${n}</span></div><span class="round">${ico('arrowUR')}</span></div>
    </a>`).join('')}
  </div>

  <div class="grid usp">
    ${[
      ['truck', 'Livrare în toată țara', 'Transport paletizat, asigurat'],
      ['store', '3 showroomuri', 'Timișoara, Arad și Cluj'],
      ['ruler', 'Consultanță gratuită', 'Calcul de necesar și sfaturi de amenajare'],
      ['shield', 'Plată securizată', 'Card online, transfer bancar sau în showroom'],
    ].map(([i, b, s]) => `<div class="tile">${ico(i, 'lg')}<div><b>${b}</b><span>${s}</span></div></div>`).join('')}
  </div>
</section>

<section class="sec wrap">
  <div class="sec-head">
    <div><div class="eyebrow">Noutăți în magazin</div><h2 class="serif">Colecții <em>noi</em></h2></div>
    <div class="tabs"><span class="chip on">Toate</span><span class="chip">Gresie</span><span class="chip">Faianță</span><span class="chip">Parchet</span><span class="chip">Sanitare</span><span class="chip">Mobilier</span></div>
  </div>
  <div class="grid prods">${products.map(card).join('')}</div>
</section>

<section class="sec wrap">
  <div class="grid viz">
    <div class="tile lilac viz-main">
      <span class="ring"></span><span class="ring r2"></span>
      <div class="eyebrow" style="color:#4b4763">Vizualizator 360°</div>
      <h2 class="serif">Curios cum arată <em>încăperea ta</em> cu produsele noastre?</h2>
      <p>Alege camera, schimbă gresia, faianța sau parchetul și vezi rezultatul pe loc. Acum poți fi propriul tău designer.</p>
      <div class="cta"><a class="btn">${ico('v360')} Deschide vizualizatorul</a><a class="link">Cum funcționează</a></div>
      <div class="hand"><img src="img/home-02.png" alt=""></div>
    </div>
    <div class="tile viz-side">
      <img src="img/gresie-12.jpg" alt="" style="object-position: 30% 50%">
      <div class="cap"><div><span>Văzut în vizualizator</span><b>Sajonia · Grespania</b></div><span class="round fill">${ico('arrowUR')}</span></div>
    </div>
  </div>
</section>

<section class="sec wrap">
  <div class="sec-head">
    <div><div class="eyebrow">Inspirație pe încăperi</div><h2 class="serif">Cumpără după <em>spațiu</em></h2></div>
    <p>Nu știi de unde să începi? Pornește de la încăperea pe care o amenajezi și descoperă combinațiile recomandate de consultanții noștri.</p>
  </div>
  <div class="grid rooms">
    <a class="tile room" style="grid-column: span 6; grid-row: span 2"><img src="img/gresie-16.jpg" alt=""><span class="lab">Baie <small>142 de produse</small><i>${ico('arrow')}</i></span></a>
    <a class="tile room" style="grid-column: span 3"><img src="img/gresie-05.jpg" alt=""><span class="lab">Bucătărie<i>${ico('arrow')}</i></span></a>
    <a class="tile room" style="grid-column: span 3"><img src="img/gresie-18.jpg" alt=""><span class="lab">Dormitor<i>${ico('arrow')}</i></span></a>
    <a class="tile room" style="grid-column: span 3"><img src="img/gresie-23.jpg" alt=""><span class="lab">Living<i>${ico('arrow')}</i></span></a>
    <a class="tile room" style="grid-column: span 3"><img src="img/gresie-09.jpg" alt=""><span class="lab">Terasă și piscină<i>${ico('arrow')}</i></span></a>
  </div>
</section>

<section class="sec wrap">
  <div class="grid well">
    <div class="tile well-photo"><img src="img/home-03.jpg" alt="" style="object-position: 50% 60%"></div>
    <div class="tile dark well-copy">
      <div class="eyebrow" style="color:#a59d90">Wellness · Jacuzzi Fusion</div>
      <h2 class="serif">Wellness<br><em>la tine acasă.</em></h2>
      <p>O fuziune a tot ceea ce ai nevoie: spațialitate, funcționalitate, frumusețe și relaxare. Hidromasaj, ozonoterapie, aromaterapie și lumini LED.</p>
      <div class="specs">
        <div><b>4</b><span>locuri</span></div>
        <div><b>28</b><span>hidrojeturi</span></div>
        <div><b>8</b><span>aerojeturi</span></div>
        <div><b>795</b><span>litri</span></div>
      </div>
      <div class="cta"><a class="btn light">Vezi produsul ${ico('arrow')}</a><a class="link" style="color:#fff">${ico('download', 'sm')} Fișa tehnică (PDF)</a></div>
    </div>
  </div>
</section>

<section class="sec wrap">
  <div class="sec-head">
    <div><div class="eyebrow">Portofoliu</div><h2 class="serif">Lucrări <em>recente</em></h2></div>
    <a class="link">Vezi portofoliul complet ${ico('arrow', 'sm')}</a>
  </div>
  <div class="grid port">
    ${[
      ['home-10.jpg', 'Baie cu marmură și lemn natural', 'Cromatică atent aleasă, plăci ceramice cu aspect de marmură și obiecte sanitare care transmit confort.', 'Diana Chilom', 'Timișoara', '50% 60%'],
      ['home-11.jpg', 'Baie la mansardă în nuanțe de ciment', 'Un proiect inspirat de nuanțe neutre, din culorile cimentului natural, cu un aspect modern.', 'Adina Rus', 'Arad', '50% 70%'],
      ['home-12.jpg', 'Eleganță în culorile pământului', 'Plăci ceramice și mobilier în tonuri calde, pentru o baie luminoasă și primitoare.', 'Dan Popa', 'Dumbrăvița', '50% 60%'],
    ].map(([img, t, d, who, loc, pos]) => `
    <article class="tile proj">
      <div class="ph"><img src="img/${img}" alt="" style="object-position:${pos}"></div>
      <div class="body"><h3>${t}</h3><p>${d}</p>
        <div class="who"><span>Designer: <b>${who}</b></span><span>${loc}</span></div></div>
    </article>`).join('')}
  </div>
  <div class="tile brandbar">
    <span class="eyebrow">Branduri în showroom</span>
    <b>Marazzi</b><b>Apavisa</b><b>Grespania</b><b>Undefasa</b><b>Novabell</b><b>Kerasan</b><b>Artceram</b><b>Visobath</b><b>Haro</b>
  </div>
</section>

<section class="sec wrap">
  <div class="sec-head">
    <div><div class="eyebrow">Showroomuri</div><h2 class="serif">Hai să povestim despre<br><em>casa ta.</em></h2></div>
    <p>Consultanții noștri te ajută cu mostre, calcul de necesar și idei de amenajare. Luni – Vineri 09 – 18, Sâmbătă 10 – 14.</p>
  </div>
  <div class="grid shows">
    ${[
      ['clay-soft', 'Timișoara', 'Str. Petőfi Sándor nr. 1K, Dumbrăvița, jud. Timiș', '0726 255 902'],
      ['sky-soft', 'Arad', 'Str. Mărășești nr. 52A, Arad, jud. Arad', '0738 842 828'],
      ['sage-soft', 'Cluj', 'Calea Turzii nr. 178K, Cluj-Napoca, jud. Cluj', '0735 838 015'],
    ].map(([c, city, addr, tel]) => `
    <div class="tile ${c} show">
      <div class="eyebrow">Showroom</div>
      <h3>${city}</h3>
      <ul><li>${ico('pin')} ${addr}</li><li>${ico('phone')} ${tel}</li><li>${ico('mail')} contact@pastelceramica.ro</li></ul>
      <div class="cta"><a class="btn sm">Programează o vizită</a><a class="link" style="font-size:14px">Vezi pe hartă</a></div>
    </div>`).join('')}
  </div>
</section>

<section class="sec wrap">
  <div class="sec-head">
    <div><div class="eyebrow">Blog · Inspirație</div><h2 class="serif">Idei pentru <em>acasă</em></h2></div>
    <a class="link">Toate articolele ${ico('arrow', 'sm')}</a>
  </div>
  <div class="grid journal">
    ${[
      ['gresie-25.jpg', 'Tendințe', 'Top 10 tendințe de design interior: cum să-ți amenajezi locuința în pas cu trendurile', 'De la materiale naturale și piese durabile, la celebrarea individualității: decoruri armonioase, elegante și pline de căldură.', '7 min'],
      ['home-09.jpg', 'Colecții', 'Paper 41: ceramică ultra-subțire pentru decoruri cu personalitate', 'Forme, culori și emoții care prind viață pe o ceramică extrem de subțire.', '4 min'],
      ['gresie-15.jpg', 'Ghid', 'Cum alegi gresia potrivită pentru baie', 'Format, finisaj, antiderapare: ce contează cu adevărat înainte să comanzi.', '6 min'],
    ].map(([img, cat, t, d, min]) => `
    <article class="tile post">
      <div class="ph"><img src="img/${img}" alt=""></div>
      <div class="body"><div class="eyebrow">${cat} · ${min} de citit</div><h3>${t}</h3><p>${d}</p><a class="link">Citește articolul ${ico('arrow', 'sm')}</a></div>
    </article>`).join('')}
  </div>
</section>

${foot()}
`;

module.exports = page('Pastel Ceramica – Acasă', css, body);
