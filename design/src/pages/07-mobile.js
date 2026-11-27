const { ico, page } = require('../partials');

const css = `
body { padding: 64px var(--pad) 72px; }
.board-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 48px; }
.board-head h1 { font-size: 64px; line-height: 1; margin-top: 14px; }
.board-head p { max-width: 470px; color: var(--ink-2); font-size: 17px; }
.phones { display: flex; justify-content: space-between; }
.phone { width: 414px; }
.phone .frame { border: 12px solid var(--ink); border-radius: 56px; overflow: hidden; background: var(--ink); }
.scr { width: 390px; height: 844px; background: var(--grout); position: relative; overflow: hidden; border-radius: 44px; font-size: 14px; }
.phone .cap { margin-top: 22px; display: flex; gap: 14px; align-items: baseline; padding: 0 12px; }
.phone .cap b { font: 500 12px var(--mono); color: var(--ink-3); }
.phone .cap span { font-family: var(--serif); font-size: 22px; letter-spacing: -0.01em; }
.phone .cap small { margin-left: auto; font-size: 13px; color: var(--ink-2); }

.sb { height: 50px; padding: 18px 30px 0; display: flex; justify-content: space-between; font-weight: 600; font-size: 15px; background: var(--paper); }
.sb i { display: flex; gap: 6px; align-items: center; }
.sb i::before { content: ""; width: 17px; height: 11px; border-radius: 2px; background: var(--ink); clip-path: polygon(0 100%, 0 70%, 20% 70%, 20% 100%, 27% 100%, 27% 45%, 47% 45%, 47% 100%, 54% 100%, 54% 22%, 74% 22%, 74% 100%, 81% 100%, 81% 0, 100% 0, 100% 100%); }
.sb i::after { content: ""; width: 24px; height: 11px; border-radius: 3px; background: var(--ink); }
.sb.dark { background: var(--ink); color: #fff; } .sb.dark i::before, .sb.dark i::after { background: #fff; }
.m-util { background: var(--ink); color: #e9e2d6; font-size: 11.500px; height: 28px; line-height: 28px; text-align: center; white-space: nowrap; }
.m-head { height: 58px; background: var(--paper); display: flex; align-items: center; padding: 0 16px; gap: 14px; border-bottom: 1px solid var(--line-soft); }
.m-head .logo-type { font-size: 11.500px; }
.m-head .t { font-weight: 600; font-size: 16px; }
.m-head .sp { flex: 1; }
.m-head .ico { width: 23px; height: 23px; }
.m-head a { position: relative; }
.m-head .count { position: absolute; top: -6px; right: -8px; min-width: 17px; height: 17px; border-radius: 9px; background: var(--terracotta); color: #fff; font-size: 10.500px; font-weight: 700; display: grid; place-items: center; }
.m-pad { padding: 6px 6px 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; }
.tabbar { position: absolute; left: 0; right: 0; bottom: 0; height: 78px; background: var(--paper); border-top: 1px solid var(--line-soft); display: grid; grid-template-columns: repeat(5, 1fr); padding: 10px 6px 0; }
.tabbar a { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 10.500px; font-weight: 500; color: var(--ink-3); }
.tabbar a.on { color: var(--ink); font-weight: 600; }
.tabbar .ico { width: 23px; height: 23px; }
.tabbar .v { width: 46px; height: 46px; margin-top: -8px; border-radius: 50%; background: var(--lilac); color: var(--ink); display: grid; place-items: center; }
.home-bar { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--ink); z-index: 3; }

/* home */
.m-hero { padding: 24px 22px 22px; }
.m-hero h1 { font-size: 46px; line-height: 0.98; letter-spacing: -0.03em; margin-top: 12px; }
.m-hero p { margin-top: 12px; color: var(--ink-2); font-size: 14.500px; line-height: 1.45; }
.m-hero .btn { margin-top: 18px; height: 48px; font-size: 14.500px; }
.m-photo { height: 176px; }
.m-photo .tag { position: absolute; left: 10px; bottom: 10px; }
.m-cats { display: grid; grid-template-columns: repeat(4, 132px); gap: 6px; overflow: hidden; }
.m-cats .tile { height: 150px; display: flex; flex-direction: column; }
.m-cats .im { flex: 1; min-height: 0; }
.m-cats b { padding: 9px 12px 10px; font-family: var(--serif); font-weight: 400; font-size: 15.500px; letter-spacing: -0.01em; line-height: 1.1; }

/* listing */
.m-chips { display: flex; gap: 6px; padding: 12px 12px; background: var(--paper); white-space: nowrap; overflow: hidden; }
.m-chips .chip { height: 34px; padding: 0 14px; font-size: 13.500px; }
.m-tools { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.m-tools .tile { height: 48px; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; font-size: 14px; }
.m-tools .tile i { min-width: 20px; height: 20px; border-radius: 10px; background: var(--ink); color: var(--paper); font: 600 11px var(--sans); font-style: normal; display: grid; place-items: center; }
.m-tools .ico { width: 18px; height: 18px; }
.m-cnt { display: flex; justify-content: space-between; padding: 6px 10px 2px; font-size: 13px; color: var(--ink-2); }
.m-cnt b { color: var(--ink); font-weight: 600; }
.m-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.m-grid .card .body { padding: 12px 12px 14px; gap: 2px; }
.m-grid .card h3 { font-size: 16.500px; }
.m-grid .card .brand { font-size: 10px; }
.m-grid .card .meta { font-size: 12px; }
.m-grid .card .foot { padding-top: 8px; }
.m-grid .price { font-size: 11.500px; }
.m-grid .price b { font-size: 15.500px; }
.m-grid .card .fav { width: 32px; height: 32px; right: 8px; top: 8px; }
.m-grid .card .fav .ico { width: 15px; height: 15px; }
.m-grid .card .tags { left: 8px; top: 8px; }
.m-grid .tag { height: 22px; font-size: 10px; padding: 0 7px; }

/* product */
.m-gal { height: 290px; position: relative; }
.m-gal .tags { position: absolute; left: 12px; top: 12px; display: flex; gap: 6px; }
.m-gal .dots { position: absolute; left: 0; right: 0; bottom: 12px; display: flex; gap: 5px; justify-content: center; }
.m-gal .dots i { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.5); }
.m-gal .dots i.on { width: 18px; border-radius: 3px; background: #fff; }
.m-gal .v { position: absolute; right: 12px; bottom: 12px; height: 34px; padding: 0 12px 0 10px; border-radius: 999px; background: var(--lilac); display: inline-flex; gap: 6px; align-items: center; font-weight: 600; font-size: 12.500px; }
.m-gal .v .ico { width: 16px; height: 16px; }
.m-info { padding: 18px 18px 18px; }
.m-info h1 { font-size: 30px; line-height: 1.04; margin-top: 6px; }
.m-info .pr { display: flex; align-items: baseline; gap: 10px; margin-top: 12px; }
.m-info .pr b { font-size: 28px; font-weight: 600; letter-spacing: -0.02em; color: var(--terracotta); line-height: 1; }
.m-info .pr b small { font-size: 14px; font-weight: 500; letter-spacing: 0; }
.m-info .pr s { color: var(--ink-3); font-size: 14px; }
.m-info .note { font-size: 12.500px; color: var(--ink-2); margin-top: 6px; }
.m-info .row { display: flex; gap: 6px; margin-top: 14px; }
.m-info .pill { height: 38px; padding: 0 13px; border: 1px solid var(--line); border-radius: var(--r); display: inline-flex; align-items: center; font-size: 13px; font-weight: 500; background: var(--white); }
.m-info .pill.on { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.m-calc { padding: 16px 18px; }
.m-calc h4 { display: flex; gap: 8px; align-items: center; font-size: 14px; font-weight: 600; }
.m-calc h4 .ico { width: 18px; height: 18px; }
.m-calc .io { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 12px; }
.m-calc .input { height: 46px; justify-content: space-between; font-weight: 600; font-size: 16px; border-color: transparent; padding: 0 12px; }
.m-calc .input small { font-weight: 400; font-size: 11.500px; color: var(--ink-3); }
.m-calc .chk { display: flex; gap: 8px; align-items: center; font-size: 12.500px; margin-top: 10px; }
.m-stock { padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; }
.m-stock span:first-child { display: inline-flex; gap: 8px; align-items: center; font-weight: 500; }
.m-stock .ico { width: 17px; height: 17px; }
.buybar { position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: var(--paper); border-top: 1px solid var(--line-soft); padding: 12px 12px 0; display: grid; grid-template-columns: 112px 1fr; gap: 6px; align-items: start; }
.buybar .step { height: 54px; border: 1px solid var(--ink); border-radius: var(--r); display: flex; align-items: center; justify-content: space-between; padding: 0 10px; font-weight: 600; background: var(--white); font-size: 15px; }
.buybar .step small { display: block; font-size: 10px; font-weight: 500; color: var(--ink-3); text-align: center; line-height: 1; margin-top: 2px; }
.buybar .step .ico { width: 16px; height: 16px; }
.buybar .btn { height: 54px; padding: 0 16px; justify-content: space-between; font-size: 14.500px; }
`;

