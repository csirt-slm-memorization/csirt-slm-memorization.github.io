// Result 1. The control, model by model. Each row is one model. A strip of 24 cells is a schematic of the raw run;
// it is lit up to the point where the run is stopped, at about 300 of about 2,400 updates, and the rest is left dim.
// Beside it a gauge runs from 0 to 150 percent and fills to the share of the V0 to V1 drop that the stopped run
// reproduces (89, 114, 132 and 66 percent, mean 100). Up to 100 percent the bar is canary; past 100 it is hatched,
// because stopping early then lowered exposure more than the whole stack did. The 100 percent line is where the mean
// lands. Below, two facts of the same experiment: the mean drop in bits and the DP-SGD steps that add no significant
// further reduction. Numbers are the paper's (Exp. 1, decomposition paragraph and Table 1). The strip is schematic.
import { ligar, esc, contar } from './cap-base.js';

const DIC = {
  en: {
    titulo: 'Share of the drop that stopping the raw run early reproduces',
    media: 'mean', de: (a, b) => `from ${a} to ${b} bits`, ate: 'to',
    f1: (n) => `mean drop of ${n.m} bits, from ${n.lo} to ${n.hi} across the four models`,
    f2: 'DP-SGD at \u03b5 = 8 and \u03b5 = 2 adds (\u03b5, \u03b4), with no significant further reduction',
    esquema: 'Schematic', replay: 'Play again',
    legenda: 'Each strip is a schematic of the raw run, lit up to the point where it stops, about 300 of about 2,400 updates. The percentages, the exposures and the drops are the paper\u2019s. A bar passes 100% when stopping early lowers exposure more than the stack does.',
    dica: (n) => `<b>${n.nome}</b> <i>Stopping the raw run at about 300 updates reproduces ${n.share}% of the drop from ${n.v0} to ${n.v1} bits${n.mais ? ', more than the stack itself' : ''}.</i>`,
    alt: 'Four gauges, one per model, show the share of the drop in mean exposure, from the raw run to the QLoRA large-lot stack, that the raw run reproduces when it is stopped at about 300 of about 2,400 updates. Gemma 3 1B reproduces 89 percent, Qwen3 1.7B 114 percent, Llama 3.2 3B 132 percent and VaultGemma 1B 66 percent, with a mean of 100 percent. The mean drop is 1.98 bits, from 1.65 to 2.37 across the models. DP-SGD at epsilon 8 and 2 adds the formal guarantee, with no significant further reduction.',
  },
  pt: {
    titulo: 'Parte da queda que a execução bruta interrompida antes reproduz',
    media: 'média', de: (a, b) => `de ${a} a ${b} bits`, ate: 'a',
    f1: (n) => `queda média de ${n.m} bits, de ${n.lo} a ${n.hi} entre os quatro modelos`,
    f2: 'O DP-SGD com \u03b5 = 8 e \u03b5 = 2 acrescenta (\u03b5, \u03b4), sem redução adicional significativa',
    esquema: 'Esquema', replay: 'Ver de novo',
    legenda: 'Cada faixa é um esquema da execução bruta, acesa até o ponto em que ela para, cerca de 300 de cerca de 2.400 atualizações. As porcentagens, as exposições e as quedas são as do artigo. Uma barra passa de 100% quando interromper antes reduz a exposição mais do que a pilha.',
    dica: (n) => `<b>${n.nome}</b> <i>Interromper a execução bruta em cerca de 300 atualizações reproduz ${n.share}% da queda de ${n.v0} para ${n.v1} bits${n.mais ? ', mais do que a própria pilha' : ''}.</i>`,
    alt: 'Quatro medidores, um por modelo, mostram a parte da queda da exposição média, da execução bruta para a pilha QLoRA de lotes grandes, que a execução bruta reproduz quando é interrompida em cerca de 300 de cerca de 2.400 atualizações. O Gemma 3 1B reproduz 89 por cento, o Qwen3 1.7B 114 por cento, o Llama 3.2 3B 132 por cento e o VaultGemma 1B 66 por cento, com média de 100 por cento. A queda média é de 1,98 bits, de 1,65 a 2,37 entre os modelos. O DP-SGD com epsilon 8 e 2 acrescenta a garantia formal, sem redução adicional significativa.',
  },
  es: {
    titulo: 'Parte de la caída que reproduce la ejecución cruda detenida antes',
    media: 'media', de: (a, b) => `de ${a} a ${b} bits`, ate: 'a',
    f1: (n) => `caída media de ${n.m} bits, de ${n.lo} a ${n.hi} entre los cuatro modelos`,
    f2: 'DP-SGD con \u03b5 = 8 y \u03b5 = 2 añade (\u03b5, \u03b4), sin reducción adicional significativa',
    esquema: 'Esquema', replay: 'Ver otra vez',
    legenda: 'Cada franja es un esquema de la ejecución cruda, encendida hasta el punto en que se detiene, cerca de 300 de cerca de 2.400 actualizaciones. Los porcentajes, las exposiciones y las caídas son los del artículo. Una barra pasa de 100% cuando detener antes reduce la exposición más que la pila.',
    dica: (n) => `<b>${n.nome}</b> <i>Detener la ejecución cruda en cerca de 300 actualizaciones reproduce ${n.share}% de la caída de ${n.v0} a ${n.v1} bits${n.mais ? ', más que la propia pila' : ''}.</i>`,
    alt: 'Cuatro medidores, uno por modelo, muestran la parte de la caída de la exposición media, de la ejecución cruda a la pila QLoRA de lotes grandes, que reproduce la ejecución cruda cuando se detiene en cerca de 300 de cerca de 2.400 actualizaciones. Gemma 3 1B reproduce 89 por ciento, Qwen3 1.7B 114 por ciento, Llama 3.2 3B 132 por ciento y VaultGemma 1B 66 por ciento, con una media de 100 por ciento. La caída media es de 1,98 bits, de 1,65 a 2,37 entre los modelos. DP-SGD con epsilon 8 y 2 añade la garantía formal, sin reducción adicional significativa.',
  },
};

