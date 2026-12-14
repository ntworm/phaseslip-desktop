/* FIG. 3: why the shift is per segment. Boom and a second lapel of the demo take, drawn from the WAV files of
   demo-audio/. The lapel is built exactly as docs/demo/src/receita.js builds "LAV RITA" (the boom of each line,
   delayed by -43 and +88 samples, at 0.7 gain, with fixed-seed noise). Every number on the figure is measured
   here on that audio: the delay of each line, the one delay that fits the whole clip, and the pause where the
   clip is cut. node docs/tools/sonda.mjs prints the engine's answer for the same take (-43 and +88, cut at 8.27 s). */
(() => {
  'use strict';
  const cv = document.getElementById('fig3');
  if (!cv) return;
  const MONO = '"IBM Plex Mono", ui-monospace, "Cascadia Mono", Consolas, monospace';
  const BASE = document.documentElement.dataset.base || '';
  const PT = document.documentElement.lang.indexOf('pt') === 0;
  const REDUZIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const JANELA_MS = 12;            // largura do zoom
  const AMBAR = [255, 163, 51], ALERTA = [255, 157, 138], NEUTRO = [208, 208, 208];

  const T = PT ? {
    ahead: 'lapela à frente do boom', behind: 'lapela atrás do boom',
    delay: 'atraso', aligned: 'alinhado', off: 'fora de fase', apart: 'de diferença',
    later: 'mais tarde', earlier: 'mais cedo', cut: 'corte em uma pausa',
    s1: 'o atraso muda durante a tomada', s2: 'um ajuste para o clip todo', s3: 'um ajuste para cada trecho',
    zoom: 'ampliado · 12 ms', zoomS: 'ampliado',
    play: '▶ Tocar', pause: 'Pausa', boom: 'BOOM', lapel: 'LAPELA', zb: 'BOOM', zl: 'LAPELA',
    first: 'primeira fala', second: 'segunda fala', ms: 'ms', sec: 's', dec: ',',
    ahead2: 'à frente do', behind2: 'atrás do'
  } : {
    ahead: 'lapel ahead of boom', behind: 'lapel behind boom',
    delay: 'delay', aligned: 'aligned', off: 'off phase', apart: 'apart',
    later: 'later', earlier: 'earlier', cut: 'cut in a pause',
    s1: 'the delay changes during the take', s2: 'one shift for the whole clip', s3: 'one shift for each piece',
    zoom: 'close-up · 12 ms', zoomS: 'close-up',
    play: '▶ Play', pause: 'Pause', boom: 'BOOM', lapel: 'LAPEL', zb: 'BOOM', zl: 'LAPEL',
    first: 'first line', second: 'second line', ms: 'ms', sec: 's', dec: '.',
    ahead2: 'ahead of', behind2: 'behind'
  };

  const bPlay = document.getElementById('sg-play'), bRe = document.getElementById('sg-restart');
  const bEtapa = [1, 2, 3].map((k) => document.getElementById('sg-' + k));
  const dNota = document.getElementById('sg-nota');
  const dR = [1, 2, 3, 4].map((k) => document.getElementById('sg-r' + k));

  let boom = null, lapela = null, taxa = 48000, n = 0;
  let corte = 0;                        // amostra do corte, numa pausa
  const parte = [{}, {}];               // d (atraso), pico, de, ate
  let unico = 0;                        // o atraso que serve para o clip inteiro
  let pos = REDUZIDO ? 2 : 0;           // 0, 1, 2: os tres estados; entre eles, a transicao

  /* O WAV: o chunk 'data' de um PCM mono de 16 bits. */
  const lerWav = (buffer) => {
    const dv = new DataView(buffer);
    const marca = (o) => String.fromCharCode(dv.getUint8(o), dv.getUint8(o + 1), dv.getUint8(o + 2), dv.getUint8(o + 3));
    if (dv.byteLength < 44 || marca(0) !== 'RIFF' || marca(8) !== 'WAVE') throw new Error('nao e um WAV');
    let p = 12, rate = 0, canais = 0, bits = 0, dados = -1, tam = 0;
    while (p + 8 <= dv.byteLength) {
      const id = marca(p), m = dv.getUint32(p + 4, true), corpo = p + 8;
      if (id === 'fmt ' && m >= 16) { canais = dv.getUint16(corpo + 2, true); rate = dv.getUint32(corpo + 4, true); bits = dv.getUint16(corpo + 14, true); }
      else if (id === 'data') { dados = corpo; tam = Math.min(m, dv.byteLength - corpo); }
      p = corpo + m + (m % 2);
    }
    if (!rate || canais !== 1 || bits !== 16 || dados < 0) throw new Error('sem PCM mono de 16 bits');
    const k = Math.floor(tam / 2), x = new Float32Array(k);
    for (let i = 0; i < k; i++) x[i] = dv.getInt16(dados + i * 2, true) / 32768;
    return { taxa: rate, x };
  };

  /* A lapela da tomada, como docs/demo/src/receita.js a faz: o boom de cada fala atrasado, com ruido de semente fixa. */
  const atrasar = (x, d, g) => {
    const y = new Float32Array(x.length);
    for (let i = 0; i < x.length; i++) { const j = i - d; y[i] = j >= 0 && j < x.length ? g * x[j] : 0; }
    return y;
  };
  const ruido = (k, nivel, semente) => {
    let s = semente; const y = new Float32Array(k);
    for (let i = 0; i < k; i++) { s = (s * 16807) % 2147483647; y[i] = (s / 2147483647 * 2 - 1) * nivel; }
    return y;
  };
  const lapelaDe = (ab, db) => {
    const a = atrasar(ab, -43, 0.7), b = atrasar(db, 88, 0.7), ra = ruido(a.length, 0.004, 11), rb = ruido(b.length, 0.004, 13);
    const y = new Float32Array(a.length + b.length);
    for (let i = 0; i < a.length; i++) y[i] = a[i] + ra[i];
    for (let i = 0; i < b.length; i++) y[a.length + i] = b[i] + rb[i];
    return y;
  };
  const juntar = (a, b) => { const y = new Float32Array(a.length + b.length); y.set(a, 0); y.set(b, a.length); return y; };

  /* ---- as medidas ---- */

  /* A pausa: a janela de 40 ms mais quieta (boom + lapela) perto da emenda das duas falas. */
  const acharPausa = (emenda) => {
    const w = Math.round(taxa * 0.04), passo = Math.round(taxa * 0.005);
    let melhor = Infinity, ini = 0;
    for (let s = Math.round(emenda - taxa), fim = Math.round(emenda + taxa); s < fim; s += passo) {
      let e = 0;
      for (let i = 0; i < w; i++) { const a = boom[s + i], b = lapela[s + i]; e += a * a + b * b; }
      if (e < melhor) { melhor = e; ini = s; }
    }
    return ini + w / 2;
  };
  /* A janela de 1 s de maior energia do boom entre a e b. */
  const maisForte = (a, b) => {
    const w = taxa, passo = Math.round(taxa / 4);
    let melhor = -1, ini = a;
    for (let s = a; s + w <= b; s += passo) {
      let e = 0;
      for (let i = 0; i < w; i += 4) e += boom[s + i] * boom[s + i];
      if (e > melhor) { melhor = e; ini = s; }
    }
    return ini;
  };
  /* lapela[i] ~ boom[i - d]: a correlacao de cada d, de -300 a 300 amostras, numa janela. */
  const LAG = 300;
  const correlacao = (ini, tam) => {
    const r = new Float64Array(2 * LAG + 1);
    for (let d = -LAG; d <= LAG; d++) {
      let s = 0;
      for (let i = ini; i < ini + tam; i++) s += boom[i - d] * lapela[i];
      r[d + LAG] = s;
    }
    return r;
  };
  const melhorD = (r) => { let k = 0; for (let i = 1; i < r.length; i++) if (r[i] > r[k]) k = i; return k - LAG; };

  const medir = () => {
    corte = acharPausa(n / 2);
    const lim = [[Math.round(taxa * 0.3), Math.round(corte - taxa * 0.1)], [Math.round(corte + taxa * 0.1), n - Math.round(taxa * 0.3)]];
    const rs = lim.map(([a, b]) => correlacao(maisForte(a, b), taxa));
    parte[0].d = melhorD(rs[0]); parte[1].d = melhorD(rs[1]);
    const soma = rs[0].map((v, i) => v + rs[1][i]);
    unico = melhorD(soma);
    parte.forEach((p, k) => {
      const [a, b] = lim[k];
      p.de = k ? corte : 0; p.ate = k ? n : corte;
      let m = 0, im = a;
      for (let i = a; i < b; i++) { const v = Math.abs(boom[i]); if (v > m) { m = v; im = i; } }
      p.pico = im;
    });
  };

  /* ---- o estado em cada ponto da animacao ---- */
  const u1 = () => Math.max(0, Math.min(1, pos));
  const u2 = () => Math.max(0, Math.min(1, pos - 1));
  const peso = (k) => Math.max(0, 1 - Math.abs(pos - k));            // k = 0, 1, 2
  const ajuste = (p) => unico * u1() + (p.d - unico) * u2();           // quanto a lapela ja foi movida nesta parte
  const sobra = (p) => p.d - ajuste(p);                                // o que resta de atraso
  const msDe = (amostras) => Math.abs(amostras) / taxa * 1000;
  const fm = (x) => x.toFixed(1).replace('.', T.dec);
  const alinhada = (p) => Math.abs(p.d - unico) <= 1;                  // esta parte serve com um ajuste so
  const corDe = (p) => {
    const a = AMBAR, b = alinhada(p) ? AMBAR : ALERTA, x = u1(), y = u2();
    const m1 = NEUTRO.map((v, i) => v + (b[i] - v) * x);
    return m1.map((v, i) => v + (a[i] - v) * y);
  };
  const rgb = (c, al) => 'rgba(' + c.map(Math.round).join(',') + ',' + (al === undefined ? 1 : al) + ')';

  /* ---- o desenho ---- */
  let cache = { gw: 0 };
  const envelope = (gw) => {
    if (cache.gw === gw) return cache;
    const f = (x) => {
      const lo = new Float32Array(gw), hi = new Float32Array(gw);
      for (let c = 0; c < gw; c++) {
        const a = Math.floor(c * n / gw), b = Math.max(a + 1, Math.floor((c + 1) * n / gw));
        let mn = 0, mx = 0;
        for (let i = a; i < b; i += 2) { const v = x[i]; if (v < mn) mn = v; if (v > mx) mx = v; }
        lo[c] = mn; hi[c] = mx;
      }
      let pk = 1e-6; for (let c = 0; c < gw; c++) pk = Math.max(pk, -lo[c], hi[c]);
      return { lo, hi, pk };
    };
    cache = { gw, b: f(boom), l: f(lapela) };
    return cache;
  };

  const amostra = (x, i) => { const i0 = Math.floor(i); if (i0 < 0 || i0 + 1 >= x.length) return 0; const f = i - i0; return x[i0] + (x[i0 + 1] - x[i0]) * f; };

  const desenhar = () => {
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H || !boom) return;
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gut = Math.round(Math.max(38, Math.min(58, W * .11)));
    const gx = gut, gw = Math.floor(W - gut - 8);
    const fs = W < 460 ? 10 : 11;
    const yR = 0, hR = 22, yB = 22, hO = 52, yL = yB + hO, yBand = yL + hO, hBand = 38, yAn = yBand + hBand, hAn = 18;
    const yZH = yAn + hAn, hZH = 16, yZ1 = yZH + hZH, hZ = 54, yBr = yZ1 + hZ, hBr = 22, yZ2 = yBr + hBr;
    const tx = (i) => gx + i / n * gw;
    const w1 = peso(0), w2 = peso(1), w3 = peso(2);

    c.fillStyle = '#171717'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#191919'; c.fillRect(0, yR, W, hR);
    c.fillStyle = '#213949'; c.fillRect(0, yB, W, hO);
    c.fillStyle = '#292929'; c.fillRect(0, yL, gx, hO + hBand);
    c.fillStyle = '#292929'; c.fillRect(0, yZ1, gx, hZ); c.fillRect(0, yZ2, gx, hZ);
    c.fillStyle = '#787878'; c.fillRect(gx - 1, 0, 1, H);
    c.fillStyle = 'rgba(120,120,120,.35)'; c.fillRect(0, yL, W, 1); c.fillRect(0, yBand, W, 1);

    c.font = '500 ' + fs + 'px ' + MONO; c.textBaseline = 'middle'; c.textAlign = 'left';
    /* gutter */
    c.fillStyle = '#8dc9ea'; c.fillText(T.boom, 6, yB + hO / 2);
    c.fillStyle = '#eeeeee'; c.fillText(T.lapel, 6, yL + hO / 2);
    c.fillStyle = '#8dc9ea'; c.fillText(T.zb, 6, yZ1 + hZ / 2);
    c.fillStyle = '#eeeeee'; c.fillText(T.zl, 6, yZ2 + hZ / 2);

    /* ruler in seconds */
    c.fillStyle = '#bcbcbc';
    const dur = n / taxa;
    for (let s = 0; s <= dur; s += 2) {
      const x = Math.round(gx + s / dur * gw), big = s % 4 === 0;
      c.fillRect(Math.min(x, W - 1), hR - (big ? 7 : 4), 1, big ? 7 : 4);
      if (big && s > 0 && s < dur - 1) { c.textAlign = 'center'; c.fillText(String(s), x, hR / 2 - 3); }
    }
    c.textAlign = 'left'; c.fillText('0 ' + T.sec, gx + 4, hR / 2 - 3);
    c.textAlign = 'right'; c.fillText(dur.toFixed(1).replace('.', T.dec) + ' ' + T.sec, W - 4, hR / 2 - 3);

    /* overview of the whole take */
    const env = envelope(gw), xc = Math.round(tx(corte)) - gx;
    const onda = (e, yc, h, cor, de, ate) => {
      const k = (h / 2 - 4) / e.pk;
      for (let col = de; col < ate; col++) {
        const y0 = yc - e.hi[col] * k, y1 = yc - e.lo[col] * k;
        c.fillRect(gx + col, y0, 1, Math.max(1, y1 - y0));
      }
    };
    c.fillStyle = '#ffffff'; onda(env.b, yB + hO / 2, hO, '', 0, gw);
    c.fillStyle = rgb(corDe(parte[0])); onda(env.l, yL + hO / 2, hO, '', 0, Math.max(0, xc));
    c.fillStyle = rgb(corDe(parte[1])); onda(env.l, yL + hO / 2, hO, '', Math.max(0, xc), gw);

    /* where the close-ups are taken from */
    parte.forEach((p) => {
      const x = Math.round(tx(p.pico)) + .5;
      c.strokeStyle = 'rgba(141,201,234,.9)'; c.lineWidth = 1; c.setLineDash([2, 3]);
      c.beginPath(); c.moveTo(x, yB); c.lineTo(x, yBand); c.stroke(); c.setLineDash([]);
    });

    /* the cut: faint while the clip is one block, full once it is cut */
    const xCut = Math.round(tx(corte)) + .5;
    c.strokeStyle = 'rgba(238,238,238,' + (0.28 + 0.62 * w3) + ')'; c.lineWidth = 1; c.setLineDash([4, 3]);
    c.beginPath(); c.moveTo(xCut, hR - 2); c.lineTo(xCut, yAn); c.stroke(); c.setLineDash([]);
    if (w3 > 0.01) {
      c.globalAlpha = w3; c.fillStyle = '#eeeeee'; c.textAlign = 'center'; c.textBaseline = 'middle';
      const lw = c.measureText(T.cut).width + 10;
      const lx = Math.max(gx + lw / 2, Math.min(W - lw / 2 - 2, xCut));
      c.fillStyle = '#171717'; c.fillRect(lx - lw / 2, 3, lw, hR - 6);
      c.fillStyle = '#eeeeee'; c.fillText(T.cut, lx, hR / 2);
      c.globalAlpha = 1;
    }

    /* the band: what each part is, in words */
    const centro = [gx + (xc) / 2, gx + xc + (gw - xc) / 2];
    const rotulo = (k, texto, sub, cor, al) => {
      if (al < 0.01) return;
      c.globalAlpha = al; c.textAlign = 'center';
      c.font = '600 ' + (fs + 1) + 'px ' + MONO; c.fillStyle = cor; c.fillText(texto, centro[k], yBand + 12);
      c.font = '500 ' + (fs - 1) + 'px ' + MONO; c.fillStyle = '#bcbcbc'; c.fillText(sub, centro[k], yBand + 27);
      c.globalAlpha = 1;
    };
    parte.forEach((p, k) => {
      const dd = msDe(p.d), dir = p.d < 0 ? T.ahead : T.behind;
      rotulo(k, T.delay + ' ' + fm(dd) + ' ' + T.ms, dir, '#eeeeee', w1);
      if (alinhada(p)) rotulo(k, T.aligned, '= ' + fm(msDe(unico)) + ' ' + T.ms + ' ' + (unico < 0 ? T.later : T.earlier), rgb(AMBAR), w2);
      else rotulo(k, T.off, fm(msDe(p.d - unico)) + ' ' + T.ms + ' ' + T.apart, rgb(ALERTA), w2);
      rotulo(k, T.aligned, fm(msDe(p.d)) + ' ' + T.ms + ' ' + (p.d < 0 ? T.later : T.earlier), rgb(AMBAR), w3);
    });
    c.fillStyle = 'rgba(120,120,120,.35)'; c.fillRect(Math.round(xCut), yBand, 1, hBand);

    /* one line of what the whole figure is saying */
    c.textAlign = 'center'; c.font = '500 ' + (fs - 0.5) + 'px ' + MONO; c.fillStyle = '#bcbcbc';
    [[w1, T.s1], [w2, T.s2 + ': ' + fm(msDe(unico)) + ' ' + T.ms + ' ' + (unico < 0 ? T.later : T.earlier)], [w3, T.s3]].forEach(([al, tx2]) => {
      if (al < 0.01) return; c.globalAlpha = al; c.fillText(W < 520 && tx2.length > 34 ? tx2.split(':')[0] : tx2, gx + gw / 2, yAn + hAn / 2); c.globalAlpha = 1;
    });

    /* the close-ups: 12 ms of each part, boom above, lapel below, and the gap between a peak and its twin */
    const half = gw / 2, pw = half - 8;
    const wins = Math.round(JANELA_MS / 1000 * taxa);
    parte.forEach((p, k) => {
      const px0 = gx + k * half + (k ? 8 : 0) + (k ? 0 : 4), pwid = k ? pw : pw - 4;
      c.save(); c.beginPath(); c.rect(px0, yZ1, pwid, hZ + hBr + hZ); c.clip();
      const ini = p.pico - Math.round(wins * 0.38);
      const xs = (i) => px0 + (i - ini) / wins * pwid;
      /* header */
      c.fillStyle = '#8e8e8e'; c.font = '500 ' + (fs - 1) + 'px ' + MONO; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.restore();
      c.save();
      c.fillStyle = '#8e8e8e'; c.font = '500 ' + (fs - 1) + 'px ' + MONO; c.textAlign = 'left';
      c.fillText((pwid < 200 ? T.zoomS : T.zoom) + ' · ' + (k ? T.second : T.first), px0, yZH + hZH / 2);
      c.restore();
      c.save(); c.beginPath(); c.rect(px0, yZ1, pwid, hZ + hBr + hZ); c.clip();
      c.fillStyle = '#1b1b1b'; c.fillRect(px0, yZ1, pwid, hZ); c.fillRect(px0, yZ2, pwid, hZ);
      let mx = 1e-6;
      for (let q = 0; q < wins; q++) { mx = Math.max(mx, Math.abs(boom[ini + q]), Math.abs(lapela[ini + q + p.d] || 0)); }
      const kk = (hZ / 2 - 5) / mx;
      const linha = (fn, yc, cor, lw) => {
        c.strokeStyle = cor; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath();
        const np = Math.max(2, Math.floor(pwid));
        for (let x = 0; x <= np; x++) {
          const i = ini + x / np * wins, y = yc - fn(i) * kk;
          if (x) c.lineTo(px0 + x / np * pwid, y); else c.moveTo(px0, y);
        }
        c.stroke();
      };
      const ad = ajuste(p), cor = corDe(p);
      linha((i) => amostra(boom, i), yZ1 + hZ / 2, '#ffffff', 1.25);
      linha((i) => amostra(lapela, i + ad), yZ2 + hZ / 2, rgb(cor), 1.25);
      /* the same peak in both: where it is in the boom, and where it is in the lapel now */
      const xb = xs(p.pico), xl = xs(p.pico + p.d - ad);
      c.setLineDash([3, 3]); c.lineWidth = 1;
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(Math.round(xb) + .5, yZ1); c.lineTo(Math.round(xb) + .5, yZ2 + hZ); c.stroke();
      c.strokeStyle = rgb(cor, .95); c.beginPath(); c.moveTo(Math.round(xl) + .5, yZ1); c.lineTo(Math.round(xl) + .5, yZ2 + hZ); c.stroke();
      c.setLineDash([]);
      const res = sobra(p), ms = msDe(res);
      if (ms >= 0.05) {
        const ym = yBr + hBr / 2, a = Math.min(xb, xl), b = Math.max(xb, xl);
        c.strokeStyle = rgb(cor); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(a, ym); c.lineTo(b, ym); c.moveTo(a, ym - 4); c.lineTo(a, ym + 4); c.moveTo(b, ym - 4); c.lineTo(b, ym + 4); c.stroke();
        const txt = fm(ms) + ' ' + T.ms;
        c.font = '600 ' + (fs + 1) + 'px ' + MONO; c.fillStyle = rgb(cor); c.textAlign = 'left';
        const tw = c.measureText(txt).width;
        let lx = b + 6; if (lx + tw > px0 + pwid - 2) { lx = a - 6 - tw; }
        c.fillStyle = '#171717'; c.fillRect(lx - 2, ym - 8, tw + 4, 16);
        c.fillStyle = rgb(cor); c.fillText(txt, lx, ym);
      }
      c.restore();
    });
    c.fillStyle = 'rgba(120,120,120,.5)'; c.fillRect(Math.round(gx + half + 3), yZH, 1, H - yZH);
    c.fillStyle = 'rgba(120,120,120,.35)'; c.fillRect(0, yZ1 - 1, W, 1);
  };

  /* ---- os textos que mudam com o estado ---- */
  const estadoAlvo = () => Math.round(pos);
  const textos = () => {
    const a = parte[0], b = parte[1], ms0 = msDe(a.d), ms1 = msDe(b.d), s = msDe(unico);
    const dir = (p) => (p.d < 0 ? T.ahead2 : T.behind2);
    const aj = alinhada(a) ? 1 : 0;                      // a parte que o ajuste unico nao alcanca
    const fora = parte[aj];
    const nome = (k) => (k ? T.second : T.first);
    const sentido = unico < 0 ? T.later : T.earlier;
    const dirP = (p) => (p.d < 0 ? T.later : T.earlier);
    return PT ? [
      ['1 · Como foi gravado', 'Na ' + nome(0) + ' a lapela chega ' + fm(ms0) + ' ms ' + dir(a) + ' boom. Na ' + nome(1) + ' ela chega ' + fm(ms1) + ' ms ' + dir(b) + ' boom. O atraso mudou durante a tomada.'],
      ['2 · Um ajuste para o clip todo', 'Um ajuste só, de ' + fm(s) + ' ms ' + sentido + ', serve para a ' + nome(1 - aj) + ': ela alinha. Na ' + nome(aj) + ' as ondas continuam ' + fm(msDe(fora.d - unico)) + ' ms separadas: fora de fase.'],
      ['3 · Corte na pausa, um ajuste por trecho', 'O PhaseSlip corta o clip na pausa entre as falas (' + fm2(corte / taxa) + ' s) e dá a cada trecho o seu ajuste: ' + fm(ms0) + ' ms ' + dirP(a) + ' na primeira, ' + fm(ms1) + ' ms ' + dirP(b) + ' na segunda. Os dois trechos alinham.']
    ] : [
      ['1 · As recorded', 'In the ' + nome(0) + ' the lapel is ' + fm(ms0) + ' ms ' + dir(a) + ' the boom. In the ' + nome(1) + ' it is ' + fm(ms1) + ' ms ' + dir(b) + ' the boom. The delay changed during the take.'],
      ['2 · One shift for the whole clip', 'One shift, ' + fm(s) + ' ms ' + sentido + ', is the best fit for the whole clip. The ' + nome(1 - aj) + ' lines up. In the ' + nome(aj) + ' the waves are still ' + fm(msDe(fora.d - unico)) + ' ms apart: off phase.'],
      ['3 · Cut in a pause, one shift per piece', 'PhaseSlip cuts the clip at the pause between the lines (' + fm2(corte / taxa) + ' s) and gives each piece its own shift: ' + fm(ms0) + ' ms ' + dirP(a) + ' for the first, ' + fm(ms1) + ' ms ' + dirP(b) + ' for the second. Both pieces line up.']
    ];
  };
  const fm2 = (x) => x.toFixed(2).replace('.', T.dec);

  let ultimo = -1;
  const atualizarTextos = () => {
    const k = estadoAlvo();
    bEtapa.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
    if (k === ultimo || !boom) return;
    ultimo = k;
    const [t, corpo] = textos()[k];
    dNota.textContent = '';
    const b = document.createElement('b'); b.textContent = t;
    const sp = document.createElement('span'); sp.textContent = corpo;
    dNota.appendChild(b); dNota.appendChild(sp);
    cv.setAttribute('aria-label', (PT ? 'Boom e lapela numa tomada com duas falas. ' : 'Boom and lapel over a take with two lines. ') + t + '. ' + corpo);
  };
  const leituras = () => {
    const a = parte[0], b = parte[1], aj = alinhada(a) ? 1 : 0;
    dR[0].textContent = fm(msDe(a.d)) + ' ms ' + (a.d < 0 ? '←' : '→');
    dR[1].textContent = fm(msDe(b.d)) + ' ms ' + (b.d < 0 ? '←' : '→');
    dR[2].textContent = fm(msDe(parte[aj].d - unico)) + ' ms';
    dR[3].textContent = fm2(corte / taxa) + ' ' + T.sec;
  };

  /* ---- a animacao ---- */
  let anim = 0, tocando = false, espera = 0;
  const parar = () => { cancelAnimationFrame(anim); clearTimeout(espera); tocando = false; rotulo(); };
  const rotulo = () => {
    bPlay.textContent = tocando ? T.pause : T.play;
    bPlay.setAttribute('aria-pressed', String(tocando));
  };
  const redesenhar = () => { desenhar(); atualizarTextos(); };
  const ir = (alvo, dur, depois) => {
    cancelAnimationFrame(anim);
    if (REDUZIDO || dur <= 0) { pos = alvo; redesenhar(); if (depois) depois(); return; }
    const de = pos, t0 = performance.now(), d = Math.max(250, dur * Math.abs(alvo - de));
    const passo = (agora) => {
      const k = Math.min(1, (agora - t0) / d), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      pos = de + (alvo - de) * e; redesenhar();
      if (k < 1) anim = requestAnimationFrame(passo); else if (depois) depois();
    };
    anim = requestAnimationFrame(passo);
  };
  const seguir = () => {
    if (!tocando) return;
    const k = Math.round(pos);
    if (k >= 2) { tocando = false; rotulo(); return; }
    espera = setTimeout(() => ir(k + 1, 1100, seguir), 2200);
  };
  const tocar = () => { tocando = true; rotulo(); if (pos >= 1.999) pos = 0; redesenhar(); seguir(); };
  let mexeu = false;
  [bPlay, bRe, ...bEtapa].forEach((b) => b.addEventListener('click', () => { mexeu = true; }, true));
  bPlay.addEventListener('click', () => { if (tocando) parar(); else tocar(); });
  bRe.addEventListener('click', () => {
    parar(); pos = 0; redesenhar();
    if (!REDUZIDO) tocar();
  });
  bEtapa.forEach((b, k) => b.addEventListener('click', () => { parar(); ir(k, 1100); }));

  /* ---- os arquivos ---- */
  const carregar = async () => {
    try {
      const [r1, r2] = await Promise.all([fetch(BASE + 'demo-audio/aguas_boom.wav'), fetch(BASE + 'demo-audio/demo_boom.wav')]);
      if (!r1.ok || !r2.ok) throw new Error('o audio nao respondeu');
      const [a1, a2] = await Promise.all([r1.arrayBuffer(), r2.arrayBuffer()]);
      const w1 = lerWav(a1), w2 = lerWav(a2);
      if (w1.taxa !== w2.taxa) throw new Error('taxas diferentes');
      taxa = w1.taxa; boom = juntar(w1.x, w2.x); lapela = lapelaDe(w1.x, w2.x); n = boom.length;
      medir();
      leituras();
      bPlay.disabled = REDUZIDO; bRe.disabled = false;
      if (REDUZIDO) bPlay.hidden = true;
      ultimo = -1; redesenhar();
      if (!REDUZIDO && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => {
          if (es.some((e) => e.isIntersecting) && !mexeu && !tocando && pos === 0) { io.disconnect(); espera = setTimeout(() => { if (!mexeu) tocar(); }, 600); }
        }, { threshold: 0.6 });
        io.observe(cv);
      }
    } catch (e) {
      bPlay.disabled = true; bRe.disabled = true;
    }
  };
  carregar();

  let rz = 0;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(desenhar, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(desenhar);
})();