const tab = (on) => `
<nav class="tabbar">
  <a class="${on === 0 ? 'on' : ''}">${ico('store')}Acasă</a>
  <a class="${on === 1 ? 'on' : ''}">${ico('grid')}Produse</a>
  <a><span class="v">${ico('v360')}</span></a>
  <a>${ico('heart')}Favorite</a>
  <a>${ico('bag')}Coș</a>
</nav><span class="home-bar"></span>`;

const mcard = (p) => `
<article class="card">
  <div class="ph"><img src="img/${p.img}" alt="" style="${p.pos ? `object-position:${p.pos}` : ''}">
    ${p.tags ? `<div class="tags">${p.tags.map(([t, c]) => `<span class="tag ${c || ''}">${t}</span>`).join('')}</div>` : ''}
    <span class="fav">${ico('heart')}</span></div>
  <div class="body"><div class="brand">${p.brand}</div><h3>${p.name}</h3><div class="meta">${p.meta}</div>
    <div class="foot"><div class="price ${p.old ? 'sale' : ''}">${p.old ? `<s class="num">${p.old}</s>` : ''}<b>${p.price} lei</b> / m²</div></div></div>
</article>`;

const body = `
<div class="board-head">
  <div><div class="eyebrow">Versiunea de mobil · 390 px</div><h1 class="serif">Gândit întâi pentru <em>telefon</em></h1></div>
  <p>Aceleași plăci, reașezate pe o singură coloană. Navigarea principală stă jos, la îndemâna degetului mare, iar butonul de cumpărare rămâne mereu vizibil.</p>
</div>

<div class="phones">
  <!-- 1 · home -->
  <div class="phone"><div class="frame"><div class="scr">
    <div class="sb"><span>9:41</span><i></i></div>
    <div class="m-util">Livrare paletizată în toată țara · Mostre în showroom</div>
    <div class="m-head">${ico('menu')}<span class="logo"><span class="logo-mark"><i></i><i></i><i></i><i></i></span><span class="logo-type">PASTEL CERAMICA</span></span><span class="sp"></span>${ico('search')}<a>${ico('bag')}<span class="count">2</span></a></div>
    <div class="m-pad">
      <div class="tile m-hero">
        <div class="eyebrow" style="font-size:10.500px">Showroom &amp; magazin online</div>
        <h1 class="serif">Îndrăznește<br>să fii <em>diferit.</em></h1>
        <p>Gresie, faianță, obiecte sanitare, mobilier de baie și parchet Haro.</p>
        <a class="btn block">Descoperă colecțiile ${ico('arrow')}</a>
      </div>
      <div class="tile m-photo"><img src="img/home-01.jpg" alt="" style="object-position:50% 68%"><span class="tag">Colecția Fluid</span></div>
      <div class="m-cats">
        ${[['clay', 'gresie-04.jpg', 'Gresie și Faianță'], ['sky', 'sanitare-11.jpg', 'Obiecte Sanitare'], ['sage', 'mobilier-06.jpg', 'Mobilier Baie'], ['sand', 'parchet-06.jpg', 'Parchet']].map(([c, i, t]) => `<div class="tile ${c}"><div class="im"><img src="img/${i}" alt=""></div><b>${t}</b></div>`).join('')}
      </div>
    </div>
    ${tab(0)}
  </div></div><div class="cap"><b>01</b><span>Acasă</span><small>hero, categorii, navigare jos</small></div></div>

  <!-- 2 · listing -->
  <div class="phone"><div class="frame"><div class="scr">
    <div class="sb"><span>9:41</span><i></i></div>
    <div class="m-head">${ico('arrowL')}<span class="t">Gresie și Faianță</span><span class="sp"></span>${ico('search')}<a>${ico('bag')}<span class="count">2</span></a></div>
    <div class="m-chips"><span class="chip on">Toate</span><span class="chip">Gresie interior</span><span class="chip">Faianță baie</span><span class="chip">Exterior</span></div>
    <div class="m-pad">
      <div class="m-tools"><div class="tile">${ico('sliders')} Filtre <i>3</i></div><div class="tile">${ico('sort')} Recomandate</div></div>
      <div class="m-cnt"><span><b>64</b> de produse</span><span>În stoc · 60×120 · Marmură</span></div>
      <div class="m-grid">
        ${[
          { img: 'gresie-03.jpg', brand: 'Marazzi', name: 'Allmarble Saint Laurent', meta: '60×120 cm · Lux', price: '219,00', old: '259,00', tags: [['−15%', 'sale']] },
          { img: 'gresie-13.jpg', brand: 'Apavisa', name: 'Patagonia Natural', meta: '120×260 cm · Mat', price: '389,00', tags: [['Nou']] },
          { img: 'gresie-16.jpg', brand: 'Grespania', name: 'Marmorea Calacata', meta: '60×120 cm · Lucios', price: '239,00' },
          { img: 'gresie-12.jpg', brand: 'Grespania', name: 'Sajonia Blanco', meta: '30×90 cm · Lucios', price: '158,00', tags: [['360°', 'v360']] },
        ].map(mcard).join('')}
      </div>
    </div>
    ${tab(1)}
  </div></div><div class="cap"><b>02</b><span>Categorie</span><small>filtre într-un panou, grilă pe 2 coloane</small></div></div>

  <!-- 3 · product -->
  <div class="phone"><div class="frame"><div class="scr">
    <div class="sb"><span>9:41</span><i></i></div>
    <div class="m-head">${ico('arrowL')}<span class="sp"></span>${ico('heart')}${ico('search')}<a>${ico('bag')}<span class="count">2</span></a></div>
    <div class="m-gal"><img src="img/gresie-03.jpg" alt="">
      <div class="tags"><span class="tag sale">−15%</span><span class="tag">În stoc</span></div>
      <div class="dots"><i class="on"></i><i></i><i></i><i></i><i></i></div>
      <span class="v">${ico('v360')} 360°</span>
    </div>
    <div class="m-pad" style="padding-top:0;gap:6px">
      <div class="tile m-info" style="border-radius:0 0 3px 3px;margin:0 -6px">
        <div class="eyebrow" style="font-size:10.500px">Marazzi · Colecția Allmarble</div>
        <h1 class="serif">Allmarble <em>Saint Laurent</em></h1>
        <div class="pr"><b class="num">219,00 <small>lei / m²</small></b><s class="num">259,00 lei</s></div>
        <div class="note">315,36 lei / cutie · 1 cutie = 1,44 m² · TVA inclus</div>
        <div class="row"><span class="pill">60×60</span><span class="pill on">60×120</span><span class="pill">120×120</span><span class="pill on">Lux</span><span class="pill">Mat</span></div>
      </div>
      <div class="tile clay-soft m-calc">
        <h4>${ico('calc')} Calculator de necesar</h4>
        <div class="io"><div class="input num">24 <small>m²</small></div><div class="input num">19 <small>cutii · 27,36 m²</small></div></div>
        <div class="chk"><span class="cb on">${ico('check')}</span> Include 10% rezervă pentru tăieturi</div>
      </div>
      <div class="tile m-stock"><span>${ico('pin')} Showroom Timișoara</span><span class="stock">În stoc · 42 de cutii</span></div>
    </div>
    <div class="buybar">
      <div class="step">${ico('minus')}<span class="num">19<small>cutii</small></span>${ico('plus')}</div>
      <a class="btn"><span>Adaugă în coș</span><span class="num">5.991,84 lei</span></a>
    </div><span class="home-bar"></span>
  </div></div><div class="cap"><b>03</b><span>Produs</span><small>calculator și buton de cumpărare fix</small></div></div>
</div>
`;

module.exports = page('Pastel Ceramica – Mobil', css, body);
