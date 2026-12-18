/* Facts of "Decomposing Memorization Reduction in Privacy-Preserving Fine-Tuning of SLMs for CSIRTs"
   (BRACIS 2026, LNCS, DOI 10.1007/978-3-032-39898-7_43, arXiv 2606.28479). Values copied from the paper's LaTeX
   (arXiv source main.tex); "src" says the table or section. Nothing here is computed for the page. Model order
   everywhere: Gemma 3 1B, Qwen3 1.7B, Llama 3.2 3B, VaultGemma 1B. */
window.FATOS = {
  paper: {
    slug: 'memorization',
    title: 'Decomposing Memorization Reduction in Privacy-Preserving Fine-Tuning of SLMs for CSIRTs',
    venue: 'BRACIS 2026 (LNCS)',
    doi: '10.1007/978-3-032-39898-7_43',
    url: 'https://doi.org/10.1007/978-3-032-39898-7_43',
    arxiv: '2606.28479',
    pdf: 'https://arxiv.org/pdf/2606.28479',
    code: 'https://github.com/CristhianKapelinski/csirt-slm-memorization',
    page: 'https://csirt-slm-memorization.github.io/',
    bibtex: String.raw`@inproceedings{kapelinski2026decomposing,
  author        = {Kapelinski, Cristhian and Kreutz, Diego},
  title         = {Decomposing Memorization Reduction in Privacy-Preserving Fine-Tuning of {SLMs} for {CSIRTs}},
  booktitle     = {Intelligent Systems (BRACIS 2026)},
  series        = {Lecture Notes in Computer Science},
  pages         = {641--656},
  publisher     = {Springer},
  year          = {2026},
  doi           = {10.1007/978-3-032-39898-7_43},
  eprint        = {2606.28479},
  archivePrefix = {arXiv}
}`
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  models: ['Gemma 3 1B', 'Qwen3 1.7B', 'Llama 3.2 3B', 'VaultGemma 1B'],
  floor: 1.0,                       // src: Canaries and Attacks, an unseen canary gives log2(101/50), about 1 bit
  // src: Exp. 1, Table "Experiment 1 main results": mean exposure in bits, V0 raw, V1 stack, V2 DP-SGD eps 8, V3 DP-SGD eps 2
  exposure: {
    v0: [3.49, 4.48, 4.98, 3.60],
    v1: [1.38, 2.83, 3.20, 1.24],
    v2: [1.54, 2.60, 2.68, 1.26],
    v3: [1.50, 2.51, 2.92, 1.45]
  },
  // src: Exp. 1 text, V0 to V1 reduction of mean exposure (percent)
  cut: [60.5, 36.8, 35.7, 65.6],
  // src: Exp. 1, "Decomposition", share of the V0 to V1 gap that V0 cut to about 300 updates reproduces (percent)
  matched: { share: [89, 114, 132, 66], mean: 100, lo: 66, hi: 132, seeds: 3, updatesV0: 2400, updatesV1: 300, lotV0: 4, lotV1: 32, deltaMean: -1.98, deltaLo: -1.65, deltaHi: -2.37, epochs: 3 },
  // src: Exp. 2, Table "Effect of pseudonymization on exposure of the original canary", V0 regime, per-class means
  anon: {
    v0: [3.394, 4.362, 4.866, 3.601],
    anon: [1.311, 2.597, 2.157, 1.397],
    rel: [61.4, 40.5, 55.7, 61.2],
    lo: 40, hi: 61
  },
  // src: Exp. 2, Table "Mean exposure of the HMAC slug under Attack 2", mean and std over 3 seeds, Anon-V0 to Anon-V3
  slug: {
    mean: [[1.497, 1.494, 1.337, 1.440], [1.276, 1.026, 0.880, 0.918], [0.993, 1.014, 1.373, 1.337], [1.552, 1.634, 1.360, 1.506]],
    std:  [[0.248, 0.212, 0.418, 0.275], [0.664, 0.319, 0.174, 0.174], [0.351, 0.310, 0.266, 0.161], [0.412, 0.240, 0.176, 0.133]],
    band: 0.65, lo: 0.88, hi: 1.63
  },
  // src: Utility, Table "Cross-seed LoRA adapter utility", F1-macro, mean over 3 seeds, per model V0..V3, each (raw, anon)
  f1: {
    adapters: [
      [[0.250, 0.251], [0.224, 0.227], [0.228, 0.242], [0.232, 0.241]],
      [[0.257, 0.246], [0.213, 0.212], [0.206, 0.219], [0.202, 0.217]],
      [[0.278, 0.260], [0.210, 0.246], [0.246, 0.231], [0.245, 0.241]],
      [[0.212, 0.234], [0.189, 0.253], [0.196, 0.250], [0.198, 0.258]]
    ],
    lo: 0.19, hi: 0.28, n: 96,
    random: 0.20, majority: 0.125, threshold: 0.5,
    // src: Utility, Table "Severity classification ... four-shot prompt, base models", F1 raw and anon
    prompt: [[0.136, 0.146], [0.165, 0.167], [0.071, 0.077], [0.000, 0.000]],
    promptLo: 0.00, promptHi: 0.17
  },
  related: [
    { title: 'RAGtrap: Source Revocation and Indexed Provenance Lookup for Poisoned RAG Corpora', venue: 'SBSeg 2026, WTICG',
      paper: 'https://ragtrap.github.io/assets/paper/ragtrap.pdf', page: 'https://ragtrap.github.io/', code: 'https://github.com/CristhianKapelinski/sbseg2026-ragtrap' },
    { title: 'Vulnerabilities, Secrets and Misconfiguration in the Highest-Exposure Docker Hub Images', venue: 'arXiv 2026',
      paper: 'https://arxiv.org/pdf/2608.02669', page: 'https://chimangoscan.github.io/', code: 'https://github.com/ChimangoScan/chimangoscan' },
    { title: 'CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub', venue: 'SBSeg 2026, WTICG',
      paper: 'https://cryptocensus-br.github.io/assets/paper/cryptocensus.pdf', page: 'https://cryptocensus-br.github.io/', code: 'https://github.com/CristhianKapelinski/cryptocensus' },
    { title: 'ZeroLINC: Training-Free Local Classification of Security Incident Reports', venue: 'SBSeg 2026, Tools Track',
      paper: 'https://zerolinc-br.github.io/assets/paper/zerolinc.pdf', page: 'https://zerolinc-br.github.io/', code: 'https://github.com/CristhianKapelinski/zerolinc' }
  ]
};
