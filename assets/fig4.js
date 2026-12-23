/* FIG. 5: the continuous delay and the phase correction. The figure draws demo-audio/continuo_medida.json, which
   docs/tools/medir_continuo.mjs writes with the product's own session and engine; nothing is measured here. */
(() => {
  'use strict';
  const cv = document.getElementById('fig4');
  if (!cv) return;
  const raiz = getComputedStyle(document.documentElement);
  const cor = (nome) => raiz.getPropertyValue(nome).trim();
  const MONO = cor('--mono');
  const BASE = document.documentElement.dataset.base || '';
  const PT = document.documentElement.lang.indexOf('pt') === 0;
  const T = PT ? {
    atraso: 'atraso em amostras', fase: 'fase corrigida em graus', ganho: 'soma: cópia processada contra ajustes inteiros, em dB, por banda',
    inteiro: 'ajuste inteiro', curva: 'curva medida', s: 's', dec: ',',
    titulo: { anda: 'FIG. 5 · CASO MONTADO · ATRASO QUE MUDA', filtro: 'FIG. 5 · CASO MONTADO · CORTE DE GRAVES NA LAPELA' },
    tituloCurto: { anda: 'FIG. 5 · ATRASO QUE MUDA', filtro: 'FIG. 5 · CORTE DE GRAVES' },
    nota: {
      anda: ['Atraso que muda', (d) => 'A lapela foi feita a partir da voz da demonstração, com um atraso que cresce de ' + d.de + ' para ' + d.ate + ' amostras em ' + d.dur + ' s. Em ajustes inteiros o clip vira ' + d.n + ' trechos, cada um com um valor. A curva é o atraso que o PhaseSlip mediu, e a cópia processada segue essa curva.'],
      filtro: ['Corte de graves em um microfone', (d) => 'A lapela foi feita a partir do boom, com um corte de graves em ' + d.hz + ' Hz, que gira a fase dos graves. O atraso é fixo. A curva é a fase que o PhaseSlip corrige em cada frequência. Este trecho vai para Revisar; os números são da cópia depois de aceito.'],
    },
    r: { anda: ['Atraso', 'Trechos', 'Maior ganho', 'Banda'], filtro: ['Atraso', 'Trechos', 'Maior ganho', 'Banda'] },
    aria: 'Ganho da soma por banda',
  } : {
    atraso: 'delay in samples', fase: 'phase corrected, in degrees', ganho: 'sum: processed copy against whole-sample slips, in dB, by band',
    inteiro: 'whole-sample slip', curva: 'measured curve', s: 's', dec: '.',
    titulo: { anda: 'FIG. 5 · BUILT CASE · CHANGING DELAY', filtro: 'FIG. 5 · BUILT CASE · LOW CUT ON THE LAPEL' },
    tituloCurto: { anda: 'FIG. 5 · CHANGING DELAY', filtro: 'FIG. 5 · LOW CUT' },
    nota: {
      anda: ['Changing delay', (d) => 'The lapel is made from the demo voice, with a delay that grows from ' + d.de + ' to ' + d.ate + ' samples in ' + d.dur + ' s. With whole-sample slips the clip becomes ' + d.n + ' segments, each with one value. The curve is the delay PhaseSlip measured, and the processed copy follows it.'],
      filtro: ['Low cut on one mic', (d) => 'The lapel is made from the boom, with a low cut at ' + d.hz + ' Hz, which turns the phase of the low end. The delay is fixed. The curve is the phase PhaseSlip corrects at each frequency. This segment goes to Review; the numbers are for the copy after it is accepted.'],
    },
    r: { anda: ['Delay', 'Segments', 'Largest gain', 'Band'], filtro: ['Delay', 'Segments', 'Largest gain', 'Band'] },
    aria: 'Gain of the sum by band',
  };
  const botoes = { anda: document.getElementById('f4-anda'), filtro: document.getElementById('f4-filtro') };
  const nota = document.getElementById('f4-nota'), titulo = document.getElementById('f4-titulo');
  const dT = [1, 2, 3, 4].map((k) => document.getElementById('f4-t' + k));
  const dR = [1, 2, 3, 4].map((k) => document.getElementById('f4-r' + k));
  let medida = null, vista = 'anda';

  const num = (v, casas) => v.toFixed(casas).replace('.', T.dec);
  const db = (v) => (Math.abs(v) < 0.05 ? num(0, 1) : (v < 0 ? '−' : '+') + num(Math.abs(v), 1));
  const hz = (v) => (v >= 1000 ? v / 1000 + 'k' : String(v));
  const banda = ([a, b]) => hz(a) + '–' + hz(b);

  const desenhar = () => {
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H || !medida) return;
    const m = medida[vista], dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const curto = W < 520, fs = curto ? 10 : 11, gx = curto ? 40 : 54, gw = W - gx - 14;
    const topo = 34, alto = 158, pe = topo + alto, yG = pe + 56, hG = H - yG - 26;
    const texto = (t, x, y, tinta, lado, peso) => { c.font = (peso || 500) + ' ' + fs + 'px ' + MONO; c.fillStyle = tinta; c.textAlign = lado || 'left'; c.textBaseline = 'middle'; c.fillText(t, x, y); };
    const linha = (x0, y0, x1, y1, tinta) => { c.strokeStyle = tinta; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
    c.fillStyle = cor('--plate'); c.fillRect(0, 0, W, H);

    /* the curve: the delay over time, or the phase over frequency */
    const anda = vista === 'anda';
    const [lo, hi, passoY] = anda ? [30, 110, 20] : [-180, 180, 90];
    const y = (v) => pe - (v - lo) / (hi - lo) * alto;
    const dur = m.amostras / m.taxa, LO = Math.log(40), HI = Math.log(16000);
    const x = anda ? (s) => gx + s / dur * gw : (f) => gx + (Math.log(f) - LO) / (HI - LO) * gw;
    texto(anda ? T.atraso : T.fase, gx, 16, cor('--mute'));
    for (let v = anda ? 40 : lo; v <= hi; v += passoY) { linha(gx, Math.round(y(v)) + .5, gx + gw, Math.round(y(v)) + .5, cor('--rule')); texto(v < 0 ? '−' + -v : String(v), gx - 8, y(v), cor('--mute'), 'right'); }
    const marcas = anda ? [0, 2, 4, 6, 8] : curto ? [60, 200, 1000, 4000, 16000] : [60, 120, 200, 400, 1000, 4000, 8000, 16000];
    marcas.forEach((v, i) => texto(anda ? v + (i ? '' : ' ' + T.s) : hz(v) + (i ? '' : ' Hz'), Math.min(x(v), gx + gw), pe + 14, cor('--mute'), i === 0 && anda ? 'left' : i === marcas.length - 1 ? 'right' : 'center'));
    if (anda) {
      c.strokeStyle = cor('--ref'); c.lineWidth = 2;
      m.segmentos.forEach((p) => { c.beginPath(); c.moveTo(x(p.inicio_s) + 2, y(p.tau)); c.lineTo(x(p.fim_s) - 2, y(p.tau)); c.stroke(); });
      texto(T.inteiro, gx + 6, topo + 12, cor('--ref'));
      m.segmentos.forEach((p) => texto(String(p.tau), x(p.inicio_s) + 6, y(p.tau) - 11, cor('--ref')));
    }
    c.strokeStyle = cor('--amber'); c.lineWidth = 2; c.lineJoin = 'round'; c.beginPath();
    let antes = null;
    (anda ? m.curva.map((v, i) => [i * m.passo_s, v]) : m.fase).forEach(([a, v]) => {
      /* the turn from 180 to -180 is the same phase, and a cut starts the curve again: neither is drawn as a line */
      const salto = antes !== null && (anda ? m.segmentos.some((p) => p.inicio_s > antes[0] && p.inicio_s <= a) : Math.abs(v - antes[1]) > 180);
      if (antes === null || salto) c.moveTo(x(a), y(v)); else c.lineTo(x(a), y(v));
      antes = [a, v];
    });
    c.stroke();
    if (anda) texto(T.curva, x(dur) - 4, y(m.curva[m.curva.length - 1]) - 15, cor('--amber'), 'right');

    /* the gain of the sum, band by band */
    texto(curto ? T.aria + ', dB' : T.ganho, gx, yG - 18, cor('--mute'));
    const teto = Math.max(...m.ganho_db), chao = yG + hG, col = gw / m.bandas.length;
    linha(gx, chao + .5, gx + gw, chao + .5, cor('--edge'));
    m.ganho_db.forEach((g, i) => {
      const xc = gx + (i + .5) * col, h = Math.max(1, Math.abs(g) / teto * (hG - 18));
      c.fillStyle = g >= 0.05 ? cor('--amber') : cor('--edge');
      c.fillRect(xc - Math.min(26, col * .32), chao - h, Math.min(52, col * .64), h);
      texto(db(g), xc, chao - h - 9, cor('--ink'), 'center', 600);
      texto(curto ? hz(m.bandas[i][0]) : banda(m.bandas[i]), xc, chao + 13, cor('--mute'), 'center');
    });
  };

  const mostrar = (qual) => {
    vista = qual;
    const m = medida[vista], taus = m.segmentos.map((p) => p.tau), ms = (v) => num(v / m.taxa * 1000, 1);
    const maior = m.ganho_db.indexOf(Math.max(...m.ganho_db));
    Object.entries(botoes).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === vista)));
    titulo.textContent = (cv.clientWidth < 620 ? T.tituloCurto : T.titulo)[vista];
    const [nome, corpo] = T.nota[vista];
    const fala = corpo({ de: medida.atraso_feito[0], ate: medida.atraso_feito[1], hz: medida.corte_hz, n: taus.length, dur: num(m.amostras / m.taxa, 0) });
    nota.querySelector('b').textContent = nome;
    nota.querySelector('span').textContent = fala;
    T.r[vista].forEach((t, i) => { dT[i].textContent = t; });
    dR[0].textContent = vista === 'anda' ? ms(medida.atraso_feito[0]) + '–' + ms(medida.atraso_feito[1]) + ' ms' : ms(taus[0]) + ' ms';
    dR[1].textContent = String(taus.length);
    dR[2].textContent = db(m.ganho_db[maior]) + ' dB';
    dR[3].textContent = banda(m.bandas[maior]) + ' Hz';
    cv.setAttribute('aria-label', nome + '. ' + fala + ' ' + T.aria + ': ' + m.ganho_db.map((g, i) => banda(m.bandas[i]) + ' Hz ' + db(g) + ' dB').join(', ') + '.');
    desenhar();
  };

  Object.entries(botoes).forEach(([k, b]) => b.addEventListener('click', () => mostrar(k)));
  fetch(BASE + 'demo-audio/continuo_medida.json')
    .then((r) => { if (!r.ok) throw new Error('no answer'); return r.json(); })
    .then((d) => { medida = d; Object.values(botoes).forEach((b) => { b.disabled = false; }); mostrar('anda'); })
    .catch(() => {});
  let rz = 0;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (medida) mostrar(vista); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(desenhar);
})();
