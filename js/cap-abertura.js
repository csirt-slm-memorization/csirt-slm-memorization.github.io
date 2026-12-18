// Opening figure. Four thermometers, one per model, read the mean exposure of the planted canaries in bits, and a
// canary rides each level. Above them a training run is drawn as blocks (one row per epoch, 3 epochs). Four steps
// play in turn. 1) Raw fine-tuning, lot 4, about 2,400 optimizer updates: the levels rise to the V0 values. 2) QLoRA
// with large lots, lot 32, 8x fewer updates (about 300): each row of blocks merges into one block and the levels fall
// to the V1 values, with the paper's drop in percent above each tube. 3) The raw run stopped early at about 300
// updates, everything else fixed: a diamond falls in each tube and lands at the share of the V0 to V1 drop that the
// control reproduces (89, 114, 132 and 66 percent), so it lands around the V1 level. 4) DP-SGD on top of the stack, a
// shield with (epsilon, delta): the levels barely move, V2 and then V3. The three numbers below are the three findings
// of the abstract. The tubes, the levels, the percentages and the update counts are the paper's (Exp. 1, Table 1 and
// the decomposition paragraph). Schematic: the blocks and the epochs rows, and the diamond heights, which come from the
// paper's percentages, not from a measured exposure of the control.
import { ligar, esc } from './cap-base.js';

