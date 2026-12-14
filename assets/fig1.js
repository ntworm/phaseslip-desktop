/* FIG. 1: drawn and played from the two WAV files of demo-audio/. The slip, polarity, correlations and sum level come from demo-audio/aguas_medida.json. */
(() => {
  'use strict';
  const MONO = '"IBM Plex Mono", ui-monospace, "Cascadia Mono", Consolas, monospace';
  const BASE = document.documentElement.dataset.base || '';
  const PT = document.documentElement.lang.indexOf('pt') === 0;
  const ARQ_BOOM = BASE + 'demo-audio/aguas_boom.wav';
  const ARQ_LAPELA = BASE + 'demo-audio/aguas_lapela.wav';
  const ARQ_MEDIDA = BASE + 'demo-audio/aguas_medida.json';
  const JANELA = 1200;   // amostras desenhadas na figura
  const FOLGA = 300;     // amostras antes do pico do boom

  const cv = document.getElementById('fig1');
  const bOrig = document.getElementById('f1-orig');
  const bAlin = document.getElementById('f1-alin');
  const bPlay = document.getElementById('f1-play');
  const dSlip = document.getElementById('f1-slip');
  const dPol = document.getElementById('f1-pol');
  const dR = document.getElementById('f1-r');
  const dDb = document.getElementById('f1-db');

  let boom = null;      // amostras do boom
  let lapela = null;    // amostras da lapela
  let taxa = 48000;     // taxa dos arquivos
  let s = 0;            // atraso em amostras
  let p = 1;            // polaridade
  let r0 = 0;           // correlacao das faixas como gravadas
  let r1 = 0;           // correlacao com a lapela alinhada
  let db = 0;           // ganho da soma em dB
  let inicio = 0;       // primeira amostra da janela desenhada
  let picoLapela = 0;   // pico da lapela dentro da janela
  let picos = { boom: 1, lapela: 1, soma: 1 };

  const sinal = (v, d) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(d);

  /* O WAV: os chunks do RIFF sao percorridos um a um; as amostras vem do chunk 'data'. */
  const lerWav = (buffer) => {
    const dv = new DataView(buffer);
    const marca = (o) => String.fromCharCode(dv.getUint8(o), dv.getUint8(o + 1), dv.getUint8(o + 2), dv.getUint8(o + 3));
    if (dv.byteLength < 44 || marca(0) !== 'RIFF' || marca(8) !== 'WAVE') throw new Error('nao e um WAV');
    let pos = 12, leito = 0, canais = 0, bits = 0, dados = -1, tamanho = 0;
    while (pos + 8 <= dv.byteLength) {
      const id = marca(pos), n = dv.getUint32(pos + 4, true), corpo = pos + 8;
      if (id === 'fmt ' && n >= 16) {
        canais = dv.getUint16(corpo + 2, true);
        leito = dv.getUint32(corpo + 4, true);
        bits = dv.getUint16(corpo + 14, true);
      } else if (id === 'data') {
        dados = corpo;
        tamanho = Math.min(n, dv.byteLength - corpo);
      }
      pos = corpo + n + (n % 2);
    }
    if (!leito || canais !== 1 || bits !== 16 || dados < 0) throw new Error('sem PCM mono de 16 bits');
    const n = Math.floor(tamanho / 2);
    const amostras = new Float32Array(n);
    for (let i = 0; i < n; i++) amostras[i] = dv.getInt16(dados + i * 2, true) / 32768;
    return { taxa: leito, amostras: amostras };
  };

  /* A amostra em uma posicao fracionaria; fora do arquivo, zero. */
  const amostra = (buf, i) => {
    const i0 = Math.floor(i);
    if (i0 < 0 || i0 >= buf.length) return 0;
    const f = i - i0, a = buf[i0];
    const b = (i0 + 1 < buf.length) ? buf[i0 + 1] : 0;
    return a + (b - a) * f;
  };

  /* A janela desenhada: 1200 amostras a partir de 300 antes do pico do boom. */
  const preparar = () => {
    const n = boom.length;
    let pico = 0, iPico = 0;
    for (let i = 0; i < n; i++) { const v = Math.abs(boom[i]); if (v > pico) { pico = v; iPico = i; } }
    inicio = Math.max(0, Math.min(iPico - FOLGA, n - JANELA));
    let pb = 0, pl = 0, ps = 0;
    picoLapela = inicio;
    for (let i = inicio; i < inicio + JANELA; i++) {
      const a = Math.abs(boom[i]), l = Math.abs(lapela[i]);
      if (a > pb) pb = a;
      if (l > pl) { pl = l; picoLapela = i; }
      const j = i + s;
      const s1 = Math.abs(boom[i] + ((j >= 0 && j < n) ? p * lapela[j] : 0));
      const s0 = Math.abs(boom[i] + lapela[i]);
      if (s1 > ps) ps = s1;
      if (s0 > ps) ps = s0;
    }
    picos = { boom: pb, lapela: pl, soma: ps };
  };

  /* As tres faixas (boom, lapela, soma) num retangulo de um contexto ja pronto. */
  const plota = (c, X, Y, W, H, t, o) => {
    o = o || {};
    const k = o.escala || 1;
    c.save(); c.translate(X, Y); c.beginPath(); c.rect(0, 0, W, H); c.clip();
    const gut = o.rotulos === false ? 0 : Math.max(44 * k, Math.min(66 * k, W * .13));
    const rul = o.regua === false ? 0 : 22 * k;
    const fs = Math.max(9, Math.min(11, W / 48)) * k;
    const x0 = gut, w = W - gut, hh = H - rul;
    const l1 = Math.round(hh * .27), l2 = l1, l3 = hh - l1 - l2;
    const sc = Math.min((l1 / 2 - 5 * k) / picos.boom, (l2 / 2 - 5 * k) / picos.lapela, (l3 / 2 - 6 * k) / picos.soma);
    c.fillStyle = '#171717'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#213949'; c.fillRect(0, rul, W, l1);
    if (gut) { c.fillStyle = '#292929'; c.fillRect(0, rul + l1, gut, l2 + l3); }
    c.font = '500 ' + fs + 'px ' + MONO; c.textBaseline = 'middle'; c.textAlign = 'left';
    if (rul) {
      c.fillStyle = '#191919'; c.fillRect(0, 0, W, rul);
      c.fillStyle = '#bcbcbc';
      for (let n = 0; n <= JANELA; n += 100) {
        const x = Math.round(x0 + n / JANELA * w), big = n % 200 === 0;
        c.fillRect(Math.min(x, W - k), rul - (big ? 7 : 4) * k, k, (big ? 7 : 4) * k);
        if (big && n < JANELA) c.fillText(n ? String(n) : '0 smp', x + 4 * k, rul / 2 - k);
      }
    }
    c.fillStyle = 'rgba(120,120,120,.35)'; c.fillRect(0, rul + l1, W, k); c.fillRect(0, rul + l1 + l2, W, k);
    if (gut) {
      c.fillStyle = '#787878'; c.fillRect(gut - k, 0, k, H);
      c.fillStyle = '#8dc9ea'; c.fillText('BOOM', 8 * k, rul + l1 / 2);
      c.fillStyle = '#eeeeee'; c.fillText(PT ? 'LAPELA' : 'LAPEL', 8 * k, rul + l1 + l2 / 2); c.fillText(PT ? 'SOMA' : 'SUM', 8 * k, rul + l1 + l2 + l3 / 2);
    }
    const pol = t < .5 ? 1 : p, desl = s * t;
    const linha = (fn, yc, cor, lw) => {
      c.strokeStyle = cor; c.lineWidth = lw * k; c.lineJoin = 'round'; c.beginPath();
      for (let x = 0; x <= w; x++) {
        const y = yc - fn(inicio + x / w * JANELA) * sc;
        if (x) c.lineTo(x0 + x, y); else c.moveTo(x0 + x, y);
      }
      c.stroke();
    };
    const y1 = rul + l1 / 2, y2 = rul + l1 + l2 / 2, y3 = rul + l1 + l2 + l3 / 2;
    c.save(); c.beginPath(); c.rect(x0, rul, w, hh); c.clip();
    linha((i) => amostra(boom, i), y1, '#ffffff', 1.25);
    if (t > 0) linha((i) => amostra(lapela, i), y2, 'rgba(255,255,255,.3)', 1);
    linha((i) => pol * amostra(lapela, i + desl), y2, t > 0 ? '#ffa133' : '#ffffff', 1.25);
    c.fillStyle = '#e4e4e4'; c.beginPath(); c.moveTo(x0, y3);
    for (let x = 0; x <= w; x++) {
      const i = inicio + x / w * JANELA;
      c.lineTo(x0 + x, y3 - (amostra(boom, i) + pol * amostra(lapela, i + desl)) * sc);
    }
    c.lineTo(x0 + w, y3); c.closePath(); c.fill();
    c.restore();
    if (t < .02 && o.cota !== false) {
      const xa = x0 + (picoLapela - inicio) / JANELA * w;
      const xb = x0 + (picoLapela - s - inicio) / JANELA * w;
      const yt = rul + l1 + 9 * k;
      c.fillStyle = '#ffa133';
      c.fillRect(Math.round(xa), rul + 3 * k, k, l1 + l2 - 6 * k);
      c.fillRect(Math.round(xb), rul + l1 + 3 * k, k, l2 - 6 * k);
      c.fillRect(Math.round(Math.min(xa, xb)), yt, Math.round(Math.abs(xb - xa)), k);
      c.fillText(sinal(s, 0) + ' smp', Math.min(Math.max(xa, xb) + 6 * k, W - 60 * k), yt);
    }
    c.restore();
  };

  const desenhar = (t) => {
    const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H || !boom) return;
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    plota(c, 0, 0, W, H, t, {});
  };

  /* As quatro leituras: o ajuste medido, a polaridade, a correlacao e o nivel da soma. */
  let tAtual = 1, anim = 0, alvo = 1;
  const leituras = (al) => {
    dSlip.textContent = al ? sinal(s, 0) + ' smp' : '0 smp';
    dPol.textContent = (al && p < 0) ? (PT ? 'Ø invertido' : 'Ø inverted') : 'Ø normal';
    dR.textContent = al ? sinal(r0, 2) + ' → ' + sinal(r1, 2) : sinal(r0, 2);
    dDb.textContent = al ? sinal(db, 1) + ' dB' : '0.0 dB';
    bOrig.setAttribute('aria-pressed', String(!al));
    bAlin.setAttribute('aria-pressed', String(!!al));
  };

  /* O som: a soma das duas faixas, tocada uma vez do inicio ao fim. */
  let ctx = null, fonte = null, tocando = false, offset = 0, inicioTocando = 0;
  const duracao = () => (boom ? boom.length / taxa : 0);
  const rotuloPlay = () => {
    bPlay.textContent = tocando ? 'Pause' : '▶ Play';
    bPlay.setAttribute('aria-pressed', String(tocando));
  };
  const parar = () => {
    if (fonte) { const f = fonte; fonte = null; f.onended = null; try { f.stop(); } catch (e) { /* ja parado */ } }
    tocando = false;
  };
  const bufferSoma = (al) => {
    const n = boom.length;
    const buf = ctx.createBuffer(1, n, taxa);
    const saida = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const j = i + s;
      const l = al ? ((j < 0 || j >= n) ? 0 : p * lapela[j]) : lapela[i];
      saida[i] = boom[i] + l;
    }
    return buf;
  };
  const comecar = (de) => {
    parar();
    const buf = bufferSoma(alvo === 1);
    fonte = ctx.createBufferSource();
    fonte.buffer = buf;
    fonte.connect(ctx.destination);
    fonte.onended = () => { fonte = null; tocando = false; offset = 0; rotuloPlay(); };
    offset = de; inicioTocando = ctx.currentTime;
    fonte.start(0, de);
    tocando = true;
    rotuloPlay();
  };
  bPlay.addEventListener('click', () => {
    if (!boom) return;
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    if (tocando) { offset = offset + ctx.currentTime - inicioTocando; parar(); rotuloPlay(); }
    else { comecar(offset >= duracao() ? 0 : offset); }
  });

  /* Original / Aligned: a mudanca desliza em 380 ms, ou e imediata com movimento reduzido. */
  const ir = (novo) => {
    alvo = novo;
    leituras(novo === 1);
    if (tocando) comecar(offset + ctx.currentTime - inicioTocando);
    cancelAnimationFrame(anim);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { tAtual = novo; desenhar(tAtual); return; }
    const de = tAtual, t0 = performance.now(), dur = 380;
    const passo = (agora) => {
      const k = Math.min(1, (agora - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      tAtual = de + (novo - de) * e;
      desenhar(tAtual);
      if (k < 1) anim = requestAnimationFrame(passo);
    };
    anim = requestAnimationFrame(passo);
  };
  bOrig.addEventListener('click', () => ir(0));
  bAlin.addEventListener('click', () => ir(1));

  /* Os tres arquivos: sem eles as leituras ficam no travessao e o botao de tocar, desligado. */
  const carregar = async () => {
    try {
      const [rb, rl, rm] = await Promise.all([fetch(ARQ_BOOM), fetch(ARQ_LAPELA), fetch(ARQ_MEDIDA)]);
      if (!rb.ok || !rl.ok || !rm.ok) throw new Error('o audio nao respondeu');
      const [ab, al, am] = await Promise.all([rb.arrayBuffer(), rl.arrayBuffer(), rm.json()]);
      const wb = lerWav(ab), wl = lerWav(al);
      if (wb.taxa !== wl.taxa) throw new Error('taxas diferentes');
      boom = wb.amostras; lapela = wl.amostras; taxa = wb.taxa;
      const khz = String(taxa / 1000);
      const titulo = document.getElementById('f1-titulo');
      titulo.textContent = titulo.textContent.replace(/(\d+(?:\.\d+)?)(\s*kHz)$/, (m, n, s) => khz + s);
      s = am.slip; p = am.inverter ? -1 : 1; r0 = am.r_antes; r1 = am.r_depois; db = am.nivel_db;
      preparar();
      bPlay.disabled = false;
      leituras(alvo === 1);
      desenhar(tAtual);
    } catch (e) {
      bPlay.disabled = true;
    }
  };
  carregar();

  let rz = 0;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => desenhar(tAtual), 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => desenhar(tAtual));
})();
