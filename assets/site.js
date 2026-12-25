/* The landing's own script: the workflow tabs and the pointer that drives the app running in the page.
   The app is in demo/ (see tools/build_demo.mjs). A step of a workflow is a short script: a simulated
   pointer travels to a control of the app, an amber frame marks it, a ring shows the press, and the
   app reacts because the press is a real click on its own button. The caption under the window says what
   the person does and what the program does in each step. */
(() => {
  'use strict';
  const PT = document.documentElement.lang.indexOf('pt') === 0;
  const BASE = document.documentElement.dataset.base || '';
  const LANG = PT ? 'pt' : 'en';

  const TEXTO = {
    en: {
      voltar: 'Back', rodar: 'Play', pausar: 'Pause', preparando: 'Preparing step {i}…', avancar: 'Next step', reiniciar: 'Start over', controles: 'Demo controls',
      passo: 'STEP {i} OF {n}', voce: 'You', prog: 'PhaseSlip',
      titulos: { faixas: 'PhaseSlip, over your session', aaf: 'PhaseSlip', lote: 'PhaseSlip · Batch' },
      aviso_lote: 'Demonstration: LUNA is not running here. This is the Add On’s own Batch screen over a made-up set of tracks, and the numbers in the report are not measured.',
      wf: {
        faixas: {
          nome: 'On the tracks', onde: 'LUNA · Live · Standalone',
          passos: [
            ['Select the clips', 'Drag over the clips of the passage, across two or more tracks.', 'Nothing is measured yet. The selection is the DAW’s: the selected clips are the ones PhaseSlip reads. One of them is the reference.'],
            ['Align', 'In LUNA, press Analyze selection. In Live, right-click the selection and choose Align phase.', 'PhaseSlip reads the selected clips, measures each one against the reference and opens the panel with the result.'],
            ['Review', 'Press Review. Play Original and Aligned to compare, then Accept each segment marked for review.', 'The segments the engine is sure of come marked already. The ones in doubt wait for your decision.'],
            ['Apply', 'Press Apply.', 'PhaseSlip writes the marked segments to the session. In LUNA one Undo reverts the whole Apply.'],
          ],
        },
        aaf: {
          nome: 'A whole session', onde: 'Standalone · AAF (LUNA and Live: Batch on all tracks)',
          passos: [
            ['Open the AAF', 'Press the open button and choose the AAF exported from your DAW or editor, with embedded WAV or linked mono files.', 'The app lists the tracks and clips of the session. Here it opens a made-up session.'],
            ['Suggest', 'Press Suggest.', 'PhaseSlip measures every clip of the other tracks against the reference track and lists what it found in the report.'],
            ['Align', 'Press Align.', 'The suggestions that are ready are applied. What is in doubt stays in the report.'],
            ['Review', 'Press Review on a clip in doubt. Listen, accept or leave it, then Apply.', 'The same panel as in the other workflows opens on that clip.'],
            ['Save', 'Press Save aligned AAF.', 'A new file is written next to the original, with _phaseslip in the name. The original stays as it was. Here nothing is written to disk.'],
          ],
        },
        lote: {
          nome: 'Batch', onde: 'LUNA · Live · Standalone',
          passos: [
            ['Choose the tracks', 'Press Batch, then choose the scope: all tracks, a folder, the tracks selected in LUNA, or tick the tracks in the list.', 'The list shows each audio track and how many clips it has. Here one track is unticked.'],
            ['Choose the reference', 'Open the Reference menu and choose the track every other one is measured against.', 'The menu starts on the track named boom, overhead, kick or snare, when there is one. The Align button counts the clips that will be measured.'],
            ['Align', 'Press the Align button.', 'LUNA renders the tracks in one pass, then PhaseSlip measures each clip and applies the adjustments that are ready. A bar shows the progress.'],
            ['Read the report', 'Read the report. Open Needs review to see what was not moved. Review opens the panel on a clip.', 'The report says how many tracks were moved, how many were already in phase, and which ones wait for you. What PhaseSlip is unsure of is not moved.'],
          ],
        },
      },
    },
    pt: {
      voltar: 'Voltar', rodar: 'Rodar', pausar: 'Pausar', preparando: 'Preparando o passo {i}…', avancar: 'Próximo passo', reiniciar: 'Recomeçar', controles: 'Controles da demonstração',
      passo: 'PASSO {i} DE {n}', voce: 'Você', prog: 'PhaseSlip',
      titulos: { faixas: 'PhaseSlip, sobre a sua sessão', aaf: 'PhaseSlip', lote: 'PhaseSlip · Lote' },
      aviso_lote: 'Demonstração: o LUNA não está rodando aqui. Esta é a tela do Lote do próprio Add On sobre um conjunto de faixas inventado, e os números do relatório não são medidos.',
      wf: {
        faixas: {
          nome: 'Nas faixas', onde: 'LUNA · Live · Standalone',
          passos: [
            ['Selecione os clips', 'Arraste sobre os clips do trecho, em duas ou mais faixas.', 'Nada é medido ainda. A seleção é a do DAW: os clips selecionados são os que o PhaseSlip lê. Um deles é a referência.'],
            ['Alinhe', 'No LUNA, aperte Analisar seleção. No Live, clique com o botão direito na seleção e escolha Alinhar fase.', 'O PhaseSlip lê os clips selecionados, mede cada um contra a referência e abre o painel com o resultado.'],
            ['Revise', 'Aperte Revisar. Toque Original e Alinhado para comparar e então Aceite cada trecho marcado para revisão.', 'Os trechos de que o motor tem certeza já vêm marcados. Os que ficaram em dúvida esperam a sua decisão.'],
            ['Aplique', 'Aperte Aplicar.', 'O PhaseSlip grava os trechos marcados na sessão. No LUNA um Desfazer volta o Aplicar inteiro.'],
          ],
        },
        aaf: {
          nome: 'A sessão inteira', onde: 'Standalone · AAF (LUNA e Live: Lote em todas as faixas)',
          passos: [
            ['Abra o AAF', 'Aperte o botão de abrir e escolha o AAF exportado da sua DAW ou editor, com WAV embutido ou arquivos mono ligados.', 'O app lista as faixas e os clips da sessão. Aqui ele abre uma sessão inventada.'],
            ['Sugira', 'Aperte Sugerir.', 'O PhaseSlip mede cada clip das outras faixas contra a faixa de referência e lista no relatório o que achou.'],
            ['Alinhe', 'Aperte Alinhar.', 'As sugestões que estão prontas são aplicadas. O que ficou em dúvida continua no relatório.'],
            ['Revise', 'Aperte Revisar num clip em dúvida. Ouça, aceite ou deixe como está, e então Aplique.', 'O mesmo painel dos outros fluxos abre naquele clip.'],
            ['Salve', 'Aperte Salvar AAF alinhado.', 'Um arquivo novo é gravado ao lado do original, com _phaseslip no nome. O original fica como estava. Aqui nada é gravado no disco.'],
          ],
        },
        lote: {
          nome: 'Lote', onde: 'LUNA · Live · Standalone',
          passos: [
            ['Escolha as faixas', 'Aperte Lote e escolha o alcance: todas as faixas, uma pasta, as selecionadas no LUNA, ou marque as faixas na lista.', 'A lista mostra cada faixa de áudio e quantos clips ela tem. Aqui uma faixa é desmarcada.'],
            ['Escolha a referência', 'Abra o menu Referência e escolha a faixa contra a qual todas as outras são medidas.', 'O menu começa na faixa chamada boom, overhead, kick ou snare, quando existe. O botão Alinhar conta os clips que serão medidos.'],
            ['Alinhe', 'Aperte o botão Alinhar.', 'O LUNA renderiza as faixas de uma vez, e então o PhaseSlip mede cada clip e aplica os ajustes que estão prontos. Uma barra mostra o andamento.'],
            ['Leia o relatório', 'Leia o relatório. Abra A revisar para ver o que não foi movido. O Revisar abre o painel naquele clip.', 'O relatório diz quantas faixas foram movidas, quantas já estavam em fase e quais esperam por você. O que o PhaseSlip não tem certeza não é movido.'],
          ],
        },
      },
    },
  }[LANG];

  const raiz = document.getElementById('demo');
  if (!raiz) return;
  const caixa = raiz.querySelector('.palco-caixa');
  const lista = raiz.querySelector('.steps');
  const titulo = raiz.querySelector('.palco-titulo');
  const leitura = raiz.querySelector('.palco-leitura');
  const b_rodar = raiz.querySelector('[data-ctl="rodar"]');
  const b_voltar = raiz.querySelector('[data-ctl="voltar"]');
  const b_avancar = raiz.querySelector('[data-ctl="avancar"]');
  const b_reiniciar = raiz.querySelector('[data-ctl="reiniciar"]');
  const botoes_wf = [...raiz.querySelectorAll('.wfs button')];
  const leg = {
    n: raiz.querySelector('.leg-n'), nome: raiz.querySelector('.leg-nome'),
    voce: raiz.querySelector('.leg-voce .leg-t'), prog: raiz.querySelector('.leg-prog .leg-t'),
    r_voce: raiz.querySelector('.leg-voce .leg-r'), r_prog: raiz.querySelector('.leg-prog .leg-r'),
    aviso: raiz.querySelector('.leg-aviso'),
  };
  raiz.querySelector('.pl-rot-t').textContent = TEXTO.controles;
  raiz.querySelector('.ctl-botoes').setAttribute('aria-label', TEXTO.controles);
  leg.r_voce.textContent = TEXTO.voce;
  leg.r_prog.textContent = TEXTO.prog;
  leg.aviso.textContent = TEXTO.aviso_lote;

  const PALCOS = {
    faixas: 'demo/palco.html?cena=tomada',
    aaf: 'demo/app.html?cena=tomada',
    lote: 'demo/lote.html?x=1',
  };

  let wf = 'faixas';       // the workflow on the stage
  let quadro = null;       // the stage's iframe
  let visto = {};          // the last state the stage sent
  let feitos = 0;          // how many steps are done
  let agora = 0;           // the step on show: the one that is playing, or the last one that played
  let rodada = 0;          // a new run cancels the one before
  let ocupado = false;     // a run is on, playing or paused
  let pausado = false;     // the run is held where it is
  let rapido = false;      // setting up the steps before the one asked for, under the cover, without the pointer
  let sujo = false;        // the stage is in the middle of a step, or the visitor used it: it has to be loaded again

  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  /* Holds a run while it is paused. False when a newer run began. */
  const seguir = async (minha) => {
    while (pausado && minha === rodada) await dormir(60);
    return minha === rodada;
  };
  /* A wait that stops counting while the run is paused. */
  const espera = async (ms) => {
    const minha = rodada;
    let falta = rapido ? Math.min(ms, 40) : ms;
    while (falta > 0 && await seguir(minha)) {
      const t0 = performance.now();
      await dormir(Math.min(falta, 60));
      falta -= performance.now() - t0;
    }
    await seguir(minha);
  };
  const mandar = (msg) => quadro && quadro.contentWindow && quadro.contentWindow.postMessage(msg, '*');

  /* ---------------------------------------------------------------- the pointer */
  const CALMO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dedo = null, moldura = null, anel = null, pos = null;

  /* Where a control is, in the stage's own box. The control is looked up in the stage's document (and in
     the panel's frame inside it). Where the page cannot read the stage (opened from a file), null. */
  const escala = () => {
    const z = caixa.offsetWidth ? caixa.getBoundingClientRect().width / caixa.offsetWidth : 1;
    return quadro.getBoundingClientRect().width / quadro.offsetWidth / z;
  };
  const achar = (msg) => {
    try {
      const doc = quadro.contentDocument;
      if (!doc) return null;
      let el = null, dx = 0, dy = 0;
      if (msg.palco === 'apertar') el = doc.querySelector(msg.seletor);
      else if (msg.palco === 'clicar') {
        for (const f of doc.querySelectorAll('iframe')) {
          const d = f.contentDocument, r = f.getBoundingClientRect();
          if (!d || f.hidden || r.width === 0) continue;
          el = d.getElementById(msg.id);
          if (el) { dx = r.left; dy = r.top; break; }
        }
      }
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
      const k = escala();
      return { x: (r.left + dx) * k, y: (r.top + dy) * k, w: r.width * k, h: r.height * k };
    } catch (erro) { return null; }
  };

  const por_dedo = () => {
    if (dedo && dedo.isConnected) return;
    dedo = document.createElement('span');
    dedo.className = 'dedo';
    dedo.setAttribute('aria-hidden', 'true');
    dedo.innerHTML = '<svg viewBox="0 0 22 22"><path d="M3 2v17l4.6-4.3 3 6.7 2.7-1.2-3-6.6 6.3-.3z"/></svg>';
    moldura = document.createElement('span');
    moldura.className = 'dedo-alvo';
    moldura.setAttribute('aria-hidden', 'true');
    anel = document.createElement('span');
    anel.className = 'anel';
    anel.setAttribute('aria-hidden', 'true');
    caixa.append(moldura, anel, dedo);
    pos = null;
  };
  const tirar_dedo = () => {
    if (dedo) dedo.classList.remove('on', 'aperta');
    if (moldura) moldura.classList.remove('on');
  };
  const colocar = (x, y) => { dedo.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; pos = { x, y }; };

  /* The pointer travels along a curve (a quadratic one, bent to a side), slowly at both ends. */
  const mover = (x, y, quadros) => new Promise((fim) => {
    const minha = rodada;
    if (rapido || CALMO || !pos) { colocar(x, y); fim(); return; }
    const a = pos, d = Math.hypot(x - a.x, y - a.y);
    const dur = Math.max(380, Math.min(1000, 260 + d * 1.1));
    const c = { x: (a.x + x) / 2 + (y - a.y) * 0.16, y: (a.y + y) / 2 - (x - a.x) * 0.16 };
    let andou = 0, antes = performance.now();
    const passo = (t) => {
      if (minha !== rodada) { fim(); return; }
      if (!pausado) andou += Math.max(0, t - antes);
      antes = t;
      if (pausado) { requestAnimationFrame(passo); return; }
      const u = Math.min(1, andou / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const px = (1 - e) * (1 - e) * a.x + 2 * (1 - e) * e * c.x + e * e * x;
      const py = (1 - e) * (1 - e) * a.y + 2 * (1 - e) * e * c.y + e * e * y;
      colocar(px, py);
      if (quadros) quadros(px, py, u);
      if (u < 1) requestAnimationFrame(passo); else fim();
    };
    requestAnimationFrame(passo);
  });
  const clique = async () => {
    if (rapido) return;
    dedo.classList.add('aperta');
    anel.style.translate = pos.x.toFixed(1) + 'px ' + pos.y.toFixed(1) + 'px';
    anel.classList.remove('vai'); void anel.offsetWidth; anel.classList.add('vai');
    await espera(170);
    dedo.classList.remove('aperta');
  };
  const aparecer = (x, y) => {
    /* The first move of a run starts at the lower left of the stage, so the pointer comes from somewhere. */
    if (!pos) { colocar(28, Math.max(60, caixa.clientHeight - 40)); }
    dedo.classList.add('on');
  };
  const ir_ao_alvo = async (alvo, minha) => {
    const x = alvo.x + alvo.w / 2, y = alvo.y + alvo.h / 2;
    if (moldura) moldura.classList.remove('on');
    aparecer(x, y);
    await mover(x, y);
    return minha === rodada;
  };
  const enquadrar = async (alvo) => {
    if (rapido) return;
    moldura.style.transform = 'translate(' + Math.round(alvo.x) + 'px,' + Math.round(alvo.y) + 'px)';
    moldura.style.width = Math.round(alvo.w) + 'px';
    moldura.style.height = Math.round(alvo.h) + 'px';
    moldura.classList.remove('bate'); void moldura.offsetWidth;
    moldura.classList.add('on', 'bate');
    await espera(CALMO ? 500 : 420);
  };

  /* Points at a control, frames it, and presses it. `so_apontar` stops before the press. */
  const acionar = async (msg, minha, so_apontar) => {
    if (!await seguir(minha)) return;
    if (rapido) { if (!so_apontar) mandar(msg); return; }
    const alvo = achar(msg);
    if (alvo && minha === rodada) {
      por_dedo();
      if (!await ir_ao_alvo(alvo, minha)) return;
      await enquadrar(alvo);
      if (minha !== rodada) return;
      if (!so_apontar) await clique();
      setTimeout(() => { if (moldura && minha === rodada) moldura.classList.remove('on'); }, 700);
    }
    if (minha === rodada && !so_apontar) mandar(msg);
  };

  /* A drag over the DAW's clips: the pointer presses at one corner of the passage and goes to the other,
     and the stage draws the marquee and selects what it crosses. The corners come from the stage. */
  const arrastar = async (minha) => {
    if (!await seguir(minha)) return false;
    const g = visto.geom;
    if (!g || !g.length) return false;
    const x0 = Math.min(...g.map((c) => c.x)) - 10, y0 = Math.min(...g.map((c) => c.y)) - 6;
    const x1 = Math.max(...g.map((c) => c.x + c.w)) + 10, y1 = Math.max(...g.map((c) => c.y + c.h)) + 6;
    if (rapido || !quadro.contentDocument) { mandar({ palco: 'arrastar', de: { x: x0, y: y0 }, ate: { x: x1, y: y1 } }); mandar({ palco: 'soltar' }); return true; }
    const k = escala();
    por_dedo();
    aparecer(0, 0);
    await mover(x0 * k, y0 * k);
    if (minha !== rodada) return false;
    dedo.classList.add('aperta');
    await espera(180);
    if (minha !== rodada) return false;
    await mover(x1 * k, y1 * k, (px, py) => {
      mandar({ palco: 'arrastar', de: { x: x0, y: y0 }, ate: { x: px / k, y: py / k } });
    });
    if (minha !== rodada) return false;
    mandar({ palco: 'arrastar', de: { x: x0, y: y0 }, ate: { x: x1, y: y1 } });
    await espera(260);
    if (minha !== rodada) return false;
    dedo.classList.remove('aperta');
    mandar({ palco: 'soltar' });
    await espera(500);
    return minha === rodada;
  };

  /* Waits until the stage's state passes the test. False on timeout or when a newer run began. The time
     paused does not count, and a state that arrives during a pause is only taken after it. */
  const ate = async (teste, minha, prazo = 30000) => {
    let falta = prazo;
    while (falta > 0) {
      if (!await seguir(minha)) return false;
      if (teste(visto)) return true;
      const t0 = performance.now();
      await dormir(rapido ? 25 : 80);
      if (!pausado) falta -= performance.now() - t0;
    }
    return false;
  };

  const p = (v) => v.painel || {};
  const visivel = (v, id) => !!p(v)[id] && !p(v)[id].oculto && !p(v)[id].desligado;
  const painel_pronto = (v) => !!v.painel && !p(v).lendo && !!p(v).tudo;
  const aplica_algo = (v) => visivel(v, 'tudo') && /[1-9]/.test(p(v).tudo.texto);

  /* Opens Review, listens to both versions, then accepts each segment under review, slowly enough to be read. */
  const aceitar_tudo = async (minha) => {
    if (visivel(visto, 'ir-revisao')) { await acionar({ palco: 'clicar', id: 'ir-revisao' }, minha); await espera(900); }
    if (visivel(visto, 'original')) {
      await acionar({ palco: 'clicar', id: 'original' }, minha); await espera(1100);
      await acionar({ palco: 'clicar', id: 'ab' }, minha); await espera(900);
    }
    for (let i = 0; i < 8 && minha === rodada && visivel(visto, 'aceitar'); i += 1) {
      await espera(1100);
      const antes = JSON.stringify([p(visto).selo, p(visto).frase, p(visto).tudo]);
      await acionar({ palco: 'clicar', id: 'aceitar' }, minha);
      await ate((v) => JSON.stringify([p(v).selo, p(v).frase, p(v).tudo]) !== antes, minha, 3000);
    }
  };

  const PASSOS = {
    faixas: [
      async (minha) => {
        if (!await ate((v) => v.fase === 'parado' && v.geom && v.geom.length > 0, minha, 8000)) return false;
        if (!await arrastar(minha)) return false;
        return ate((v) => (v.selecionados || 0) > 1, minha, 4000);
      },
      async (minha) => {
        await acionar({ palco: 'apertar', seletor: '#analisar' }, minha);
        return ate((v) => v.fase === 'painel' && painel_pronto(v), minha);
      },
      async (minha) => { await aceitar_tudo(minha); return minha === rodada; },
      async (minha) => {
        if (!aplica_algo(visto)) return true;
        const antes = visto.aplicados || 0;
        await acionar({ palco: 'clicar', id: 'tudo' }, minha);
        return ate((v) => (v.aplicados || 0) > antes && v.fase === 'painel' && painel_pronto(v), minha);
      },
    ],
    aaf: [
      async (minha) => {
        await acionar({ palco: 'apertar', seletor: '#tela [data-acao="abrir"]' }, minha);
        return ate((v) => v.tela === 'timeline', minha);
      },
      async (minha) => {
        await espera(900);
        await acionar({ palco: 'apertar', seletor: '#tela [data-acao="sugerir_lote"]' }, minha);
        return ate((v) => v.tela === 'relatorio' && (v.acoes || []).includes('alinhar'), minha, 60000);
      },
      async (minha) => {
        await espera(1200);
        await acionar({ palco: 'apertar', seletor: '#tela [data-acao="alinhar"]' }, minha);
        return ate((v) => (v.acoes || []).includes('salvar'), minha);
      },
      async (minha) => {
        await espera(900);
        if (!(visto.acoes || []).includes('revisar')) return true;
        await acionar({ palco: 'apertar', seletor: '#tela [data-acao="revisar"]' }, minha);
        if (!await ate((v) => v.revisando && painel_pronto(v), minha)) return false;
        await aceitar_tudo(minha);
        await espera(900);
        if (aplica_algo(visto)) {
          await acionar({ palco: 'clicar', id: 'tudo' }, minha);
          await ate((v) => !v.painel, minha, 5000);
          await ate((v) => !v.revisando || painel_pronto(v), minha);
          await espera(1200);
        }
        if (visto.revisando) await acionar({ palco: 'clicar', id: 'canc' }, minha);
        return ate((v) => !v.revisando, minha, 8000);
      },
      async (minha) => {
        await espera(900);
        await acionar({ palco: 'apertar', seletor: '#tela [data-aba="relatorio"]' }, minha);
        await espera(500);
        await acionar({ palco: 'apertar', seletor: '#tela [data-acao="salvar"]' }, minha);
        return ate((v) => !!v.salvo, minha);
      },
    ],
    lote: [
      async (minha) => {
        if (!await ate((v) => v.lote === true, minha, 8000)) return false;
        await acionar({ palco: 'apertar', seletor: '#modo-lote' }, minha);
        if (!await ate((v) => v.tela === 'pedido', minha, 4000)) return false;
        await espera(1200);
        await acionar({ palco: 'apertar', seletor: 'input[data-acao="faixa"][data-id="f5"]' }, minha);
        await espera(900);
        return true;
      },
      async (minha) => {
        await acionar({ palco: 'apertar', seletor: '[data-acao="referencia"]' }, minha);
        await espera(1300);
        await acionar({ palco: 'apertar', seletor: '#lista-ref .opc[data-v="f2"]' }, minha);
        await espera(700);
        return true;
      },
      async (minha) => {
        await acionar({ palco: 'apertar', seletor: '[data-acao="rodar"]' }, minha);
        return ate((v) => v.tela === 'relatorio', minha, 40000);
      },
      async (minha) => {
        await espera(1800);
        await acionar({ palco: 'apertar', seletor: '[data-acao="filtro"][data-filtro="revisar"]' }, minha);
        await espera(1800);
        await acionar({ palco: 'apertar', seletor: '[data-acao="revisar"]' }, minha, true);
        await espera(1600);
        return true;
      },
    ],
  };

  /* ---------------------------------------------------------------- the page around the stage */
  const rotular = (b, texto) => { b.querySelector('.t').textContent = texto; b.title = texto; };
  const desenhar = () => {
    caixa.toggleAttribute('data-ocupado', ocupado);
    const n = PASSOS[wf].length;
    [...lista.children].forEach((li, i) => {
      li.dataset.estado = i === agora ? 'agora' : (i < feitos || i < agora ? 'feito' : '');
      li.querySelector('.n').textContent = (i < feitos || i < agora) && i !== agora ? '✓' : String(i + 1);
    });
    const t = TEXTO.wf[wf].passos[Math.min(agora, n - 1)];
    leg.n.textContent = TEXTO.passo.replace('{i}', String(Math.min(agora, n - 1) + 1)).replace('{n}', String(n));
    leg.nome.textContent = t[0]; leg.voce.textContent = t[1]; leg.prog.textContent = t[2];
    leg.aviso.hidden = wf !== 'lote';
    const tocando = ocupado && !pausado;
    rotular(b_rodar, tocando ? TEXTO.pausar : TEXTO.rodar);
    b_rodar.dataset.icone = tocando ? 'pausa' : 'tocar';
    b_voltar.disabled = !ocupado && agora === 0 && feitos === 0;
    b_avancar.disabled = agora >= n - 1 && (ocupado || feitos >= n);
    rotular(b_voltar, TEXTO.voltar); rotular(b_avancar, TEXTO.avancar); rotular(b_reiniciar, TEXTO.reiniciar);
    botoes_wf.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wf === wf)));
    const v = visto;
    leitura.textContent = wf === 'lote' ? '' : [p(v).selo, visivel(v, 'tudo') ? p(v).tudo.texto : '', v.salvo].filter(Boolean).join(' · ');
  };

  /* The cover hides the stage while the steps before the one asked for are set up. */
  const cobrir = (i) => {
    let capa = caixa.querySelector('.palco-capa');
    if (i === null) { if (capa) capa.remove(); return; }
    if (!capa) { capa = document.createElement('div'); capa.className = 'palco-capa'; caixa.appendChild(capa); }
    capa.textContent = TEXTO.preparando.replace('{i}', String(i + 1));
  };

  /* Goes to the start of step `de`, whatever the stage is doing, and plays from there up to `alvo`.
     With `alvo` below `de` it only gets there. The list and the caption show step `de` from the first
     moment: the steps before it are set up under the cover. A stage that is ahead of the step, or in
     the middle of another, is loaded again. */
  const ir = async (de, alvo) => {
    const minha = ++rodada;
    ocupado = true; pausado = false; agora = de;
    tirar_dedo();
    if (sujo || feitos > de) carregar();
    const pronto = () => Object.keys(visto).length > 0;
    rapido = feitos < de;
    if (rapido || !pronto()) cobrir(de);
    desenhar();
    let ok = await ate(pronto, minha, 60000);
    /* The stage works on this same thread: the cover has to be painted before it starts. */
    if (rapido) await Promise.race([new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), dormir(150)]);
    while (ok && feitos < de) {
      sujo = true;
      ok = await PASSOS[wf][feitos](minha) && minha === rodada;
      if (ok) { feitos += 1; sujo = false; }
    }
    if (minha !== rodada) return;
    rapido = false;
    cobrir(null);
    for (let i = de; ok && i <= alvo; i += 1) {
      agora = i; desenhar();
      sujo = true;
      ok = await PASSOS[wf][i](minha) && await seguir(minha);
      if (!ok) break;
      feitos = i + 1; sujo = false; desenhar();
      if (i < alvo) { await espera(1900); ok = minha === rodada; }
    }
    if (minha !== rodada) return;
    ocupado = false; pausado = false;
    desenhar(); vigiar();
    setTimeout(() => { if (minha === rodada) tirar_dedo(); }, 1600);
  };

  /* A press inside the stage between runs: the visitor is using the app, so its state is no longer the
     one a step left. During a run the stage takes no presses (see .palco-caixa[data-ocupado]). */
  const vigiados = new WeakSet();
  const vigiar = () => {
    const olhar = (doc) => {
      if (!doc) return;
      if (!vigiados.has(doc)) {
        vigiados.add(doc);
        doc.addEventListener('pointerdown', (ev) => { if (ev.isTrusted && !ocupado) sujo = true; }, true);
      }
      doc.querySelectorAll('iframe').forEach((f) => olhar(f.contentDocument));
    };
    try { olhar(quadro.contentDocument); } catch (erro) { /* opened from a file: the page cannot read the stage */ }
  };

  const ajustar = () => {
    if (!quadro) return;
    const w = caixa.clientWidth;
    /* On a notebook the section has to be seen whole: the stage takes what the window's height leaves
       after the title and the choice of workflow. It is drawn at least 860 x 540 and scaled down to
       the box, so the text only shrinks when the window is small. */
    if (window.matchMedia('(min-width: 1000px)').matches) {
      const sobra = window.innerHeight - (caixa.getBoundingClientRect().top - raiz.closest('section').getBoundingClientRect().top) - 14;
      const h = Math.max(440, Math.min(640, Math.floor(sobra)));
      const k = Math.min(1, w / 860, h / 540);
      quadro.style.width = Math.floor(w / k) + 'px'; quadro.style.height = Math.floor(h / k) + 'px';
      quadro.style.transform = k < 1 ? 'scale(' + k + ')' : ''; caixa.style.height = h + 'px';
      const tocador = raiz.querySelector('.player'); if (tocador) tocador.style.maxHeight = (h + 34) + 'px';
      return;
    }
    const tocador = raiz.querySelector('.player'); if (tocador) tocador.style.maxHeight = '';
    if (w >= 1080) {
      quadro.style.width = '100%'; quadro.style.transform = ''; caixa.style.height = '600px';
    } else if (w < 700) {
      /* On a phone the stage is drawn 880 px wide, the narrowest where the panel shows its Apply
         button and the app its report columns, and scaled to the box: the whole window shows,
         small, and nothing scrolls sideways. */
      const k = w / 880;
      quadro.style.width = '880px'; quadro.style.height = '640px'; quadro.style.transform = 'scale(' + k + ')'; caixa.style.height = Math.round(640 * k) + 'px';
      return;
    } else {
      const k = w / 1080;
      quadro.style.width = '1080px'; quadro.style.transform = 'scale(' + k + ')'; caixa.style.height = Math.round(600 * k) + 'px';
    }
    quadro.style.height = '';
  };

  /* Loads the stage of the workflow again, at its start. */
  const carregar = () => {
    feitos = 0; visto = {}; sujo = false;
    caixa.textContent = ''; quadro = null; dedo = null; moldura = null; anel = null; pos = null;
    quadro = document.createElement('iframe');
    quadro.title = 'PhaseSlip';
    quadro.src = BASE + PALCOS[wf] + (PALCOS[wf].indexOf('?') < 0 ? '?' : '&') + 'lang=' + LANG;
    caixa.appendChild(quadro);
    ajustar();
  };

  const montar = (novo) => {
    rodada += 1; ocupado = false; pausado = false; rapido = false; wf = novo; agora = 0;
    titulo.textContent = TEXTO.titulos[wf];
    carregar();
    lista.textContent = '';
    TEXTO.wf[wf].passos.forEach(([nome], i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span class="n"></span><b></b>';
      b.querySelector('b').textContent = nome;
      b.title = nome;
      /* A step of the list plays that step, and only that one. */
      b.addEventListener('click', () => { void ir(i, i); });
      li.appendChild(b); lista.appendChild(li);
    });
    desenhar();
  };

  window.addEventListener('message', (ev) => {
    if (!quadro || ev.source !== quadro.contentWindow || !ev.data || ev.data.palco !== 'estado') return;
    visto = ev.data;
    /* The visitor used the app directly and closed the panel: the steps start again. */
    if (wf === 'faixas' && !ocupado && visto.fase === 'parado' && feitos > 1) { feitos = 0; agora = 0; sujo = true; }
    if (!ocupado) vigiar();
    desenhar();
  });
  botoes_wf.forEach((b) => {
    const t = TEXTO.wf[b.dataset.wf];
    b.innerHTML = '<b></b><span></span>';
    b.querySelector('b').textContent = t.nome;
    b.querySelector('span').textContent = t.onde;
    b.addEventListener('click', () => montar(b.dataset.wf));
  });
  /* Pause holds the run where it is, and Play goes on from there. With no run on, Play goes on from the
     first step not done, or from the start when all are. */
  b_rodar.addEventListener('click', () => {
    const n = PASSOS[wf].length;
    if (ocupado) { pausado = !pausado; desenhar(); return; }
    void ir(feitos >= n ? 0 : feitos, n - 1);
  });
  b_avancar.addEventListener('click', () => {
    const i = ocupado ? agora + 1 : feitos;
    if (i < PASSOS[wf].length) void ir(i, i);
  });
  /* Back returns to the start of the step on show, or of the one before when it is there already. */
  b_voltar.addEventListener('click', () => {
    const k = ocupado || feitos > agora ? agora : Math.max(0, agora - 1);
    void ir(k, k - 1);
  });
  b_reiniciar.addEventListener('click', () => { tirar_dedo(); montar(wf); });
  /* The scale follows the box itself, not only the window: the box can change width on its own. */
  window.addEventListener('resize', ajustar);
  if ('ResizeObserver' in window) new ResizeObserver(ajustar).observe(caixa);
  else window.addEventListener('resize', ajustar);

  /* The app loads when the section comes near the screen: it is 6 MB with the recordings. */
  let montado = false;
  const comecar = () => { if (!montado) { montado = true; montar('faixas'); } };
  if ('IntersectionObserver' in window) {
    const olho = new IntersectionObserver((itens) => { if (itens.some((i) => i.isIntersecting)) { olho.disconnect(); comecar(); } }, { rootMargin: '600px' });
    olho.observe(raiz);
  } else comecar();
})();
