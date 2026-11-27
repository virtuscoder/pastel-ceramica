const { ico, logo, page } = require('../partials');

const css = `
.co-head { background: var(--paper); border-bottom: 1px solid var(--line-soft); }
.co-head .wrap { height: 84px; display: flex; align-items: center; justify-content: space-between; }
.steps { display: flex; align-items: center; gap: 14px; font-size: 14.500px; font-weight: 500; color: var(--ink-3); }
.steps span { display: inline-flex; align-items: center; gap: 10px; }
.steps i { width: 26px; height: 26px; border-radius: 50%; border: 1px solid var(--line); display: grid; place-items: center; font: 600 12px var(--sans); font-style: normal; }
.steps .done { color: var(--ink); } .steps .done i { background: var(--sage); border-color: var(--sage); }
.steps .on { color: var(--ink); font-weight: 600; } .steps .on i { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.steps hr { width: 44px; border: 0; border-top: 1px solid var(--line); }
.steps .ico { width: 13px; height: 13px; stroke-width: 2.500; }
.safe { display: flex; gap: 24px; align-items: center; font-size: 13.500px; color: var(--ink-2); }
.safe span { display: inline-flex; gap: 8px; align-items: center; }
.safe b { color: var(--ink); font-weight: 600; }

.co { display: grid; grid-template-columns: minmax(0, 1fr) 500px; gap: var(--gap); align-items: start; padding-top: var(--gap); padding-bottom: 72px; }
.co h1 { font-size: 52px; line-height: 1; white-space: nowrap; }
.co-title { padding: 36px 44px; display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: var(--gap); }
.co-title p { font-size: 14.500px; color: var(--ink-2); max-width: 250px; text-align: right; }
.co-title p u { color: var(--ink); font-weight: 600; text-underline-offset: 3px; }
.blk { padding: 36px 44px 40px; margin-bottom: var(--gap); }
.blk > h2 { display: flex; align-items: center; gap: 14px; font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 28px; letter-spacing: -0.015em; }
.blk > h2 i { width: 30px; height: 30px; border-radius: 50%; background: var(--ink); color: var(--paper); display: grid; place-items: center; font: 600 13px var(--sans); font-style: normal; letter-spacing: 0; }
.blk > h2 small { margin-left: auto; font: 500 13.500px var(--sans); letter-spacing: 0; color: var(--ink-2); text-decoration: underline; text-underline-offset: 3px; }
.fgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 12px; margin-top: 24px; }
.fgrid .full { grid-column: span 2; }
.field label small { font-weight: 400; color: var(--ink-3); }
.input .ico { margin-left: auto; color: var(--ink-3); width: 16px; height: 16px; }
.input.ok { border-color: var(--forest); }
.input.ok .ico { color: var(--forest); stroke-width: 2.500; }

.opts { display: grid; gap: 8px; margin-top: 24px; }
.optc { border: 1px solid var(--line); border-radius: var(--r); padding: 18px 20px; display: flex; align-items: center; gap: 16px; background: var(--white); }
.optc.on { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.optc b { display: block; font-size: 15.500px; font-weight: 600; }
.optc span.t { font-size: 13.500px; color: var(--ink-2); }
.optc .p { margin-left: auto; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.optc .p.free { color: var(--forest); }
.optc .logos { margin-left: auto; display: flex; gap: 6px; }
.optc .logos i { height: 28px; padding: 0 10px; border: 1px solid var(--line); border-radius: 3px; font: 700 10.500px var(--sans); font-style: normal; letter-spacing: .06em; display: grid; place-items: center; color: var(--ink-2); }
.seg2 { display: inline-flex; border: 1px solid var(--line); border-radius: var(--r); overflow: hidden; margin-top: 24px; background: var(--white); }
.seg2 span { height: 46px; padding: 0 22px; display: inline-flex; align-items: center; font-size: 14.500px; font-weight: 500; }
.seg2 span.on { background: var(--ink); color: var(--paper); }
.chk { display: flex; align-items: flex-start; gap: 12px; font-size: 14.500px; margin-top: 18px; }
.chk .cb { margin-top: 2px; }
.chk u { text-underline-offset: 3px; }
.place { padding: 32px 44px 36px; }
.place .btn { height: 60px; font-size: 17px; margin-top: 24px; justify-content: space-between; padding: 0 28px; }
.place .btn span { display: inline-flex; gap: 12px; align-items: center; }
.place small { display: block; text-align: center; margin-top: 14px; font-size: 13px; color: var(--ink-2); }

/* summary */
.sum { padding: 32px 36px 36px; }
.sum h2 { font-family: var(--serif); font-variation-settings: "SOFT" 100, "opsz" 72; font-weight: 400; font-size: 28px; letter-spacing: -0.015em; display: flex; justify-content: space-between; align-items: baseline; }
.sum h2 small { font: 500 13.500px var(--sans); letter-spacing: 0; text-decoration: underline; text-underline-offset: 3px; color: var(--ink-2); }
.si { display: grid; grid-template-columns: 76px 1fr auto; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line-soft); align-items: center; }
.si .im { width: 76px; height: 76px; border-radius: var(--r); overflow: hidden; position: relative; }
.si b { display: block; font-size: 15px; font-weight: 600; line-height: 1.25; }
.si span { font-size: 13px; color: var(--ink-2); }
.si .p { font-weight: 600; font-variant-numeric: tabular-nums; font-size: 15px; white-space: nowrap; align-self: start; }
.si .p s { display: block; font-weight: 400; font-size: 12.500px; color: var(--ink-3); text-align: right; }
.promo { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin-top: 22px; }
.promo .btn { height: 50px; }
.applied { margin-top: 10px; display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-radius: var(--r); background: var(--clay-soft); font-size: 13.500px; }
.applied b { font-family: var(--mono); font-size: 12.500px; letter-spacing: .04em; }
.applied span { display: inline-flex; gap: 8px; align-items: center; }
.tots { margin-top: 22px; display: grid; gap: 11px; font-size: 15px; }
.tots div { display: flex; justify-content: space-between; }
.tots div span:first-child { color: var(--ink-2); }
.tots div span:last-child { font-variant-numeric: tabular-nums; font-weight: 500; }
.tots .neg span:last-child { color: var(--terracotta); }
.tots .tot { margin-top: 10px; padding-top: 18px; border-top: 1px solid var(--line); align-items: baseline; }
.tots .tot span:first-child { color: var(--ink); font-weight: 600; font-size: 16px; }
.tots .tot span:last-child { font-size: 32px; font-weight: 600; letter-spacing: -0.025em; }
.tots .vat { font-size: 13px; }
.sum-help { padding: 26px 36px; margin-top: var(--gap); display: flex; gap: 18px; align-items: center; }
.sum-help b { display: block; font-size: 15px; }
.sum-help span { font-size: 13.500px; color: #3d4a54; }
.sum-help .btn { margin-left: auto; }
.trust { margin-top: var(--gap); padding: 24px 36px; display: grid; gap: 12px; font-size: 13.500px; color: var(--ink-2); }
.trust li { display: flex; gap: 12px; align-items: center; }
.co-foot { border-top: 1px solid var(--line); padding: 22px 0 28px; display: flex; justify-content: space-between; font-size: 13px; color: var(--ink-2); }
.co-foot span { display: inline-flex; gap: 20px; }
`;

