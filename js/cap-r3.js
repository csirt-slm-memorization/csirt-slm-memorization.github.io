// Result 3. The viability gap. One plot of F1-macro from 0 to 0.6, four models. Each fine-tuned cell of the paper's
// utility table is a lollipop that grows from the floor (raw data in canary, pseudonymized data in teal, V0 to V3
// in pairs), and the two hollow dots at the right of each model are the four-shot prompt on the base model. Every
// lollipop stops inside the band of 0.19 to 0.28, near the always-Medium line (0.125) and the uniform-random line
// (about 0.20), and far below the operational threshold of 0.5, which draws across the plot at the end. Numbers are
// the paper's (the utility tables); the 32 lollipops are the 32 cells of the table, each a mean over 3 seeds, which
// stand for the 96 adapters. The hatch between the band and the threshold only marks the distance.
import { ligar, esc } from './cap-base.js';

const DIC = {
  en: {
    regimes: ['V0, raw fine-tuning', 'V1, QLoRA with large lots', 'V2, DP-SGD, \u03b5 = 8', 'V3, DP-SGD, \u03b5 = 2'],
    dados: ['raw', 'pseudonymized'], prompt: 'four-shot', eixo: 'F1-macro',
    limiar: ['operational threshold,', '0.5 or more'], aleatorio: ['random, about 0.20'], maioria: ['always Medium, 0.125'], longe: 'far below the threshold',
    leg: ['fine-tuned adapter, raw data', 'fine-tuned adapter, pseudonymized data', 'four-shot prompt, base model', 'all adapters, from 0.19 to 0.28', 'operational threshold', 'uniform random', 'always Medium'],
    replay: 'Play again',
    legenda: 'Each full dot is one cell of the paper\u2019s utility table, a mean over 3 seeds, and the cells stand for the 96 adapters. Each hollow dot is the four-shot prompt on the base model. The hatch only marks the distance to the threshold. The values and the baselines are the paper\u2019s.',
    dicaA: (n) => `<b>${n.nome}, ${n.reg}</b> <i>F1-macro ${n.f} on ${n.dados} data, fine-tuned adapter.</i>`,
    dicaP: (n) => `<b>${n.nome}</b> <i>Four-shot prompt on the base model, ${n.dados} data, F1-macro ${n.f}${n.inv ? ', because it produces 100% invalid outputs' : ''}.</i>`,
    alt: 'One plot of F1-macro from 0 to 0.6 for four models. The 32 fine-tuned cells of the utility table, in pairs of raw and pseudonymized data for the regimes V0 to V3, all sit between 0.19 and 0.28, close to the always-Medium baseline of 0.125 and the uniform-random baseline of about 0.20. The four-shot prompt on the base models gives between 0.00 and 0.17. The operational threshold, 0.5 or more, is far above all of them. Under the evaluated training budget, 1 to 3B models do not reach operational F1.',
  },
  pt: {
    regimes: ['V0, ajuste fino bruto', 'V1, QLoRA com lotes grandes', 'V2, DP-SGD, \u03b5 = 8', 'V3, DP-SGD, \u03b5 = 2'],
    dados: ['brutos', 'pseudonimizados'], prompt: 'quatro exemplos', eixo: 'F1-macro',
    limiar: ['limiar operacional,', '0,5 ou mais'], aleatorio: ['sorteio, cerca de 0,20'], maioria: ['sempre Médio, 0,125'], longe: 'bem abaixo do limiar',
    leg: ['adaptador ajustado, dados brutos', 'adaptador ajustado, dados pseudonimizados', 'prompt de quatro exemplos, modelo base', 'todos os adaptadores, de 0,19 a 0,28', 'limiar operacional', 'sorteio uniforme', 'sempre Médio'],
    replay: 'Ver de novo',
    legenda: 'Cada ponto cheio é uma célula da tabela de utilidade do artigo, uma média de 3 sementes, e as células representam os 96 adaptadores. Cada ponto vazado é o prompt de quatro exemplos no modelo base. A hachura só marca a distância até o limiar. Os valores e as bases de comparação são os do artigo.',
    dicaA: (n) => `<b>${n.nome}, ${n.reg}</b> <i>F1-macro ${n.f} com dados ${n.dados}, adaptador ajustado.</i>`,
    dicaP: (n) => `<b>${n.nome}</b> <i>Prompt de quatro exemplos no modelo base, dados ${n.dados}, F1-macro ${n.f}${n.inv ? ', porque produz 100% de saídas inválidas' : ''}.</i>`,
    alt: 'Um gráfico do F1-macro de 0 a 0,6 para quatro modelos. As 32 células ajustadas da tabela de utilidade, em pares de dados brutos e pseudonimizados para os regimes V0 a V3, ficam todas entre 0,19 e 0,28, perto da base de sempre prever Médio, 0,125, e da base de sorteio uniforme, cerca de 0,20. O prompt de quatro exemplos nos modelos base dá entre 0,00 e 0,17. O limiar operacional, 0,5 ou mais, fica muito acima de todos. Com o orçamento de treino avaliado, modelos de 1 a 3B não alcançam um F1 operacional.',
  },
  es: {
    regimes: ['V0, ajuste fino crudo', 'V1, QLoRA con lotes grandes', 'V2, DP-SGD, \u03b5 = 8', 'V3, DP-SGD, \u03b5 = 2'],
    dados: ['crudos', 'seudonimizados'], prompt: 'cuatro ejemplos', eixo: 'F1-macro',
    limiar: ['umbral operativo,', '0,5 o más'], aleatorio: ['azar, cerca de 0,20'], maioria: ['siempre Medio, 0,125'], longe: 'muy por debajo del umbral',
    leg: ['adaptador ajustado, datos crudos', 'adaptador ajustado, datos seudonimizados', 'prompt de cuatro ejemplos, modelo base', 'todos los adaptadores, de 0,19 a 0,28', 'umbral operativo', 'azar uniforme', 'siempre Medio'],
    replay: 'Ver otra vez',
    legenda: 'Cada punto lleno es una celda de la tabla de utilidad del artículo, una media de 3 semillas, y las celdas representan los 96 adaptadores. Cada punto vacío es el prompt de cuatro ejemplos sobre el modelo base. El rayado solo marca la distancia al umbral. Los valores y las líneas base son los del artículo.',
    dicaA: (n) => `<b>${n.nome}, ${n.reg}</b> <i>F1-macro ${n.f} con datos ${n.dados}, adaptador ajustado.</i>`,
    dicaP: (n) => `<b>${n.nome}</b> <i>Prompt de cuatro ejemplos sobre el modelo base, datos ${n.dados}, F1-macro ${n.f}${n.inv ? ', porque produce 100% de salidas inválidas' : ''}.</i>`,
    alt: 'Un gráfico del F1-macro de 0 a 0,6 para cuatro modelos. Las 32 celdas ajustadas de la tabla de utilidad, en pares de datos crudos y seudonimizados para los regímenes V0 a V3, quedan todas entre 0,19 y 0,28, cerca de la línea base de predecir siempre Medio, 0,125, y de la de azar uniforme, cerca de 0,20. El prompt de cuatro ejemplos sobre los modelos base da entre 0,00 y 0,17. El umbral operativo, 0,5 o más, queda muy por encima de todos. Con el presupuesto de entrenamiento evaluado, los modelos de 1 a 3B no alcanzan un F1 operativo.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, pai) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (pai) pai.appendChild(e); return e; };
// slot positions inside a model cluster, in units: the four V pairs, then the two prompt dots
const SLOTS = [0, 1, 2.4, 3.4, 4.8, 5.8, 7.2, 8.2, 10.6, 11.6];
const MAXF = 0.6;

function geometria(bucket) {
  if (bucket === 'largo') {
    return { W: 900, H: 392, x0: 58, cw: 165, Y0: 318, pb: 430, u: 12.2, off: 10, r: 5.8, stem: 2, margem: true, fs: 15 };
  }
  return { W: 440, H: 380, x0: 42, cw: 98, Y0: 292, pb: 400, u: 7.8, off: 4, r: 3.4, stem: 1.6, margem: false, fs: 15 };
}

export function iniciar(figura, site) {
  const F = site.fatos, NM = F.models.length, U = F.f1;
  let G = null, P = null, refs = null;
  const ease = (x) => x; // growth easing comes from the timeline

  function aplicar() {
    if (!refs) return;
    const Y = (v) => G.Y0 - v * G.pb;
    for (const p of refs.pontos) {
      const h = p.v * G.pb * Math.max(0, P.g[p.i]);
      p.stem.setAttribute('y2', (G.Y0 - h).toFixed(2));
      p.c.setAttribute('cy', (G.Y0 - h).toFixed(2));
      const vis = P.g[p.i] > 0.01 ? 1 : 0;
      p.stem.style.opacity = vis; p.c.style.opacity = vis;
    }
    refs.limiar.style.opacity = P.lim > 0 ? 1 : 0;
    refs.limiar.setAttribute('stroke-dashoffset', ((1 - P.lim) * refs.limLen).toFixed(1));
    refs.limiarRot.style.opacity = P.limRot;
    refs.longe.style.opacity = P.longe;
    refs.base.forEach((b) => { b.style.opacity = P.base; });
    refs.banda.style.opacity = P.banda;
  }

  const cfg = {
    nome: 'r3', css: ['cap-r3'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 700 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      vista.innerHTML = `
        <div class="r3-quadro">
          <svg class="r3-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="r3-leg" aria-hidden="true">
          <li><i class="r3-k r3-k-raw"></i>${esc(t.leg[0])}</li>
          <li><i class="r3-k r3-k-anon"></i>${esc(t.leg[1])}</li>
          <li><i class="r3-k r3-k-oco"></i>${esc(t.leg[2])}</li>
          <li><i class="r3-k r3-k-banda"></i>${esc(t.leg[3])}</li>
          <li><i class="r3-k r3-k-lim"></i>${esc(t.leg[4])}</li>
          <li><i class="r3-k r3-k-alea"></i>${esc(t.leg[5])}</li>
          <li><i class="r3-k r3-k-maio"></i>${esc(t.leg[6])}</li>
        </ul>`;
      const svg = vista.querySelector('.r3-svg');
      const defs = el('defs', {}, svg);
      const pat = el('pattern', { id: 'r3-hat', width: 9, height: 9, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      el('rect', { width: 9, height: 9, fill: 'rgba(194, 57, 31, 0.03)' }, pat);
      el('rect', { width: 1.6, height: 9, fill: 'rgba(194, 57, 31, 0.28)' }, pat);
      const Y = (v) => G.Y0 - v * G.pb;
      const xFim = G.x0 + NM * G.cw;
      // grid and axis
      for (let k = 0; k <= 6; k++) {
        const v = k / 10;
        el('path', { d: `M${G.x0 - 6} ${Y(v)} H${xFim}`, stroke: `rgba(23, 34, 44, ${k === 0 ? 0.5 : 0.09})`, 'stroke-width': k === 0 ? 1.5 : 1 }, svg);
        const tx = el('text', { x: G.x0 - 12, y: Y(v) + 5, 'text-anchor': 'end', class: 'r3-t r3-t-eixo' }, svg);
        tx.textContent = site.fmt(v, 1);
      }
      const te = el('text', { x: 6, y: Y(MAXF) - 16, 'text-anchor': 'start', class: 'r3-t r3-t-eixo r3-t-it' }, svg);
      te.textContent = t.eixo;
      // the band of all adapters, the hatch up to the threshold, the baselines
      const banda = el('rect', { x: G.x0 - 6, y: Y(U.hi), width: xFim - G.x0 + 6, height: (U.hi - U.lo) * G.pb, fill: 'rgba(240, 180, 0, 0.2)', stroke: 'rgba(127, 92, 0, 0.5)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, svg);
      const longe = el('g', {}, svg);
      el('rect', { x: G.x0 - 6, y: Y(U.threshold), width: xFim - G.x0 + 6, height: (U.threshold - U.hi) * G.pb, fill: 'url(#r3-hat)' }, longe);
      const lt = el('text', { x: (G.x0 + xFim) / 2, y: Y((U.threshold + U.hi) / 2) + 5, 'text-anchor': 'middle', class: 'r3-t r3-t-longe' }, longe);
      lt.textContent = t.longe;
      const base = [];
      const lAle = el('path', { d: `M${G.x0 - 6} ${Y(U.random)} H${xFim}`, stroke: 'var(--sepia)', 'stroke-width': 1.5, 'stroke-dasharray': '7 4', fill: 'none' }, svg);
      const lMai = el('path', { d: `M${G.x0 - 6} ${Y(U.majority)} H${xFim}`, stroke: 'var(--sepia)', 'stroke-width': 1.8, 'stroke-dasharray': '1.5 4', 'stroke-linecap': 'round', fill: 'none' }, svg);
      base.push(lAle, lMai);
      if (G.margem) {
        const rot = (linhas, v, cor) => {
          const g = el('g', {}, svg);
          linhas.forEach((s, k) => {
            const x = el('text', { x: xFim + 12, y: Y(v) + 4 + (k - 0.5 * (linhas.length - 1)) * 16 - 0, class: 'r3-t r3-t-rot', fill: cor || 'var(--sepia)' }, g);
            x.textContent = s;
          });
          return g;
        };
        base.push(rot(t.aleatorio, U.random), rot(t.maioria, U.majority));
      }
      // the threshold line (drawn at the end) and its label
      const limiar = el('path', { d: `M${G.x0 - 6} ${Y(U.threshold)} H${xFim}`, stroke: 'var(--vermelho)', 'stroke-width': 2.6, fill: 'none' }, svg);
      const limLen = xFim - G.x0 + 6;
      limiar.setAttribute('stroke-dasharray', limLen);
      let limiarRot = el('g', {}, svg);
      if (G.margem) {
        t.limiar.forEach((s, k) => {
          const x = el('text', { x: xFim + 12, y: Y(U.threshold) + 4 + (k - 0.5) * 16, class: 'r3-t r3-t-rot r3-t-forte', fill: 'var(--vermelho)' }, limiarRot);
          x.textContent = s;
        });
      }
      // lollipops
      const pontos = [];
      for (let i = 0; i < NM; i++) {
        const cs = G.x0 + i * G.cw;
        const gm = el('g', { class: 'r3-modelo' }, svg);
        // the four V pairs and the prompt pair
        for (let s = 0; s < 10; s++) {
          const x = cs + G.off + SLOTS[s] * G.u;
          const prompt = s >= 8;
          const anon = s % 2 === 1;
          const reg = prompt ? 0 : Math.floor(s / 2);
          const v = prompt ? U.prompt[i][anon ? 1 : 0] : U.adapters[i][reg][anon ? 1 : 0];
          const cor = anon ? 'var(--pseudo)' : 'var(--ouro)';
          const g = el('g', { class: 'r3-ponto', 'data-i': i, 'data-s': s }, gm);
          const stem = el('line', { x1: x, x2: x, y1: G.Y0, y2: G.Y0, stroke: prompt ? (anon ? 'var(--pseudo)' : 'var(--ouro-escuro)') : 'var(--nanquim)', 'stroke-width': G.stem, 'stroke-linecap': 'round', opacity: prompt ? 0.55 : 0.8 }, g);
          const c = el('circle', { cx: x, cy: G.Y0, r: G.r, fill: prompt ? 'var(--carta)' : cor, stroke: prompt ? (anon ? 'var(--pseudo-escuro)' : 'var(--ouro-escuro)') : 'var(--nanquim)', 'stroke-width': prompt ? 2.4 : 1.3 }, g);
          // wide invisible target so a dot is easy to hover or tap
          el('rect', { x: x - G.u * 0.5, y: Y(0.6), width: G.u, height: G.Y0 - Y(0.6), fill: 'transparent' }, g);
          pontos.push({ stem, c, v, i, s, g });
        }
        // labels under the cluster: V0..V3 under the pairs, the prompt under the hollow pair, the model name
        for (let r = 0; r < 4; r++) {
          const x = cs + G.off + (SLOTS[2 * r] + 0.5) * G.u;
          const l = el('text', { x, y: G.Y0 + 21, 'text-anchor': 'middle', class: 'r3-t r3-t-sub' }, svg);
          l.textContent = 'V' + r;
        }
        if (bucket === 'largo') {
          const lp = el('text', { x: cs + G.off + (SLOTS[8] + 0.5) * G.u, y: G.Y0 + 21, 'text-anchor': 'middle', class: 'r3-t r3-t-sub' }, svg);
          lp.textContent = 'prompt';
        }
        const partes = F.models[i].split(' '), ult = partes.pop();
        if (bucket === 'largo') {
          const n1 = el('text', { x: cs + G.cw / 2 - 6, y: G.Y0 + 50, 'text-anchor': 'middle', class: 'r3-t r3-t-nome' }, svg); n1.textContent = F.models[i];
        } else {
          const n1 = el('text', { x: cs + G.cw / 2, y: G.Y0 + 48, 'text-anchor': 'middle', class: 'r3-t r3-t-nome' }, svg); n1.textContent = partes.join(' ');
          const n2 = el('text', { x: cs + G.cw / 2, y: G.Y0 + 48 + 18, 'text-anchor': 'middle', class: 'r3-t r3-t-nome2' }, svg); n2.textContent = ult;
        }
      }
      refs = { pontos, limiar, limLen, limiarRot, longe, base, banda, svg };
      P = { g: [1, 1, 1, 1], lim: 1, limRot: 1, longe: 1, base: 1, banda: 1 };
      limiar.setAttribute('stroke-dasharray', limLen);
      aplicar();
      // tips
      const quadro = vista.querySelector('.r3-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('.r3-ponto');
        if (!alvo) { dica.hidden = true; return; }
        const i = +alvo.dataset.i, s = +alvo.dataset.s, prompt = s >= 8, anon = s % 2 === 1, reg = prompt ? 0 : Math.floor(s / 2);
        const v = prompt ? U.prompt[i][anon ? 1 : 0] : U.adapters[i][reg][anon ? 1 : 0];
        const dados = t.dados[anon ? 1 : 0];
        dica.innerHTML = prompt
          ? t.dicaP({ nome: F.models[i], dados, f: site.fmt(v, 3), inv: i === 3 })
          : t.dicaA({ nome: F.models[i], reg: t.regimes[reg], dados, f: site.fmt(v, 3) });
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), a = alvo.querySelector('circle').getBoundingClientRect();
        const x = (a.left + a.width / 2 - q.left) / q.width, y = (a.top - q.top) / q.height;
        dica.style.left = (100 * x).toFixed(2) + '%';
        dica.style.top = (100 * (a.top - q.top) / q.height).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-88%' : x < 0.25 ? '-12%' : '-50%'}, calc(-100% - 12px))`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });
      return refs;
    },

    final() {
      P = { g: [1, 1, 1, 1], lim: 1, limRot: 1, longe: 1, base: 1, banda: 1 };
      aplicar();
    },

    animar({ gsap }) {
      const tl = gsap.timeline({ paused: true, onUpdate: aplicar });
      P = { g: [0, 0, 0, 0], lim: 0, limRot: 0, longe: 0, base: 0, banda: 0 };
      aplicar();
      tl.to(P, { banda: 1, base: 1, duration: 0.6 }, 0.2);
      for (let i = 0; i < NM; i++) {
        tl.to(P.g, { [i]: 1, duration: 1.1, ease: 'back.out(1.5)' }, 0.8 + i * 0.3);
      }
      tl.to(P, { lim: 1, duration: 1.0, ease: 'power2.inOut' }, 3.1);
      tl.to(P, { limRot: 1, duration: 0.4 }, 3.9);
      tl.to(P, { longe: 1, duration: 0.6 }, 4.2);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
