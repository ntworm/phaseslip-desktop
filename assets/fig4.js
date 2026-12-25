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
    s: 's', dec: ',', antes: 'ANTES', depois: 'DEPOIS', graves: 'graves', agudos: 'agudos',
    a1: { anda: 'um ajuste por trecho', filtro: 'fase entre os dois microfones' }, d1: { anda: 'a cópia segue a curva', filtro: 'um filtro fixo gira de volta' },
    curva: 'atraso medido', aplicado: 'o que é aplicado', erro: (v) => 'até ' + v + ' ms de sobra', segue: 'aplicado = medido', gap: (v, f) => 'até ' + v + '° de diferença (' + f + ' Hz)', volta: 'a diferença que o filtro corrige, retirada',
    ganho: 'quanto a soma ganha sobre os ajustes inteiros (dB)', ganhoCurto: 'ganho na soma (dB)',
    titulo: { anda: 'FIG. 5 · CASO MONTADO · ATRASO QUE MUDA', filtro: 'FIG. 5 · CASO MONTADO · CORTE DE GRAVES NA LAPELA' },
    tituloCurto: { anda: 'FIG. 5 · ATRASO QUE MUDA', filtro: 'FIG. 5 · CORTE DE GRAVES' },
    nota: {
      anda: ['Atraso que muda', (d) => 'A lapela foi feita a partir da voz da demonstração, com um atraso que cresce de ' + d.de + ' para ' + d.ate + ' ms em ' + d.dur + ' s. Em ajustes inteiros o clip vira ' + d.n + ' trechos, cada um com um valor. A cópia processada segue o atraso que o PhaseSlip mediu.'],
      filtro: ['Corte de graves em um microfone', (d) => 'A lapela foi feita a partir do boom, com um corte de graves em ' + d.hz + ' Hz, que gira a fase dos graves. O atraso é fixo. Este trecho vai para Revisar; os números são da cópia depois de aceito.'],
    },
    r: { anda: ['Atraso', 'Trechos', 'Maior ganho', 'Banda'], filtro: ['Atraso', 'Trechos', 'Maior ganho', 'Banda'] },
    aria: 'Ganho da soma por banda',
  } : {
    s: 's', dec: '.', antes: 'BEFORE', depois: 'AFTER', graves: 'lows', agudos: 'highs',
    a1: { anda: 'one shift per segment', filtro: 'phase between the two mics' }, d1: { anda: 'the copy follows the curve', filtro: 'one fixed filter turns it back' },
    curva: 'measured delay', aplicado: 'what is applied', erro: (v) => 'up to ' + v + ' ms left over', segue: 'applied = measured', gap: (v, f) => 'up to ' + v + '° apart (' + f + ' Hz)', volta: 'the gap the filter corrects, taken out',
    ganho: 'what the sum gains over the whole-sample slips (dB)', ganhoCurto: 'gain in the sum (dB)',
    titulo: { anda: 'FIG. 5 · BUILT CASE · CHANGING DELAY', filtro: 'FIG. 5 · BUILT CASE · LOW CUT ON THE LAPEL' },
    tituloCurto: { anda: 'FIG. 5 · CHANGING DELAY', filtro: 'FIG. 5 · LOW CUT' },
    nota: {
      anda: ['Changing delay', (d) => 'The lapel is made from the demo voice, with a delay that grows from ' + d.de + ' to ' + d.ate + ' ms in ' + d.dur + ' s. With whole-sample slips the clip becomes ' + d.n + ' segments, each with one value. The processed copy follows the delay PhaseSlip measured.'],
      filtro: ['Low cut on one mic', (d) => 'The lapel is made from the boom, with a low cut at ' + d.hz + ' Hz, which turns the phase of the low end. The delay is fixed. This segment goes to Review; the numbers are for the copy after it is accepted.'],
    },
    r: { anda: ['Delay', 'Segments', 'Largest gain', 'Band'], filtro: ['Delay', 'Segments', 'Largest gain', 'Band'] },
    aria: 'Gain of the sum by band',
  };
  const botoes = { anda: document.getElementById('f4-anda'), filtro: document.getElementById('f4-filtro') };
  const nota = document.getElementById('f4-nota'), titulo = document.getElementById('f4-titulo');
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
    const curto = W < 560, fs = curto ? 10 : 12, anda = vista === 'anda';
    const AZUL = cor('--ref'), LARANJA = cor('--amber'), VERM = cor('--review'), BOM = '#9fdc9a';
    const texto = (t, x, y, tinta, lado, peso, tam) => { c.font = (peso || 500) + ' ' + (tam || fs) + 'px ' + MONO; c.fillStyle = tinta; c.textAlign = lado || 'left'; c.textBaseline = 'middle'; c.fillText(t, x, y); };
    const linha = (x0, y0, x1, y1, tinta) => { c.strokeStyle = tinta; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
    c.fillStyle = cor('--plate'); c.fillRect(0, 0, W, H);

    /* two panels, the same axes: before and after */
    const vao = curto ? 8 : 16, pw = (W - 2 * 8 - vao) / 2;
    const hBarras = curto ? 118 : Math.round(Math.max(105, H * .34));
    const topo = 46, fim = H - hBarras - 34, alto = fim - topo;
    const dur = m.amostras / m.taxa, LO = Math.log(40), HI = Math.log(16000);
    const paraMs = (v) => v / m.taxa * 1000;
    const taus = anda ? m.segmentos.map((p) => p.tau) : [];
    const lo = anda ? Math.floor(Math.min(...m.curva, ...taus) / 10) * 10 - (curto ? 20 : 6) : -12;
    const hi = anda ? Math.ceil(Math.max(...m.curva, ...taus) / 10) * 10 + 6 : 190;
    const y = (v) => fim - (v - lo) / (hi - lo) * alto;
    const pontos = anda ? m.curva.map((v, i) => [i * m.passo_s, v]) : m.fase.map(([f, v]) => [f, Math.abs(v)]);

    [0, 1].forEach((k) => {
      const px = 8 + k * (pw + vao), gx = px + 6, gw = pw - 12;
      const x = anda ? (t) => gx + t / dur * gw : (f) => gx + (Math.log(f) - LO) / (HI - LO) * gw;
      c.fillStyle = '#1f1f1f'; c.fillRect(px, 6, pw, fim - 6 + 6);
      c.fillStyle = k ? BOM : VERM; c.fillRect(px, 6, pw, 2);
      texto(k ? '✓ ' + T.depois : '✕ ' + T.antes, gx, 21, k ? BOM : VERM, 'left', 700, curto ? 11 : 14);
      texto((k ? T.d1 : T.a1)[vista], gx, 37, cor('--ink'), 'left', 500, curto ? 9 : 12);
      const trecho = (p) => pontos.filter(([t]) => t >= p.inicio_s && t <= p.fim_s);
      const traco = (lista, tinta, lw, tracejado) => {
        c.strokeStyle = tinta; c.lineWidth = lw; c.lineJoin = 'round'; c.setLineDash(tracejado || []); c.beginPath();
        lista.forEach(([a, v], i) => { if (i) c.lineTo(x(a), y(v)); else c.moveTo(x(a), y(v)); });
        c.stroke(); c.setLineDash([]);
      };
      if (anda) {
        let pior = 0;
        m.segmentos.forEach((p) => {
          const t = trecho(p); if (!t.length) return;
          t.forEach(([, v]) => { pior = Math.max(pior, Math.abs(v - p.tau)); });
          if (!k) {
            c.fillStyle = 'rgba(255,157,138,.38)'; c.beginPath(); c.moveTo(x(t[0][0]), y(p.tau));
            t.forEach(([a, v]) => c.lineTo(x(a), y(v))); c.lineTo(x(t[t.length - 1][0]), y(p.tau)); c.closePath(); c.fill();
            traco([[t[0][0], p.tau], [t[t.length - 1][0], p.tau]], AZUL, 3);
            traco(t, LARANJA, 2);
          } else { traco(t, AZUL, 6); traco(t, LARANJA, 2); }
        });
        texto(k ? T.segue : T.erro(num(paraMs(pior), 2)), px + pw / 2, fim - 8, k ? BOM : VERM, 'center', 700, curto ? 9 : 12);
        /* the delay at both ends of the axis, in ms */
        texto(num(paraMs(medida.atraso_feito[0]), 1) + ' ms', gx, y(medida.atraso_feito[0]) + 12, cor('--mute'), 'left', 500, 10);
        texto(num(paraMs(medida.atraso_feito[1]), 1) + ' ms', gx + gw, y(medida.atraso_feito[1]) - 12, cor('--mute'), 'right', 500, 10);
      } else {
        let pior = [0, 0]; pontos.forEach((q) => { if (q[1] > pior[1]) pior = q; });
        linha(gx, y(0), gx + gw, y(0), cor('--edge'));
        if (!k) {
          c.fillStyle = 'rgba(255,157,138,.38)'; c.beginPath(); c.moveTo(x(pontos[0][0]), y(0));
          pontos.forEach(([a, v]) => c.lineTo(x(a), y(v))); c.lineTo(x(pontos[pontos.length - 1][0]), y(0)); c.closePath(); c.fill();
          traco(pontos, LARANJA, 2);
          const esq = x(pior[0]) + 8;
          texto(curto ? Math.round(pior[1]) + '°' : T.gap(Math.round(pior[1]), Math.round(pior[0])), esq, y(pior[1]) + 2, VERM, 'left', 700);
        } else {
          traco(pontos, cor('--edge'), 1.5, [3, 4]);
          traco([[40, 0], [16000, 0]], AZUL, 3);
          if (!curto) texto(T.volta, px + pw / 2, y(0) - 16, BOM, 'center', 700, 11);
        }
        (curto ? [60, 1000, 16000] : [60, 200, 1000, 4000, 16000]).forEach((f, i, l) => texto(hz(f) + (i ? '' : ' Hz'), x(f), fim, cor('--mute'), i === 0 ? 'left' : i === l.length - 1 ? 'right' : 'center', 500, 9));
      }
    });
    if (anda) {
      /* the key of the two lines */
      const yk = fim + 15;
      c.fillStyle = LARANJA; c.fillRect(8, yk - 1, 18, 3); texto(T.curva, 30, yk, cor('--ink'), 'left', 500, curto ? 10 : 11);
      c.fillStyle = AZUL; c.fillRect(W / 2, yk - 2, 18, 5); texto(T.aplicado, W / 2 + 22, yk, cor('--ink'), 'left', 500, curto ? 10 : 11);
    }

    /* the gain of the sum, band by band */
    const yG = fim + (anda ? 40 : 34), chao = H - 34, hG = chao - yG;
    texto(curto ? T.ganhoCurto : T.ganho, 8, yG - 4, cor('--ink'), 'left', 600, curto ? 10 : 12);
    const teto = Math.max(...m.ganho_db), col = (W - 16) / m.bandas.length;
    linha(8, chao + .5, W - 8, chao + .5, cor('--edge'));
    m.ganho_db.forEach((g, i) => {
      const xc = 8 + (i + .5) * col, h = Math.max(1, Math.abs(g) / teto * (hG - 22));
      c.fillStyle = g >= 0.5 ? LARANJA : cor('--edge');
      c.fillRect(xc - Math.min(30, col * .34), chao - h, Math.min(60, col * .68), h);
      texto(db(g), xc, chao - h - 8, g >= 0.5 ? cor('--ink') : cor('--mute'), 'center', g >= 0.5 ? 700 : 500);
      texto(curto ? hz(m.bandas[i][0]) : banda(m.bandas[i]) + ' Hz', xc, chao + 11, cor('--mute'), 'center', 500, 10);
    });
    texto('◂ ' + T.graves, 8, H - 9, cor('--mute'), 'left', 500, 10); texto(T.agudos + ' ▸', W - 8, H - 9, cor('--mute'), 'right', 500, 10);
  };

  const mostrar = (qual) => {
    vista = qual;
    const m = medida[vista], taus = m.segmentos.map((p) => p.tau), ms = (v) => num(v / m.taxa * 1000, 1);
    Object.entries(botoes).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === vista)));
    titulo.textContent = (cv.clientWidth < 620 ? T.tituloCurto : T.titulo)[vista];
    const [nome, corpo] = T.nota[vista];
    const fala = corpo({ de: ms(medida.atraso_feito[0]), ate: ms(medida.atraso_feito[1]), hz: medida.corte_hz, n: taus.length, dur: num(m.amostras / m.taxa, 0) });
    nota.querySelector('b').textContent = nome;
    nota.querySelector('span').textContent = fala;
    cv.setAttribute('aria-label', nome + '. ' + fala + ' ' + T.aria + ': ' + m.ganho_db.map((g, i) => banda(m.bandas[i]) + ' Hz ' + db(g) + ' dB').join(', ') + '.');
    desenhar();
  };

  Object.entries(botoes).forEach(([k, b]) => b.addEventListener('click', () => mostrar(k)));
  fetch(BASE + 'demo-audio/continuo_medida.json')
    .then((r) => { if (!r.ok) throw new Error('no answer'); return r.json(); })
    .then((d) => { medida = d; Object.values(botoes).forEach((b) => { b.disabled = false; }); mostrar('anda'); })
    .catch(() => {});
  let rz = 0;
  if ('ResizeObserver' in window) new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { if (medida) mostrar(vista); }, 60); }).observe(cv);
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (medida) mostrar(vista); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(desenhar);
})();