const field = (label, value, cls = '', extra = '') => `<div class="field ${cls}"><label>${label}</label><div class="input ${value ? '' : 'ph-txt'} ${extra}">${value || '&nbsp;'}${extra.includes('ok') ? ico('check') : ''}${extra.includes('sel') ? ico('down') : ''}</div></div>`;

const body = `
<header class="co-head"><div class="wrap">
  ${logo()}
  <div class="steps">
    <span class="done"><i>${ico('check')}</i> Coș</span><hr>
    <span class="on"><i>2</i> Date și livrare</span><hr>
    <span><i>3</i> Plată</span><hr>
    <span><i>4</i> Confirmare</span>
  </div>
  <div class="safe"><span>${ico('lock')} Plată securizată</span><span>${ico('phone')} Ajutor: <b>0726 255 902</b></span></div>
</div></header>

<main class="wrap co">
  <div>
    <div class="tile co-title">
      <h1 class="serif">Finalizează <em>comanda</em></h1>
      <p>Ai deja cont? <u>Autentifică-te</u> pentru date precompletate.</p>
    </div>

    <section class="tile blk">
      <h2><i>1</i> Date de contact</h2>
      <div class="fgrid">
        ${field('Prenume', 'Ioana', '', 'ok')}
        ${field('Nume', 'Popescu', '', 'ok')}
        ${field('E-mail', 'ioana.popescu@exemplu.ro', '', 'ok')}
        ${field('Telefon <small>(pentru curier)</small>', '0722 000 000', '', 'ok')}
      </div>
    </section>

    <section class="tile blk">
      <h2><i>2</i> Livrare</h2>
      <div class="opts">
        <div class="optc on"><span class="rd on"></span><div><b>Livrare paletizată la adresă</b><span class="t">3–5 zile lucrătoare · descărcare la bordură · asigurare inclusă</span></div><span class="p">289,00 lei</span></div>
        <div class="optc"><span class="rd"></span><div><b>Ridicare din showroom</b><span class="t">Timișoara, Arad sau Cluj · te anunțăm când comanda e pregătită</span></div><span class="p free">Gratuit</span></div>
      </div>
      <div class="fgrid">
        ${field('Județ', 'Timiș', '', 'sel')}
        ${field('Localitate', 'Dumbrăvița', '', 'sel')}
        ${field('Stradă și număr', 'Str. Exemplu nr. 12', 'full', 'focus')}
        ${field('Bloc, scară, apartament <small>(opțional)</small>', '')}
        ${field('Cod poștal', '307160')}
        ${field('Observații pentru livrare <small>(opțional)</small>', 'Acces camion până la 7,5 t; sunați cu o oră înainte.', 'full')}
      </div>
    </section>

    <section class="tile blk">
      <h2><i>3</i> Facturare</h2>
      <div class="seg2"><span class="on">Persoană fizică</span><span>Persoană juridică</span></div>
      <div class="chk"><span class="cb on">${ico('check')}</span> Adresa de facturare este aceeași cu adresa de livrare</div>
      <div class="chk" style="color:var(--ink-2);font-size:13.500px">${ico('file')} <span>Pentru firme: completezi CUI-ul și preluăm automat datele firmei. Factura se transmite și în sistemul e-Factura.</span></div>
    </section>

    <section class="tile blk">
      <h2><i>4</i> Metoda de plată</h2>
      <div class="opts">
        <div class="optc on"><span class="rd on"></span><div><b>Card online</b><span class="t">Plată securizată prin Netopia · 3D Secure</span></div><div class="logos"><i>VISA</i><i>MASTERCARD</i><i>NETOPIA</i></div></div>
        <div class="optc"><span class="rd"></span><div><b>Transfer bancar</b><span class="t">Primești factura proformă pe e-mail; comanda se procesează după încasare</span></div></div>
        <div class="optc"><span class="rd"></span><div><b>Plată în showroom</b><span class="t">Numerar sau card, la ridicarea comenzii</span></div></div>
      </div>
    </section>

    <section class="tile place">
      <div class="chk" style="margin-top:0"><span class="cb on">${ico('check')}</span><span>Am citit și sunt de acord cu <u>Termenii și condițiile</u> și cu <u>Politica de confidențialitate</u>.</span></div>
      <div class="chk"><span class="cb"></span><span>Vreau să primesc noutăți și oferte Pastel Ceramica pe e-mail.</span></div>
      <a class="btn block"><span>${ico('lock')} Plasează comanda</span><span class="num">7.420,84 lei</span></a>
      <small>Vei fi redirecționat către pagina securizată Netopia pentru plata cu cardul.</small>
    </section>
  </div>

  <aside>
    <div class="tile sum">
      <h2>Comanda ta <small>Modifică coșul</small></h2>
      <div class="si">
        <div class="im"><img src="img/gresie-03.jpg" alt=""></div>
        <div><b>Allmarble Saint Laurent</b><span>Marazzi · 60×120 cm · Lux<br>19 cutii = 27,36 m²</span></div>
        <div class="p">5.991,84 lei<s>7.086,24 lei</s></div>
      </div>
      <div class="si">
        <div class="im"><img src="img/sanitare-12.jpg" alt=""></div>
        <div><b>Lavoar pe blat Cup Ø 46 cm</b><span>Artceram · Alb lucios<br>1 buc.</span></div>
        <div class="p">1.240,00 lei</div>
      </div>
      <div class="promo"><div class="input ph-txt">Cod promoțional sau voucher</div><a class="btn ghost">Aplică</a></div>
      <div class="applied"><span>${ico('check', 'sm')} Cod aplicat: <b>BINEAIVENIT</b></span><span>−100,00 lei ✕</span></div>
      <div class="tots">
        <div><span>Subtotal</span><span>7.231,84 lei</span></div>
        <div class="neg"><span>Reducere voucher</span><span>−100,00 lei</span></div>
        <div><span>Livrare paletizată</span><span>289,00 lei</span></div>
        <div class="tot"><span>Total de plată</span><span>7.420,84 lei</span></div>
        <div class="vat"><span>din care TVA (21%)</span><span>1.287,92 lei</span></div>
      </div>
    </div>
    <div class="tile sky sum-help">
      ${ico('phone', 'lg')}
      <div><b>Ai nevoie de ajutor cu comanda?</b><span>Sună-ne L–V 09–18, S 10–14</span></div>
      <a class="btn sm">0726 255 902</a>
    </div>
    <ul class="tile trust">
      <li>${ico('truck')} Marfa este asigurată pe durata transportului.</li>
      <li>${ico('box')} Retur în 14 zile pentru cutiile nedesfăcute.</li>
      <li>${ico('shield')} Datele cardului nu sunt stocate pe site.</li>
    </ul>
  </aside>
</main>

<div class="wrap"><div class="co-foot">
  <span>© 2026 Pastel Ceramica</span>
  <span><a>Termeni și condiții</a><a>Confidențialitate</a><a>Livrare și retur</a><a>ANPC</a><a>SOL</a></span>
</div></div>
`;

module.exports = page('Pastel Ceramica – Finalizare comandă', css, body);
