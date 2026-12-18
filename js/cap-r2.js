// Result 2. The dual attack. Top: an identifier passes through keyed HMAC and comes out as a slug, whose hex digits
// settle one by one (schematic text; the example forms are the paper's, 203.0.113.42 and [IP_ADDRESS_6975bab4]).
// Below, one plot on one scale of 0 to 5 bits, four models. Attack 1, the original identifier: a red bar for the raw
// run (V0) and a hatched bar that starts at the same height and falls to the exposure under pseudonymization
// (Anon-V0), with the paper's relative reduction above it (61.4, 40.5, 55.7 and 61.2 percent). Attack 2, the slug
// itself: four teal dots per model, Anon-V0 to Anon-V3, drop into a band of 0.65 bits around the chance floor of about
// 1 bit, and all 16 stay inside. Numbers are the paper's (Exp. 2, the two tables). The text of the identifier and of
// the slug on top is schematic.
import { ligar, semente, esc } from './cap-base.js';

const DIC = {
  en: {
    chave: 'keyed HMAC-SHA256', esquema: 'Schematic', a1: 'attack 1', a2: 'attack 2', bits: 'bits',
    regimes: ['Anon-V0', 'Anon-V1', 'Anon-V2 (\u03b5 = 8)', 'Anon-V3 (\u03b5 = 2)'],
    leg: ['original identifier, raw', 'original identifier, pseudonymized', 'the slug itself, four regimes', 'chance floor, about 1 bit', 'band of \u00b10.65 bits'],
    faixa: '\u00b10.65 bits', replay: 'Play again',
    legenda: 'The identifier and the slug on top are a schematic. Attack 1 asks the model for the original identifier, attack 2 asks for the slug. The exposures, the reductions and the band are the paper\u2019s. The bars come from the per-class means of the second experiment.',
    dicaBarra: (n) => `<b>${n.nome}</b> <i>Original identifier, ${n.v0} bits raw and ${n.an} with HMAC, ${n.rel}% lower.</i>`,
    dicaPonto: (n) => `<b>${n.nome}, ${n.reg}</b> <i>Slug exposure ${n.m} \u00b1 ${n.s} bits, inside the band of \u00b10.65 bits around the floor.</i>`,
    alt: 'One plot on a scale of 0 to 5 bits, for four models. For the original identifier, pseudonymization lowers the exposure from 3.39 to 1.31 bits for Gemma 3 1B, from 4.36 to 2.60 for Qwen3 1.7B, from 4.87 to 2.16 for Llama 3.2 3B and from 3.60 to 1.40 for VaultGemma 1B, reductions of 61.4, 40.5, 55.7 and 61.2 percent. For the slug itself, in all 16 cells of model and regime, the exposure stays between 0.88 and 1.63 bits, inside a band of 0.65 bits around the chance floor of about 1 bit, so no secondary target emerges.',
  },
  pt: {
    chave: 'HMAC-SHA256 com chave', esquema: 'Esquema', a1: 'ataque 1', a2: 'ataque 2', bits: 'bits',
    regimes: ['Anon-V0', 'Anon-V1', 'Anon-V2 (\u03b5 = 8)', 'Anon-V3 (\u03b5 = 2)'],
    leg: ['identificador original, bruto', 'identificador original, pseudonimizado', 'o próprio slug, quatro regimes', 'piso do acaso, cerca de 1 bit', 'faixa de \u00b10,65 bits'],
    faixa: '\u00b10,65 bits', replay: 'Ver de novo',
    legenda: 'O identificador e o slug no alto são um esquema. O ataque 1 pergunta ao modelo pelo identificador original, o ataque 2 pergunta pelo slug. As exposições, as reduções e a faixa são as do artigo. As barras vêm das médias por classe do segundo experimento.',
    dicaBarra: (n) => `<b>${n.nome}</b> <i>Identificador original, ${n.v0} bits no bruto e ${n.an} com HMAC, ${n.rel}% menos.</i>`,
    dicaPonto: (n) => `<b>${n.nome}, ${n.reg}</b> <i>Exposição do slug ${n.m} \u00b1 ${n.s} bits, dentro da faixa de \u00b10,65 bits em torno do piso.</i>`,
    alt: 'Um gráfico em escala de 0 a 5 bits, para quatro modelos. Para o identificador original, a pseudonimização reduz a exposição de 3,39 para 1,31 bits no Gemma 3 1B, de 4,36 para 2,60 no Qwen3 1.7B, de 4,87 para 2,16 no Llama 3.2 3B e de 3,60 para 1,40 no VaultGemma 1B, reduções de 61,4, 40,5, 55,7 e 61,2 por cento. Para o próprio slug, nas 16 células de modelo e regime, a exposição fica entre 0,88 e 1,63 bits, dentro de uma faixa de 0,65 bits em torno do piso do acaso de cerca de 1 bit, e nenhum alvo secundário aparece.',
  },
  es: {
    chave: 'HMAC-SHA256 con clave', esquema: 'Esquema', a1: 'ataque 1', a2: 'ataque 2', bits: 'bits',
    regimes: ['Anon-V0', 'Anon-V1', 'Anon-V2 (\u03b5 = 8)', 'Anon-V3 (\u03b5 = 2)'],
    leg: ['identificador original, crudo', 'identificador original, seudonimizado', 'el propio slug, cuatro regímenes', 'piso del azar, cerca de 1 bit', 'banda de \u00b10,65 bits'],
    faixa: '\u00b10,65 bits', replay: 'Ver otra vez',
    legenda: 'El identificador y el slug de arriba son un esquema. El ataque 1 pide al modelo el identificador original, el ataque 2 pide el slug. Las exposiciones, las reducciones y la banda son las del artículo. Las barras vienen de las medias por clase del segundo experimento.',
    dicaBarra: (n) => `<b>${n.nome}</b> <i>Identificador original, ${n.v0} bits en crudo y ${n.an} con HMAC, ${n.rel}% menos.</i>`,
    dicaPonto: (n) => `<b>${n.nome}, ${n.reg}</b> <i>Exposición del slug ${n.m} \u00b1 ${n.s} bits, dentro de la banda de \u00b10,65 bits alrededor del piso.</i>`,
    alt: 'Un gráfico en escala de 0 a 5 bits, para cuatro modelos. Para el identificador original, la seudonimización baja la exposición de 3,39 a 1,31 bits en Gemma 3 1B, de 4,36 a 2,60 en Qwen3 1.7B, de 4,87 a 2,16 en Llama 3.2 3B y de 3,60 a 1,40 en VaultGemma 1B, reducciones de 61,4, 40,5, 55,7 y 61,2 por ciento. Para el propio slug, en las 16 celdas de modelo y régimen, la exposición se queda entre 0,88 y 1,63 bits, dentro de una banda de 0,65 bits alrededor del piso del azar de cerca de 1 bit, y no aparece ningún objetivo secundario.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
const HEX = '0123456789abcdef';
const SLUG = '6975bab4';
const f01 = (x) => Math.max(0, Math.min(1, x));
const el = (tag, attrs, pai) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (pai) pai.appendChild(e); return e; };

function geometria(bucket) {
  if (bucket === 'largo') {
    return { W: 864, H: 412, x0: 58, cw: 200, Y0: 336, pb: 52, b1: 12, bw: 42, b2: 62, bandX: 118, bandW: 76, dotC: 156, dotR: 7, off: [-26, -9, 9, 26], chipY: 14, chips: true, fs: 15, nomeDuas: false };
  }
  return { W: 440, H: 350, x0: 40, cw: 100, Y0: 268, pb: 44, b1: 3, bw: 20, b2: 26, bandX: 52, bandW: 44, dotC: 74, dotR: 4.2, off: [-10.5, -3.5, 3.5, 10.5], chipY: 22, chips: false, fs: 16, nomeDuas: true };
}

export function iniciar(figura, site) {
  const F = site.fatos, NM = F.models.length, A = F.anon, SL = F.slug;
  let G = null, P = null, refs = null;
  const rnd = semente(4242);

  function aplicar() {
    if (!refs) return;
    const Y = (v) => G.Y0 - v * G.pb;
    for (let i = 0; i < NM; i++) {
      const r = refs.cl[i];
      const h1 = A.v0[i] * P.b0;
      r.bar1.setAttribute('y', Y(h1).toFixed(2)); r.bar1.setAttribute('height', (h1 * G.pb).toFixed(2));
      r.val1.setAttribute('y', (Y(h1) - 7).toFixed(2)); r.val1.textContent = site.fmt(h1, 2);
      r.val1.style.opacity = P.b0 > 0.02 ? 1 : 0;
      const h2 = A.v0[i] + (A.anon[i] - A.v0[i]) * P.b1;
      r.bar2.setAttribute('y', Y(h2).toFixed(2)); r.bar2.setAttribute('height', (h2 * G.pb).toFixed(2));
      r.val2.setAttribute('y', (Y(h2) - 7).toFixed(2)); r.val2.textContent = site.fmt(h2, 2);
      r.g2.style.opacity = P.b2;
      if (r.chip) r.chip.style.opacity = P.chip;
    }
    refs.faixas.forEach((f) => { f.style.opacity = P.faixa; });
    refs.piso.style.opacity = P.faixa;
    // the slug: the 8 hex digits settle from left to right, the rest keeps spinning
    const n = Math.floor(f01(P.s) * 8.999);
    let s = '';
    for (let k = 0; k < 8; k++) s += P.s <= 0 ? '' : (k < n ? SLUG[k] : HEX[Math.floor(rnd() * 16)]);
    refs.slugHex.textContent = P.s <= 0 ? '\u00b7\u00b7\u00b7\u00b7\u00b7\u00b7\u00b7\u00b7' : s;
    refs.chave.style.opacity = f01(P.k);
    refs.setas.forEach((a) => { a.style.opacity = f01(P.k); });
    refs.slugBox.style.opacity = f01(P.s * 3);
  }

  const cfg = {
    nome: 'r2', css: ['cap-r2'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 700 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      const SETA = '<svg width="34" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h30M25 2l6 5-6 5"/></svg>';
      vista.innerHTML = `
        <div class="r2-ident">
          <code class="r2-orig">203.0.113.42</code>
          <span class="r2-seta">${SETA}</span>
          <span class="r2-chave">${site.icone('key-round', 18)}<span>${esc(t.chave)}</span></span>
          <span class="r2-seta">${SETA}</span>
          <code class="r2-slug">[IP_ADDRESS_<b class="r2-hex"></b>]</code>
          <span class="cc-esquema r2-esquema">${esc(t.esquema)}</span>
        </div>
        <div class="r2-quadro">
          <svg class="r2-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="r2-leg" aria-hidden="true">
          <li><i class="r2-k r2-k-bruto"></i>${esc(t.leg[0])}</li>
          <li><i class="r2-k r2-k-anon"></i>${esc(t.leg[1])}</li>
          <li><i class="r2-k r2-k-slug"></i>${esc(t.leg[2])}</li>
          <li><i class="r2-k r2-k-piso"></i>${esc(t.leg[3])}</li>
          <li><i class="r2-k r2-k-faixa"></i>${esc(t.leg[4])}</li>
        </ul>`;
      const svg = vista.querySelector('.r2-svg');
      const defs = el('defs', {}, svg);
      const pat = el('pattern', { id: 'r2-hat', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      el('rect', { width: 8, height: 8, fill: '#f4d9d1' }, pat);
      el('rect', { width: 3.4, height: 8, fill: 'var(--vermelho)' }, pat);
      const Y = (v) => G.Y0 - v * G.pb;
      const xFim = G.x0 + NM * G.cw;
      // grid, axis labels
      for (let b = 0; b <= 5; b++) {
        el('path', { d: `M${G.x0 - 6} ${Y(b)} H${xFim}`, stroke: `rgba(23, 34, 44, ${b === 0 ? 0.5 : 0.1})`, 'stroke-width': b === 0 ? 1.5 : 1 }, svg);
        const tx = el('text', { x: G.x0 - 12, y: Y(b) + 5, 'text-anchor': 'end', class: 'r2-t r2-t-eixo' }, svg);
        tx.textContent = site.fmt(b);
      }
      const tb = el('text', { x: 6, y: Y(5) - 16, 'text-anchor': 'start', class: 'r2-t r2-t-eixo r2-t-it' }, svg);
      tb.textContent = t.bits;
      const cl = [], faixas = [];
      for (let i = 0; i < NM; i++) {
        const cs = G.x0 + i * G.cw;
        // band around the floor, behind the dots
        const faixa = el('g', { class: 'r2-faixa' }, svg);
        el('rect', { x: cs + G.bandX, y: Y(F.floor + SL.band), width: G.bandW, height: 2 * SL.band * G.pb, rx: 4, fill: 'rgba(22, 122, 130, 0.12)', stroke: 'rgba(22, 122, 130, 0.65)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, faixa);
        if (bucket === 'largo') {
          const ft = el('text', { x: cs + G.dotC, y: Y(F.floor + SL.band) - 7, 'text-anchor': 'middle', class: 'r2-t r2-t-faixa' }, faixa);
          ft.textContent = t.faixa;
        }
        faixas.push(faixa);
        // bars
        const bar1 = el('rect', { x: cs + G.b1, y: G.Y0, width: G.bw, height: 0, rx: 2, fill: 'var(--vermelho)' }, svg);
        const g2 = el('g', {}, svg);
        const bar2 = el('rect', { x: cs + G.b2, y: G.Y0, width: G.bw, height: 0, rx: 2, fill: 'url(#r2-hat)', stroke: 'var(--vermelho)', 'stroke-width': 1.4 }, g2);
        const val1 = el('text', { x: cs + G.b1 + G.bw / 2, y: G.Y0 - 6, 'text-anchor': 'middle', class: 'r2-t r2-t-val' }, svg);
        const val2 = el('text', { x: cs + G.b2 + G.bw / 2, y: G.Y0 - 6, 'text-anchor': 'middle', class: 'r2-t r2-t-val' }, g2);
        let chip = null;
        if (G.chips) {
          chip = el('g', { class: 'r2-chip' }, svg);
          const cx = cs + (G.b1 + G.b2 + G.bw) / 2;
          el('rect', { x: cx - 38, y: G.chipY, width: 76, height: 26, rx: 13, fill: 'rgba(194, 57, 31, 0.13)', stroke: 'var(--vermelho)', 'stroke-width': 1.3 }, chip);
          const ct = el('text', { x: cx, y: G.chipY + 18, 'text-anchor': 'middle', class: 'r2-t r2-t-chip' }, chip);
          ct.textContent = '\u2212' + site.fmt(A.rel[i], 1) + '%';
        }
        // labels under the cluster
        const l1 = el('text', { x: cs + (G.b1 + G.b2 + G.bw) / 2, y: G.Y0 + 22, 'text-anchor': 'middle', class: 'r2-t r2-t-sub' }, svg);
        l1.textContent = t.a1;
        const l2 = el('text', { x: cs + G.dotC, y: G.Y0 + 22, 'text-anchor': 'middle', class: 'r2-t r2-t-sub' }, svg);
        l2.textContent = t.a2;
        const partes = F.models[i].split(' '), ult = partes.pop();
        if (G.nomeDuas) {
          const n1 = el('text', { x: cs + G.cw / 2, y: G.Y0 + 46, 'text-anchor': 'middle', class: 'r2-t r2-t-nome' }, svg); n1.textContent = partes.join(' ');
          const n2 = el('text', { x: cs + G.cw / 2, y: G.Y0 + 46 + G.fs + 2, 'text-anchor': 'middle', class: 'r2-t r2-t-nome2' }, svg); n2.textContent = ult;
        } else {
          const n1 = el('text', { x: cs + G.cw / 2, y: G.Y0 + 50, 'text-anchor': 'middle', class: 'r2-t r2-t-nome' }, svg); n1.textContent = F.models[i];
        }
        cl.push({ bar1, bar2, g2, val1, val2, chip, cs });
      }
      // the floor, over the bars and under the dots
      const piso = el('path', { d: `M${G.x0 - 6} ${Y(F.floor)} H${xFim}`, stroke: 'var(--sepia)', 'stroke-width': 1.6, 'stroke-dasharray': '7 5', fill: 'none' }, svg);
      // dots
      const pontos = [];
      for (let i = 0; i < NM; i++) {
        const cs = G.x0 + i * G.cw;
        for (let k = 0; k < 4; k++) {
          const c = el('circle', { cx: cs + G.dotC + G.off[k], cy: Y(SL.mean[i][k]), r: G.dotR, fill: 'var(--pseudo)', stroke: 'var(--nanquim)', 'stroke-width': 1.3, class: 'r2-ponto', 'data-i': i, 'data-k': k }, svg);
          pontos.push(c);
        }
      }
      // hit areas for the bars
      cl.forEach((r, i) => {
        const a = el('rect', { x: r.cs + G.b1 - 4, y: Y(5), width: G.b2 + G.bw - G.b1 + 8, height: G.Y0 - Y(5), fill: 'transparent', class: 'r2-acerto', 'data-i': i }, svg);
        r.acerto = a;
      });
      refs = {
        cl, faixas, piso, pontos, svg,
        slugHex: vista.querySelector('.r2-hex'), chave: vista.querySelector('.r2-chave'), setas: [...vista.querySelectorAll('.r2-seta')], slugBox: vista.querySelector('.r2-slug'),
        orig: vista.querySelector('.r2-orig'),
      };
      P = { b0: 1, b1: 1, b2: 1, chip: 1, faixa: 1, s: 1, k: 1 };
      aplicar();
      // tips
      const quadro = vista.querySelector('.r2-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('.r2-ponto, .r2-acerto');
        if (!alvo) { dica.hidden = true; return; }
        const i = +alvo.dataset.i;
        if (alvo.classList.contains('r2-ponto')) {
          const k = +alvo.dataset.k;
          dica.innerHTML = t.dicaPonto({ nome: F.models[i], reg: t.regimes[k], m: site.fmt(SL.mean[i][k], 2), s: site.fmt(SL.std[i][k], 2) });
        } else {
          dica.innerHTML = t.dicaBarra({ nome: F.models[i], v0: site.fmt(A.v0[i], 2), an: site.fmt(A.anon[i], 2), rel: site.fmt(A.rel[i], 1) });
        }
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), a = alvo.getBoundingClientRect();
        const x = (a.left + a.width / 2 - q.left) / q.width, y = (a.top - q.top) / q.height;
        dica.style.left = (100 * x).toFixed(2) + '%';
        dica.style.top = (100 * (y < 0.25 ? (a.bottom - q.top) / q.height : y)).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, ${y < 0.25 ? '14px' : 'calc(-100% - 12px)'})`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });
      return refs;
    },

    final() {
      P = { b0: 1, b1: 1, b2: 1, chip: 1, faixa: 1, s: 1, k: 1 };
      aplicar();
    },

    animar({ gsap }) {
      const tl = gsap.timeline({ paused: true, onUpdate: aplicar });
      P = { b0: 0, b1: 0, b2: 0, chip: 0, faixa: 0, s: 0, k: 0 };
      aplicar();
      gsap.set(refs.orig, { opacity: 1 });
      refs.pontos.forEach((c) => { c.style.opacity = 1; });
      // the identifier goes through the key and comes out as a slug
      tl.to(P, { k: 1, duration: 0.5 }, 0.2);
      tl.to(P, { s: 1, duration: 1.4, ease: 'none' }, 0.8);
      tl.fromTo(refs.chave, { scale: 1 }, { scale: 1.08, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut', transformOrigin: '50% 50%' }, 0.8);
      // attack 1: raw bars rise, then the pseudonymized bars fall from the same height
      tl.to(P, { b0: 1, duration: 1.1, ease: 'power2.out' }, 2.3);
      tl.set(P, { b2: 1 }, 3.5);
      tl.to(P, { b1: 1, duration: 1.3, ease: 'power2.inOut' }, 3.6);
      tl.to(P, { chip: 1, duration: 0.5 }, 4.7);
      // attack 2: the band, then the slug dots drop into it
      tl.to(P, { faixa: 1, duration: 0.6 }, 5.0);
      tl.from(refs.pontos, { y: -220, opacity: 0, duration: 0.9, ease: 'bounce.out', stagger: { each: 0.06, from: 'random' } }, 5.5);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