const DIC = {
  en: {
    passos: ['Raw fine-tuning', 'QLoRA with large lots', 'Raw run, stopped early', 'DP-SGD on top'],
    desc: ['lot 4, 3 epochs', 'lot 32, 3 epochs', 'lot 4, stopped at about 300 updates', 'lot 32, \u03b5 = 8, then \u03b5 = 2'],
    epoca: 'epoch', contRot: 'optimizer updates, about', oito: '8\u00d7 fewer updates',
    escudo1: 'formal guarantee', escudo2: 'no further reduction',
    cabB: 'Mean exposure of the planted canaries, in bits', piso: 'chance floor',
    legAve: 'exposure after the step', legLosango: 'raw run stopped early, at its share of the drop', legFantasma: 'raw level',
    n1: 'of the drop in exposure is reproduced, on average, by stopping the raw run early. Across the four models, from 66 to 132%.',
    n2: 'lower exposure of the original identifier once HMAC replaces it, and the pseudonym itself stays within \u00b10.65 bits of the chance floor.',
    n3: 'F1-macro across all 96 adapters. An operationally useful F1 is 0.5 or more.',
    ate: 'to',
    esquema: 'Schematic',
    legenda: 'The blocks are a schematic of the training runs, one row per epoch, and each block stands for the same number of updates. The levels, the percentages and the update counts are the paper\u2019s. A diamond sits at the share of the drop that the early-stopped raw run reproduces.',
    replay: 'Play again',
    dica: (n) => `<b>${n.nome}</b> <i>${n.v0} bits raw, ${n.v1} with the stack (\u2212${n.cut}%), ${n.v2} at \u03b5 = 8 and ${n.v3} at \u03b5 = 2. Stopping the raw run early reproduces ${n.share}% of the drop.</i>`,
    alt: 'Four thermometers, one per model, show the mean exposure of planted canaries in bits, with a chance floor at about 1 bit. A training run is drawn above them as blocks, one row for each of the 3 epochs. In raw fine-tuning, with about 2,400 optimizer updates at lot 4, the levels are 3.49, 4.48, 4.98 and 3.60 for Gemma 3 1B, Qwen3 1.7B, Llama 3.2 3B and VaultGemma 1B. With QLoRA and large lots, 8 times fewer updates and about 300, the levels fall by 60.5, 36.8, 35.7 and 65.6 percent, to 1.38, 2.83, 3.20 and 1.24. Stopping the raw run at about 300 updates, with everything else fixed, reproduces 89, 114, 132 and 66 percent of that drop, 100 percent on average. Adding DP-SGD at epsilon 8 and then 2 gives the formal guarantee, and the levels barely move, ending at 1.50, 2.51, 2.92 and 1.45. Below, three numbers summarize the abstract, 100 percent of the drop reproduced on average, a 40 to 61 percent lower exposure of the original identifier under pseudonymization, and F1 between 0.19 and 0.28.',
  },
  pt: {
    passos: ['Ajuste fino bruto', 'QLoRA com lotes grandes', 'Execução bruta, interrompida antes', 'DP-SGD por cima'],
    desc: ['lote 4, 3 épocas', 'lote 32, 3 épocas', 'lote 4, interrompida em cerca de 300 atualizações', 'lote 32, \u03b5 = 8 e depois \u03b5 = 2'],
    epoca: 'época', contRot: 'atualizações do otimizador, cerca de', oito: '8\u00d7 menos atualizações',
    escudo1: 'garantia formal', escudo2: 'sem redução adicional',
    cabB: 'Exposição média dos canários plantados, em bits', piso: 'piso do acaso',
    legAve: 'exposição depois do passo', legLosango: 'execução bruta interrompida antes, na sua parte da queda', legFantasma: 'nível bruto',
    n1: 'da queda da exposição é reproduzida, em média, ao interromper a execução bruta antes. Entre os quatro modelos, de 66 a 132%.',
    n2: 'menos exposição do identificador original quando o HMAC o substitui, e o próprio pseudônimo fica a até \u00b10,65 bits do piso do acaso.',
    n3: 'F1-macro nos 96 adaptadores. Um F1 operacionalmente útil é 0,5 ou mais.',
    ate: 'a',
    esquema: 'Esquema',
    legenda: 'Os blocos são um esquema das execuções de treino, uma linha por época, e cada bloco representa o mesmo número de atualizações. Os níveis, as porcentagens e as contagens de atualizações são os do artigo. Um losango fica na parte da queda que a execução bruta interrompida antes reproduz.',
    replay: 'Ver de novo',
    dica: (n) => `<b>${n.nome}</b> <i>${n.v0} bits no bruto, ${n.v1} com a pilha (\u2212${n.cut}%), ${n.v2} com \u03b5 = 8 e ${n.v3} com \u03b5 = 2. Interromper a execução bruta antes reproduz ${n.share}% da queda.</i>`,
    alt: 'Quatro termômetros, um por modelo, mostram a exposição média dos canários plantados em bits, com um piso do acaso em cerca de 1 bit. Uma execução de treino é desenhada acima deles como blocos, uma linha para cada uma das 3 épocas. No ajuste fino bruto, com cerca de 2.400 atualizações do otimizador e lote 4, os níveis são 3,49, 4,48, 4,98 e 3,60 para Gemma 3 1B, Qwen3 1.7B, Llama 3.2 3B e VaultGemma 1B. Com QLoRA e lotes grandes, 8 vezes menos atualizações e cerca de 300, os níveis caem 60,5, 36,8, 35,7 e 65,6 por cento, para 1,38, 2,83, 3,20 e 1,24. Interromper a execução bruta em cerca de 300 atualizações, com todo o resto fixo, reproduz 89, 114, 132 e 66 por cento dessa queda, 100 por cento em média. Acrescentar o DP-SGD com epsilon 8 e depois 2 dá a garantia formal, e os níveis quase não se mexem, terminando em 1,50, 2,51, 2,92 e 1,45. Abaixo, três números resumem o resumo do artigo, 100 por cento da queda reproduzida em média, uma exposição 40 a 61 por cento menor do identificador original com a pseudonimização, e F1 entre 0,19 e 0,28.',
  },
  es: {
    passos: ['Ajuste fino crudo', 'QLoRA con lotes grandes', 'Ejecución cruda, detenida antes', 'DP-SGD encima'],
    desc: ['lote 4, 3 épocas', 'lote 32, 3 épocas', 'lote 4, detenida en cerca de 300 actualizaciones', 'lote 32, \u03b5 = 8 y luego \u03b5 = 2'],
    epoca: 'época', contRot: 'actualizaciones del optimizador, cerca de', oito: '8\u00d7 menos actualizaciones',
    escudo1: 'garantía formal', escudo2: 'sin reducción adicional',
    cabB: 'Exposición media de los canarios plantados, en bits', piso: 'piso del azar',
    legAve: 'exposición después del paso', legLosango: 'ejecución cruda detenida antes, en su parte de la caída', legFantasma: 'nivel crudo',
    n1: 'de la caída de la exposición se reproduce, en promedio, al detener antes la ejecución cruda. Entre los cuatro modelos, de 66 a 132%.',
    n2: 'menos exposición del identificador original cuando el HMAC lo reemplaza, y el propio seudónimo queda a menos de \u00b10,65 bits del piso del azar.',
    n3: 'F1-macro en los 96 adaptadores. Un F1 operativamente útil es 0,5 o más.',
    ate: 'a',
    esquema: 'Esquema',
    legenda: 'Los bloques son un esquema de las ejecuciones de entrenamiento, una fila por época, y cada bloque representa el mismo número de actualizaciones. Los niveles, los porcentajes y los conteos de actualizaciones son los del artículo. Un rombo queda en la parte de la caída que reproduce la ejecución cruda detenida antes.',
    replay: 'Ver otra vez',
    dica: (n) => `<b>${n.nome}</b> <i>${n.v0} bits en crudo, ${n.v1} con la pila (\u2212${n.cut}%), ${n.v2} con \u03b5 = 8 y ${n.v3} con \u03b5 = 2. Detener antes la ejecución cruda reproduce ${n.share}% de la caída.</i>`,
    alt: 'Cuatro termómetros, uno por modelo, muestran la exposición media de los canarios plantados en bits, con un piso del azar en cerca de 1 bit. Una ejecución de entrenamiento se dibuja encima como bloques, una fila para cada una de las 3 épocas. En el ajuste fino crudo, con cerca de 2.400 actualizaciones del optimizador y lote 4, los niveles son 3,49, 4,48, 4,98 y 3,60 para Gemma 3 1B, Qwen3 1.7B, Llama 3.2 3B y VaultGemma 1B. Con QLoRA y lotes grandes, 8 veces menos actualizaciones y cerca de 300, los niveles bajan 60,5, 36,8, 35,7 y 65,6 por ciento, a 1,38, 2,83, 3,20 y 1,24. Detener la ejecución cruda en cerca de 300 actualizaciones, con todo lo demás fijo, reproduce 89, 114, 132 y 66 por ciento de esa caída, 100 por ciento en promedio. Añadir DP-SGD con epsilon 8 y luego 2 da la garantía formal, y los niveles casi no se mueven, terminando en 1,50, 2,51, 2,92 y 1,45. Abajo, tres números resumen el resumen del artículo, 100 por ciento de la caída reproducida en promedio, una exposición 40 a 61 por ciento menor del identificador original con la seudonimización, y F1 entre 0,19 y 0,28.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
const COR = { tinta: '23, 34, 44', ouro: '240, 180, 0', verm: '194, 57, 31', pseudo: '22, 122, 130' };
const PASSO_IC = ['activity', 'layers', 'scissors', 'shield-check'];
const lerp = (a, b, u) => a + (b - a) * u;
const f01 = (x) => Math.max(0, Math.min(1, x));

function el(tag, attrs, pai) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
}

function geometria(bucket) {
  if (bucket === 'largo') {
    return { W: 1000, H: 436, bx: 440, by: 0, bw: 38, bh: 40, gxp: 9, gyp: 12, gx0: 34, gy0: 34,
      cRot: 238, cNum: 316, cDes: 354, pb: 42, cx: [172, 278, 384, 490], axX: 40, ytop: 122, bulbR: 25, fs: 14, nomeY: 22 };
  }
  return { W: 440, H: 740, bx: 0, by: 332, bw: 36, bh: 34, gxp: 8, gyp: 10, gx0: 34, gy0: 34,
    cRot: 200, cNum: 266, cDes: 300, pb: 36, cx: [96, 192, 288, 384], axX: 24, ytop: 122, bulbR: 23, fs: 17, nomeY: 22 };
}

export function iniciar(figura, site) {
  const F = site.fatos;
  const NM = F.models.length;
  const E = F.exposure, S0 = F.matched;
  // thermometer scale: 0 to 5 bits
  let G = null, P = null, refs = null;

  const nivel = (i) => {
    if (P.dp2 > 0) return lerp(E.v2[i], E.v3[i], P.dp2);
    if (P.dp1 > 0) return lerp(E.v1[i], E.v2[i], P.dp1);
    if (P.queda > 0) return lerp(E.v0[i], E.v1[i], P.queda);
    return E.v0[i] * P.sobe;
  };
  const pouso = (i) => E.v0[i] - (S0.share[i] / 100) * (E.v0[i] - E.v1[i]);
  const contador = () => {
    if (P.c2 > 0) return S0.updatesV1 * P.c2;
    if (P.c1 > 0) return lerp(S0.updatesV0, S0.updatesV1, P.c1);
    return S0.updatesV0 * P.c0;
  };

  function aplicar() {
    if (!refs) return;
    const Y = (v) => G.Y0 - v * G.pb;
    for (let i = 0; i < NM; i++) {
      const r = refs.tubos[i];
      const v = nivel(i), y = Y(v);
      r.liquido.setAttribute('y', y.toFixed(2));
      r.liquido.setAttribute('height', Math.max(0, G.Y0 + 14 - y).toFixed(2));
      r.ave.setAttribute('transform', `translate(${(G.cx[i] + 31).toFixed(2)} ${y.toFixed(2)}) scale(0.42) translate(-30 -54.5)`);
      r.ledge.setAttribute('y1', y.toFixed(2)); r.ledge.setAttribute('y2', y.toFixed(2));
      r.leitura.textContent = site.fmt(v, 2);
      const ym = Y(lerp(E.v0[i], pouso(i), P.cai));
      r.losango.setAttribute('transform', `translate(${(G.cx[i] - 33).toFixed(2)} ${ym.toFixed(2)})`);
      r.losango.style.opacity = P.losOp;
      r.fantasma.style.opacity = P.fant;
      r.chipA.style.opacity = P.chipA;
      r.chipB.style.opacity = P.chipB;
    }
    refs.contNum.textContent = site.fmt(Math.round(contador()));
    refs.oito.style.opacity = P.oito;
    refs.escudo.style.opacity = P.esc;
    refs.escudo.setAttribute('transform', `translate(${refs.escX} ${refs.escY}) scale(${(0.7 + 0.3 * P.esc).toFixed(3)})`);
    refs.escTexto.textContent = P.dp2 > 0.5 ? '\u03b5 = 2' : '\u03b5 = 8';
  }

  // the state of the blocks without GSAP (reduced motion and the first draw): mode 'cru', 'pilha' or 'corte'
  function blocos(modo) {
    for (const b of refs.blocos) {
      let dx = 0, sy = 1, op = 1;
      if (modo === 'pilha') {
        if (b.c > 0) { dx = -b.c * (G.bw + G.gxp); op = 0; } else { sy = 1 / 0.6; }
      } else if (modo === 'corte') {
        op = b.ordem < 3 ? 1 : 0.2;
      }
      b.in.setAttribute('transform', `translate(${dx} 0) scale(1 ${sy})`);
      b.in.setAttribute('opacity', op);
    }
  }

  function passo(k) {
    refs.passos.forEach((p, i) => { p.classList.toggle('ativo', i === k); p.classList.toggle('feito', i < k); });
    refs.descs.forEach((d, i) => { d.style.opacity = i === k ? 1 : 0; });
  }

  const cfg = {
    nome: 'abertura', css: ['cap-abertura'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 760 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      G.Y0 = G.ytop + 5 * G.pb;
      const numero = (txt) => `<b class="ab-n cc-num">${txt}</b>`;
      vista.innerHTML = `
        <ol class="ab-passos" aria-hidden="true">
          ${t.passos.map((p, i) => `<li data-p="${i}"><span class="ab-passo-ic">${site.icone(PASSO_IC[i], 17)}</span><span>${esc(p)}</span></li>`).join('')}
        </ol>
        <div class="ab-quadro">
          <svg class="ab-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <span class="cc-esquema ab-esquema">${esc(t.esquema)}</span>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="ab-leg" aria-hidden="true">
          <li><svg width="26" height="20" viewBox="-13 -16 26 20"><g transform="scale(0.4) translate(-30 -54.5)"><use href="#ab-ave-def"/></g></svg>${esc(t.legAve)}</li>
          <li><svg width="16" height="16" viewBox="-8 -8 16 16"><path d="M0 -7 L7 0 L0 7 L-7 0Z" fill="var(--ouro)" stroke="var(--nanquim)" stroke-width="1.3"/></svg>${esc(t.legLosango)}</li>
          <li><svg width="22" height="12" viewBox="0 0 22 12"><path d="M1 6 H21" stroke="var(--vermelho)" stroke-width="2" stroke-dasharray="3 3"/></svg>${esc(t.legFantasma)}</li>
          <li><svg width="22" height="12" viewBox="0 0 22 12"><path d="M1 6 H21" stroke="var(--sepia)" stroke-width="1.4" stroke-dasharray="6 4"/></svg>${esc(t.piso)}</li>
        </ul>
        <ul class="ab-numeros">
          <li><span class="ab-n-ic">${site.icone('scissors', 22)}</span><span class="ab-n-num">${numero(site.fmt(S0.mean))}<span class="ab-u">%</span></span><span class="ab-n-txt">${esc(t.n1)}</span></li>
          <li><span class="ab-n-ic">${site.icone('key-round', 22)}</span><span class="ab-n-num">${numero(site.fmt(F.anon.lo))}<span class="ab-a">${esc(t.ate)}</span>${numero(site.fmt(F.anon.hi))}<span class="ab-u">%</span></span><span class="ab-n-txt">${esc(t.n2)}</span></li>
          <li><span class="ab-n-ic">${site.icone('gauge', 22)}</span><span class="ab-n-num">${numero(site.fmt(F.f1.lo, 2))}<span class="ab-a">${esc(t.ate)}</span>${numero(site.fmt(F.f1.hi, 2))}</span><span class="ab-n-txt">${esc(t.n3)}</span></li>
        </ul>`;
      const svg = vista.querySelector('.ab-svg');
      const defs = el('defs', {}, svg);
      // the canary, drawn once (feet at 30,54.5 of a 64 box) and reused
      const ave = el('g', { id: 'ab-ave-def' }, defs);
      el('path', { d: 'M27 46 V54.5 M35 46 V54.5', stroke: '#e8843a', 'stroke-width': 2.6, 'stroke-linecap': 'round', fill: 'none' }, ave);
      el('path', { d: 'M15 35.5 L3.5 30 L5.5 43.5 Z', fill: '#b97f00', stroke: '#b97f00', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, ave);
      el('ellipse', { cx: 29, cy: 36.5, rx: 18.5, ry: 12.5, fill: '#f0b400' }, ave);
      el('circle', { cx: 43, cy: 24.5, r: 10.8, fill: '#f0b400' }, ave);
      el('path', { d: 'M51.4 21 L61 25.2 L51.4 29.4 Z', fill: '#e8843a', stroke: '#e8843a', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, ave);
      el('path', { d: 'M16.5 35.5 C24.5 28 37 30 41.5 40.5 C32 47.5 20.5 45.5 16.5 35.5 Z', fill: '#b97f00' }, ave);
      el('circle', { cx: 45, cy: 22.5, r: 2.5, fill: '#17222c' }, ave);
      el('circle', { cx: 45.9, cy: 21.6, r: 0.8, fill: '#f9f8f3' }, ave);
      const grade = el('pattern', { id: 'ab-grade', width: 20, height: 20, patternUnits: 'userSpaceOnUse' }, defs);
      el('circle', { cx: 2, cy: 2, r: 1, fill: `rgba(${COR.tinta}, 0.15)` }, grade);
      const fundo = el('rect', { x: 0, y: 0, width: G.W, height: G.H, fill: 'url(#ab-grade)', class: 'ab-fundo' }, svg);

      // ---- panel A, the training run
      const gA = el('g', { class: 'ab-A' }, svg);
      const cabA = el('text', { x: 4, y: 20, class: 'ab-t-peq ab-t-it' }, gA);
      cabA.textContent = t.epoca;
      const passoX = G.bw + G.gxp, passoY = G.bh + G.gyp;
      const blocos_ = [];
      for (let r = 0; r < 3; r++) {
        const yc = G.gy0 + r * passoY + G.bh / 2;
        const nr = el('text', { x: 14, y: yc + 5, 'text-anchor': 'middle', class: 'ab-t-peq ab-t-it ab-t-num' }, gA);
        nr.textContent = site.fmt(r + 1);
        for (let c = 0; c < 8; c++) {
          const xc = G.gx0 + c * passoX + G.bw / 2;
          const ext = el('g', { transform: `translate(${xc} ${yc})`, class: 'ab-blk-ext' }, gA);
          const inn = el('g', { class: 'ab-blk' }, ext);
          el('rect', { x: -G.bw / 2, y: -G.bh * 0.3, width: G.bw, height: G.bh * 0.6, rx: 3, fill: 'var(--ouro)', stroke: 'var(--nanquim)', 'stroke-width': 1.3 }, inn);
          blocos_.push({ ext, in: inn, r, c, ordem: r * 8 + c, xc, yc });
        }
      }
      // cut line and scissors after the third block of the first row
      const xCorte = G.gx0 + 3 * passoX - G.gxp / 2;
      const corte = el('g', { class: 'ab-corte', opacity: 0 }, gA);
      el('path', { d: `M${xCorte} ${G.gy0 - 8} V${G.gy0 + 3 * passoY - G.gyp + 6}`, stroke: 'var(--vermelho)', 'stroke-width': 2, 'stroke-dasharray': '5 4', fill: 'none' }, corte);
      const tes = el('svg', { x: xCorte - 12, y: G.gy0 - 32, width: 24, height: 24, viewBox: '0 0 24 24', fill: 'rgba(249,248,243,0.9)', stroke: 'var(--vermelho)', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, corte);
      tes.innerHTML = window.ICONES_TRACO.scissors;
      // shield
      const gradeFim = G.gx0 + 8 * passoX - G.gxp;
      const escX = (G.gx0 + G.bw + 24 + gradeFim) / 2, escY = G.gy0 + (3 * passoY - G.gyp) / 2 - 36;
      const escudo = el('g', { class: 'ab-escudo', opacity: 0 }, gA);
      const escIn = el('g', {}, escudo);
      const esc1 = el('svg', { x: -42, y: -48, width: 84, height: 84, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--nanquim)', 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, escIn);
      esc1.innerHTML = `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" fill="rgba(${COR.ouro}, 0.32)"/><path d="m9 12 2 2 4-4"/>`;
      const escTexto = el('text', { x: 0, y: 66, 'text-anchor': 'middle', class: 'ab-t-med' }, escIn);
      escTexto.textContent = '\u03b5 = 8';
      const escL1 = el('text', { x: 0, y: 66 + G.fs + 8, 'text-anchor': 'middle', class: 'ab-t-peq ab-t-it' }, escIn);
      escL1.textContent = t.escudo1 + ', (\u03b5, \u03b4)';
      const escL2 = el('text', { x: 0, y: 66 + 2 * (G.fs + 8), 'text-anchor': 'middle', class: 'ab-t-peq ab-t-it' }, escIn);
      escL2.textContent = t.escudo2;
      // the update counter
      const contRot = el('text', { x: 4, y: G.cRot, class: 'ab-t-peq ab-t-it' }, gA);
      contRot.textContent = t.contRot;
      const contNum = el('text', { x: 2, y: G.cNum, class: 'ab-t-grande ab-t-num' }, gA);
      const descs = t.desc.map((d) => {
        const x = el('text', { x: 4, y: G.cDes, class: 'ab-t-mono', opacity: 1 }, gA);
        x.textContent = d; x.style.opacity = 0;
        return x;
      });
      const oito = el('g', { class: 'ab-oito', opacity: 0 }, gA);
      const oitoR = el('rect', { x: 0, y: G.cNum - 40, width: 100, height: 32, rx: 16, fill: `rgba(${COR.ouro}, 0.28)`, stroke: 'var(--ouro-escuro)', 'stroke-width': 1.3 }, oito);
      const oitoT = el('text', { x: 0, y: G.cNum - 18, 'text-anchor': 'middle', class: 'ab-t-peq ab-t-forte' }, oito);
      oitoT.textContent = t.oito;
      // the pill takes the width of the word of the language and sits against the right edge of the grid
      const medida = (oitoT.getComputedTextLength ? oitoT.getComputedTextLength() : 0) || 9.4 * t.oito.length;
      const larguraOito = medida + 26;
      oitoR.setAttribute('width', larguraOito.toFixed(1));
      oitoR.setAttribute('x', (gradeFim - larguraOito).toFixed(1));
      oitoT.setAttribute('x', (gradeFim - larguraOito / 2).toFixed(1));

      // ---- panel B, the thermometers
      const gB = el('g', { class: 'ab-B', transform: `translate(${G.bx} ${G.by})` }, svg);
      const cabB = el('text', { x: 4, y: 20, class: 'ab-t-peq ab-t-sc' }, gB);
      cabB.textContent = t.cabB;
      const larg = G.cx[NM - 1] + 52 - G.axX;
      // grid lines, axis labels, chance floor
      for (let b = 0; b <= 5; b++) {
        const y = G.Y0 - b * G.pb;
        el('path', { d: `M${G.axX + 6} ${y} H${G.axX + larg}`, stroke: `rgba(${COR.tinta}, 0.1)`, 'stroke-width': 1 }, gB);
        const tx = el('text', { x: G.axX, y: y + 5, 'text-anchor': 'end', class: 'ab-t-peq ab-t-num' }, gB);
        tx.textContent = site.fmt(b);
      }
      const yPiso = G.Y0 - F.floor * G.pb;
      el('path', { d: `M${G.axX + 6} ${yPiso} H${G.axX + larg}`, stroke: 'var(--sepia)', 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, gB);
      if (bucket === 'largo') {
        const pt = el('text', { x: G.axX + 10, y: yPiso - 6, class: 'ab-t-peq ab-t-it' }, gB);
        pt.textContent = t.piso;
      }
      const tubos = [];
      for (let i = 0; i < NM; i++) {
        const cx = G.cx[i];
        const gt = el('g', { class: 'ab-tubo', 'data-i': i }, gB);
        const idc = `ab-clip-${i}`;
        const cp = el('clipPath', { id: idc }, gt);
        // glass: tube plus bulb, the clip keeps the liquid inside both
        const raioT = 17;
        const bulbo = G.Y0 + 6 + G.bulbR * 0.88;
        el('circle', { cx, cy: bulbo, r: G.bulbR }, cp);
        el('rect', { x: cx - 10, y: G.ytop - 4, width: 20, height: G.Y0 + 20 - G.ytop, rx: 10 }, cp);
        el('circle', { cx, cy: bulbo, r: G.bulbR + 6, fill: '#f4f3ee', stroke: 'var(--nanquim)', 'stroke-width': 1.6 }, gt);
        el('rect', { x: cx - raioT, y: G.ytop - 14, width: 2 * raioT, height: G.Y0 + 22 - G.ytop, rx: raioT, fill: '#f4f3ee', stroke: 'var(--nanquim)', 'stroke-width': 1.6 }, gt);
        el('rect', { x: cx - raioT + 1.2, y: G.Y0 - 34, width: 2 * raioT - 2.4, height: 48, fill: '#f4f3ee' }, gt);
        el('circle', { cx, cy: bulbo, r: G.bulbR, fill: 'var(--vermelho)' }, gt);
        const gl = el('g', { 'clip-path': `url(#${idc})` }, gt);
        const liquido = el('rect', { x: cx - 10, y: G.Y0, width: 20, height: 20, fill: 'var(--vermelho)' }, gl);
        el('rect', { x: cx - 6, y: G.ytop - 4, width: 3, height: G.Y0 - G.ytop + 10, rx: 1.5, fill: 'rgba(255,255,255,0.35)' }, gl);
        // ghost tick at the raw level, appears once the stack run begins
        const fantasma = el('path', { d: `M${cx - 24} ${G.Y0 - E.v0[i] * G.pb} H${cx + 24}`, stroke: 'var(--vermelho)', 'stroke-width': 2, 'stroke-dasharray': '3 3', opacity: 0 }, gt);
        fantasma.style.opacity = 0;
        const ledge = el('line', { x1: cx + 17, x2: cx + 50, y1: G.Y0, y2: G.Y0, stroke: 'var(--nanquim)', 'stroke-width': 1.5 }, gt);
        const aveG = el('g', { transform: `translate(${cx + 31} ${G.Y0}) scale(0.42) translate(-30 -54.5)` }, gt);
        el('use', { href: '#ab-ave-def' }, aveG);
        const leitura = el('text', { x: cx, y: G.ytop - 22, 'text-anchor': 'middle', class: 'ab-t-leitura ab-t-num' }, gt);
        const losango = el('g', {}, gt);
        el('path', { d: 'M8 0 H15', stroke: 'var(--nanquim)', 'stroke-width': 1.3, 'stroke-dasharray': '2 2' }, losango);
        el('path', { d: 'M0 -8 L8 0 L0 8 L-8 0Z', fill: 'var(--ouro)', stroke: 'var(--nanquim)', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, losango);
        losango.style.opacity = 0;
        // chips above the tube: the drop (red) and the control's share (canary)
        const chipA = el('g', { class: 'ab-chip ab-chip-a' }, gt);
        el('rect', { x: cx - 36, y: 32, width: 72, height: 26, rx: 13, fill: `rgba(${COR.verm}, 0.13)`, stroke: 'var(--vermelho)', 'stroke-width': 1.3 }, chipA);
        const chipAt = el('text', { x: cx, y: 50, 'text-anchor': 'middle', class: 'ab-t-peq ab-t-forte ab-t-num', fill: 'var(--vermelho)' }, chipA);
        chipAt.textContent = '\u2212' + site.fmt(F.cut[i], 1) + '%';
        const chipB = el('g', { class: 'ab-chip ab-chip-b' }, gt);
        el('rect', { x: cx - 36, y: 32, width: 72, height: 26, rx: 13, fill: `rgba(${COR.ouro}, 0.3)`, stroke: 'var(--ouro-escuro)', 'stroke-width': 1.3 }, chipB);
        const chipBt = el('text', { x: cx + 9, y: 50, 'text-anchor': 'middle', class: 'ab-t-peq ab-t-forte ab-t-num', fill: 'var(--nanquim)' }, chipB);
        chipBt.textContent = site.fmt(S0.share[i]) + '%';
        const chipBi = el('svg', { x: cx - 30, y: 38, width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--nanquim)', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, chipB);
        chipBi.innerHTML = window.ICONES_TRACO.scissors;
        // model name, two lines
        const partes = F.models[i].split(' ');
        const ult = partes.pop();
        const nome1 = el('text', { x: cx, y: bulbo + G.bulbR + 20, 'text-anchor': 'middle', class: 'ab-t-peq ab-t-forte' }, gt);
        nome1.textContent = partes.join(' ');
        const nome2 = el('text', { x: cx, y: bulbo + G.bulbR + 20 + G.fs + 3, 'text-anchor': 'middle', class: 'ab-t-peq' }, gt);
        nome2.textContent = ult;
        // hit area for the tip
        el('rect', { class: 'ab-acerto', x: cx - 52, y: 26, width: 104, height: bulbo + G.bulbR + 50 - 26, fill: 'transparent' }, gt);
        tubos.push({ liquido, ave: aveG, ledge, leitura, losango, fantasma, chipA, chipB, gt });
      }
      refs = {
        tubos, blocos: blocos_, contNum, oito, escudo, escTexto, escX, escY, corte, cabA, descs, fundo,
        passos: [...vista.querySelectorAll('.ab-passos li')],
        numeros: vista.querySelector('.ab-numeros'),
      };
      P = { sobe: 1, queda: 1, dp1: 1, dp2: 1, cai: 1, losOp: 1, fant: 1, chipA: 0, chipB: 1, oito: 0, esc: 1, c0: 1, c1: 1, c2: 1 };
      blocos('pilha');
      aplicar();
      // tips on the tubes
      const quadro = vista.querySelector('.ab-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('.ab-tubo');
        if (!alvo) { dica.hidden = true; return; }
        const i = +alvo.dataset.i;
        dica.innerHTML = t.dica({ nome: F.models[i], v0: site.fmt(E.v0[i], 2), v1: site.fmt(E.v1[i], 2), v2: site.fmt(E.v2[i], 2), v3: site.fmt(E.v3[i], 2), cut: site.fmt(F.cut[i], 1), share: site.fmt(S0.share[i]) });
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), a = alvo.getBoundingClientRect();
        const x = (a.left + a.width / 2 - q.left) / q.width;
        dica.style.left = (100 * x).toFixed(2) + '%';
        dica.style.top = (100 * (a.top - q.top + 80) / q.height).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-88%' : x < 0.25 ? '-12%' : '-50%'}, 0)`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });
      return refs;
    },

    final({ refs: r }) {
      P = { sobe: 1, queda: 1, dp1: 1, dp2: 1, cai: 1, losOp: 1, fant: 1, chipA: 0, chipB: 1, oito: 0, esc: 1, c0: 1, c1: 1, c2: 1 };
      blocos('pilha');
      aplicar();
      refs.corte.setAttribute('opacity', 0);
      passo(3);
    },

    animar({ gsap, refs: r }) {
      const tl = gsap.timeline({ paused: true, onUpdate: aplicar });
      const todos = refs.blocos;
      const ins = todos.map((b) => b.in);
      P = { sobe: 0, queda: 0, dp1: 0, dp2: 0, cai: 0, losOp: 0, fant: 0, chipA: 0, chipB: 0, oito: 0, esc: 0, c0: 0, c1: 0, c2: 0 };
      blocos('cru');
      aplicar();
      gsap.set(ins, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' });
      gsap.set(refs.tubos.map((k) => k.gt), { opacity: 0, y: 14 });
      gsap.set(refs.fundo, { opacity: 0 });
      gsap.set(refs.corte, { opacity: 0 });
      tl.call(() => { passo(-1); }, null, 0);
      tl.to(refs.fundo, { opacity: 1, duration: 0.6 }, 0);
      tl.to(refs.tubos.map((k) => k.gt), { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', stagger: 0.08 }, 0.1);

      // 1. raw fine-tuning: blocks fill the run, the counter climbs to 2,400 and the levels rise to V0
      tl.call(() => passo(0), null, 0.35);
      tl.to(ins, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.8)', stagger: 0.032 }, 0.5);
      tl.to(P, { c0: 1, duration: 1.5, ease: 'none' }, 0.5);
      tl.to(P, { sobe: 1, duration: 1.6, ease: 'power2.out' }, 0.8);

      // 2. QLoRA with large lots: each row folds into one block (8x fewer updates), levels fall to V1
      const T1 = 3.1;
      tl.call(() => passo(1), null, T1);
      for (const b of todos) {
        if (b.c === 0) {
          tl.to(b.in, { scaleY: 1 / 0.6, duration: 0.8, ease: 'power2.inOut' }, T1 + 0.2);
        } else {
          tl.to(b.in, { x: -b.c * (G.bw + G.gxp), opacity: 0, duration: 0.8, ease: 'power3.inOut' }, T1 + 0.05 * (b.c - 1));
        }
      }
      tl.to(P, { c1: 1, duration: 1.0, ease: 'power2.inOut' }, T1 + 0.1);
      tl.to(P, { oito: 1, duration: 0.4 }, T1 + 0.9);
      tl.to(P, { fant: 1, duration: 0.3 }, T1);
      tl.to(P, { queda: 1, duration: 1.3, ease: 'power2.inOut' }, T1 + 0.2);
      tl.to(P, { chipA: 1, duration: 0.5 }, T1 + 1.5);

      // 3. the raw run stopped early, at about 300 updates: a diamond falls to its share of the drop
      const T2 = 6.4;
      tl.call(() => passo(2), null, T2);
      tl.to(P, { oito: 0, duration: 0.3 }, T2);
      for (const b of todos) {
        if (b.c === 0) tl.to(b.in, { scaleY: 1, duration: 0.5, ease: 'power2.inOut' }, T2);
        else tl.to(b.in, { x: 0, opacity: b.ordem < 3 ? 1 : 0.2, duration: 0.55, ease: 'power3.out' }, T2 + 0.04 * b.c);
      }
      tl.to(todos.filter((b) => b.c === 0 && b.ordem >= 3).map((b) => b.in), { opacity: 0.2, duration: 0.4 }, T2 + 0.55);
      tl.to(refs.corte, { opacity: 1, duration: 0.3 }, T2 + 0.9);
      tl.fromTo(refs.corte, { y: -6 }, { y: 0, duration: 0.35, ease: 'back.out(3)' }, T2 + 0.9);
      tl.to(P, { c2: 1, duration: 0.9, ease: 'none' }, T2 + 0.4);
      tl.to(P, { losOp: 1, duration: 0.3 }, T2 + 1.1);
      tl.to(P, { chipA: 0, duration: 0.3 }, T2 + 1.1);
      tl.to(P, { cai: 1, duration: 1.5, ease: 'power2.inOut' }, T2 + 1.3);
      tl.to(P, { chipB: 1, duration: 0.5 }, T2 + 2.5);

      // 4. DP-SGD on top of the stack: the shield, and the levels barely move
      const T3 = 10.3;
      tl.call(() => passo(3), null, T3);
      tl.to(refs.corte, { opacity: 0, duration: 0.3 }, T3);
      for (const b of todos) {
        if (b.c === 0) tl.to(b.in, { scaleY: 1 / 0.6, opacity: 1, duration: 0.6, ease: 'power2.inOut' }, T3 + 0.1);
        else tl.to(b.in, { x: -b.c * (G.bw + G.gxp), opacity: 0, duration: 0.6, ease: 'power3.inOut' }, T3 + 0.04 * b.c);
      }
      tl.to(P, { esc: 1, duration: 0.6, ease: 'back.out(2)' }, T3 + 0.5);
      tl.to(P, { dp1: 1, duration: 0.9, ease: 'power2.inOut' }, T3 + 0.8);
      tl.to(P, { dp2: 1, duration: 0.9, ease: 'power2.inOut' }, T3 + 2.2);
      tl.to(refs.numeros.querySelectorAll('li'), { scale: 1.015, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.inOut', stagger: 0.12 }, T3 + 3.4);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