const MAX = 150;                      // the gauge runs from 0 to 150 percent
const CELULAS = 24, LIGADAS = 3;      // schematic strip: 3 of 24 cells, about 300 of about 2,400 updates

export function iniciar(figura, site) {
  const F = site.fatos, M = F.matched, E = F.exposure;
  let refs = null;

  const cfg = {
    nome: 'r1', css: ['cap-r1'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 600 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t }) {
      const pct = (v) => (100 * v / MAX).toFixed(3) + '%';
      vista.innerHTML = `
        <div class="r1-cab"><span class="r1-titulo">${esc(t.titulo)}</span><span class="cc-esquema">${esc(t.esquema)}</span></div>
        <div class="r1-grade">
          <div class="r1-topo"><span class="r1-media" style="left:${pct(100)}"><span class="r1-media-in">${esc(t.media)} <b class="cc-num">${site.fmt(M.mean)}%</b></span></span></div>
          ${F.models.map((nome, i) => `
          <div class="r1-linha" data-i="${i}">
            <div class="r1-nome"><b>${esc(nome)}</b><span class="cc-num">${esc(t.de(site.fmt(E.v0[i], 2), site.fmt(E.v1[i], 2)))}</span></div>
            <div class="r1-fita" aria-hidden="true">${Array.from({ length: CELULAS }, (_, k) => `<i class="r1-c${k < LIGADAS ? ' lig' : ''}"></i>`).join('')}</div>
            <div class="r1-pista">
              <div class="r1-zona"></div>
              <div class="r1-cheio" data-ate="${Math.min(M.share[i], 100)}"></div>
              <div class="r1-sobra" data-de="100" data-ate="${Math.max(0, M.share[i] - 100)}"></div>
              <div class="r1-cem"></div>
            </div>
            <div class="r1-valor"><b class="r1-v cc-num"></b><span>%</span></div>
          </div>`).join('')}
          <div class="r1-regua"><div class="r1-regua-in">${[0, 50, 100, 150].map((v) => `<span style="left:${pct(v)}" class="${v === 100 ? 'cem' : ''}">${site.fmt(v)}%</span>`).join('')}</div></div>
        </div>
        <ul class="r1-fatos">
          <li>${site.icone('activity', 18)}<span>${esc(t.f1({ m: site.fmt(Math.abs(M.deltaMean), 2), lo: site.fmt(Math.abs(M.deltaLo), 2), hi: site.fmt(Math.abs(M.deltaHi), 2) }))}</span></li>
          <li>${site.icone('shield-check', 18)}<span>${esc(t.f2)}</span></li>
        </ul>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      refs = {
        linhas: [...vista.querySelectorAll('.r1-linha')].map((l) => ({
          el: l, celulas: [...l.querySelectorAll('.r1-c')], cheio: l.querySelector('.r1-cheio'), sobra: l.querySelector('.r1-sobra'), v: l.querySelector('.r1-v'),
          nome: l.querySelector('.r1-nome'), pista: l.querySelector('.r1-pista'), valor: l.querySelector('.r1-valor'), fita: l.querySelector('.r1-fita'),
        })),
        media: vista.querySelector('.r1-media-in'), fatos: [...vista.querySelectorAll('.r1-fatos li')], regua: vista.querySelector('.r1-regua'),
        cem: [...vista.querySelectorAll('.r1-cem')], cab: vista.querySelector('.r1-cab'),
      };
      // the finished picture is the starting point; animar() puts the empty one in front of it
      refs.linhas.forEach((r, i) => {
        r.cheio.style.width = pct(Math.min(M.share[i], 100));
        r.sobra.style.left = pct(100);
        r.sobra.style.width = pct(Math.max(0, M.share[i] - 100));
        r.v.textContent = site.fmt(M.share[i]);
      });
      const dica = vista.querySelector('.cc-dica');
      refs.linhas.forEach((r, i) => {
        const mostrar = () => {
          dica.innerHTML = t.dica({ nome: F.models[i], share: site.fmt(M.share[i]), v0: site.fmt(E.v0[i], 2), v1: site.fmt(E.v1[i], 2), mais: M.share[i] > 100 });
          dica.hidden = false;
          const q = vista.getBoundingClientRect(), a = r.pista.getBoundingClientRect();
          dica.style.left = '55%'; dica.style.top = (a.top - q.top + a.height / 2).toFixed(0) + 'px';
          dica.style.transform = 'translate(-50%, -125%)';
        };
        r.el.addEventListener('pointerenter', mostrar);
        r.el.addEventListener('pointerleave', () => { dica.hidden = true; });
      });
      return refs;
    },

    final() {
      for (const r of refs.linhas) {
        r.celulas.forEach((c) => { c.style.opacity = ''; c.style.transform = ''; });
      }
    },

    animar({ gsap }) {
      const tl = gsap.timeline({ paused: true });
      const pct = (v) => (100 * v / MAX).toFixed(3) + '%';
      const todasCel = refs.linhas.flatMap((r) => r.celulas);
      gsap.set(refs.linhas.flatMap((r) => [r.nome, r.valor, r.pista, r.fita]), { opacity: 0 });
      gsap.set(refs.linhas.map((r) => r.cheio), { width: 0 });
      gsap.set(refs.linhas.map((r) => r.sobra), { width: 0 });
      gsap.set(todasCel, { scaleY: 0, transformOrigin: '50% 100%' });
      gsap.set([refs.media, ...refs.fatos, refs.regua], { opacity: 0, y: 8 });
      gsap.set(refs.cem, { opacity: 0 });
      refs.linhas.forEach((r) => { r.v.textContent = site.fmt(0); });

      tl.to(refs.cab, { opacity: 1, duration: 0.4 }, 0);
      refs.linhas.forEach((r, i) => {
        const base = 0.2 + i * 0.12;
        tl.to([r.nome, r.pista, r.valor, r.fita], { opacity: 1, duration: 0.5 }, base);
        // the strip: all cells stand up dim, then the first ones light up one by one as the run plays and stops
        r.celulas.forEach((c) => { if (c.classList.contains('lig')) c.dataset.lig = '1'; });
        tl.to(r.celulas, { scaleY: 1, duration: 0.3, ease: 'back.out(2)', stagger: 0.012 }, base + 0.25);
        const ligar = r.celulas.filter((c) => c.dataset.lig);
        tl.fromTo(ligar, { '--lig': 0 }, { '--lig': 1, duration: 0.01, stagger: 0.2 }, base + 0.9);
        // the gauge fills, the value counts up
        tl.to(r.cheio, { width: pct(Math.min(M.share[i], 100)), duration: 1.0, ease: 'power2.out' }, 2.1 + i * 0.22);
        if (M.share[i] > 100) tl.to(r.sobra, { width: pct(M.share[i] - 100), duration: 0.6, ease: 'power2.out' }, 2.1 + i * 0.22 + 0.95);
        contar(tl, r.v, M.share[i], 2.1 + i * 0.22, M.share[i] > 100 ? 1.5 : 1.0, (v) => site.fmt(v), 'power2.out');
      });
      tl.to(refs.cem, { opacity: 1, duration: 0.4 }, 3.7);
      tl.to(refs.regua, { opacity: 1, y: 0, duration: 0.4 }, 2.0);
      tl.to(refs.media, { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(2)' }, 3.8);
      tl.fromTo(refs.media, { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.inOut', transformOrigin: '50% 100%' }, 4.3);
      tl.to(refs.fatos, { opacity: 1, y: 0, duration: 0.5, stagger: 0.2 }, 4.5);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
