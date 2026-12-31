// ===== SISTEMA DE RANK (PRESTÍGIO / RENASCIMENTO) — F- ATÉ EX =====
// Cada tier (F, E, D, C, B, A, S, SS, SSS, EX) possui seus próprios atributos base.
// Os sub-ranks ("-", normal, "+") dão buffs incrementais pequenos com base no valor inicial do tier.

export const POSES_HEROI = ["idle", "walk", "attack"];

export const SUBTIPOS_ARMA_VISUAL = ["sword", "dagger", "axe", "bow", "staff"];

export const NOMES_ARMA_VISUAL = {
  sword:  "Espada",
  dagger: "Adaga",
  axe:    "Machado",
  bow:    "Arco",
  staff:  "Cajado"
};

export const RANK_TIERS = [
  {
    key: "F", slug: "f", cor: "#9ea8b3", aura: null,
    // Base do Rank F + incremento pequeno para F-, F, F+
    base: 1.00, step: 0.08,
    xpBase: 1.00, xpStep: 0.06,
    ouroBase: 1.00, ouroStep: 0.06,
    habBase: 1.00, habStep: 0.08,
    critBase: 0.00, critStep: 0.005,
    velBase: 0, velStep: 2,
    reqNivelBase: 4, reqNivelStep: 2,
    reqAbatesBase: 8, reqAbatesStep: 6,
    reqOuroBase: 60, reqOuroStep: 50,
    reqBossBase: 0,
    subRanks: ["-", "", "+"]
  },
  {
    key: "E", slug: "e", cor: "#87c97a", aura: "rgba(135,201,122,0.18)",
    base: 1.35, step: 0.11,
    xpBase: 1.25, xpStep: 0.08,
    ouroBase: 1.25, ouroStep: 0.09,
    habBase: 1.30, habStep: 0.12,
    critBase: 0.02, critStep: 0.006,
    velBase: 6, velStep: 2,
    reqNivelBase: 8, reqNivelStep: 2,
    reqAbatesBase: 24, reqAbatesStep: 10,
    reqOuroBase: 180, reqOuroStep: 100,
    reqBossBase: 0,
    subRanks: ["-", "", "+"]
  },
  {
    key: "D", slug: "d", cor: "#62b5e8", aura: "rgba(98,181,232,0.22)",
    base: 1.85, step: 0.16,
    xpBase: 1.55, xpStep: 0.12,
    ouroBase: 1.60, ouroStep: 0.12,
    habBase: 1.75, habStep: 0.18,
    critBase: 0.04, critStep: 0.008,
    velBase: 12, velStep: 3,
    reqNivelBase: 12, reqNivelStep: 2,
    reqAbatesBase: 48, reqAbatesStep: 16,
    reqOuroBase: 420, reqOuroStep: 180,
    reqBossBase: 0,
    subRanks: ["-", "", "+"]
  },
  {
    key: "C", slug: "c", cor: "#5f8dff", aura: "rgba(95,141,255,0.25)",
    base: 2.60, step: 0.24,
    xpBase: 2.00, xpStep: 0.16,
    ouroBase: 2.10, ouroStep: 0.18,
    habBase: 2.40, habStep: 0.26,
    critBase: 0.07, critStep: 0.01,
    velBase: 18, velStep: 3,
    reqNivelBase: 16, reqNivelStep: 2,
    reqAbatesBase: 85, reqAbatesStep: 25,
    reqOuroBase: 900, reqOuroStep: 320,
    reqBossBase: 1,
    subRanks: ["-", "", "+"]
  },
  {
    key: "B", slug: "b", cor: "#a86cf5", aura: "rgba(168,108,245,0.28)",
    base: 3.70, step: 0.35,
    xpBase: 2.65, xpStep: 0.22,
    ouroBase: 2.80, ouroStep: 0.24,
    habBase: 3.40, habStep: 0.38,
    critBase: 0.10, critStep: 0.012,
    velBase: 24, velStep: 4,
    reqNivelBase: 20, reqNivelStep: 3,
    reqAbatesBase: 140, reqAbatesStep: 40,
    reqOuroBase: 1800, reqOuroStep: 580,
    reqBossBase: 1,
    subRanks: ["-", "", "+"]
  },
  {
    key: "A", slug: "a", cor: "#e664b3", aura: "rgba(230,100,179,0.32)",
    base: 5.30, step: 0.52,
    xpBase: 3.50, xpStep: 0.32,
    ouroBase: 3.80, ouroStep: 0.35,
    habBase: 5.00, habStep: 0.58,
    critBase: 0.14, critStep: 0.014,
    velBase: 32, velStep: 4,
    reqNivelBase: 26, reqNivelStep: 3,
    reqAbatesBase: 220, reqAbatesStep: 55,
    reqOuroBase: 3400, reqOuroStep: 1000,
    reqBossBase: 1,
    subRanks: ["-", "", "+"]
  },
  {
    key: "S", slug: "s", cor: "#f2c14e", aura: "rgba(242,193,78,0.38)",
    base: 7.60, step: 0.78,
    xpBase: 4.80, xpStep: 0.45,
    ouroBase: 5.20, ouroStep: 0.50,
    habBase: 7.50, habStep: 0.90,
    critBase: 0.18, critStep: 0.016,
    velBase: 40, velStep: 5,
    reqNivelBase: 32, reqNivelStep: 3,
    reqAbatesBase: 320, reqAbatesStep: 70,
    reqOuroBase: 6200, reqOuroStep: 1800,
    reqBossBase: 2,
    subRanks: ["-", "", "+"]
  },
  {
    key: "SS", slug: "ss", cor: "#ff8c42", aura: "rgba(255,140,66,0.42)",
    base: 11.00, step: 1.15,
    xpBase: 6.60, xpStep: 0.65,
    ouroBase: 7.20, ouroStep: 0.72,
    habBase: 11.50, habStep: 1.45,
    critBase: 0.23, critStep: 0.018,
    velBase: 50, velStep: 6,
    reqNivelBase: 38, reqNivelStep: 4,
    reqAbatesBase: 440, reqAbatesStep: 90,
    reqOuroBase: 11000, reqOuroStep: 3000,
    reqBossBase: 2,
    subRanks: ["-", "", "+"]
  },
  {
    key: "SSS", slug: "sss", cor: "#ff4e6a", aura: "rgba(255,78,106,0.48)",
    base: 16.00, step: 1.80,
    xpBase: 9.20, xpStep: 0.95,
    ouroBase: 10.20, ouroStep: 1.05,
    habBase: 18.00, habStep: 2.40,
    critBase: 0.28, critStep: 0.02,
    velBase: 62, velStep: 7,
    reqNivelBase: 46, reqNivelStep: 5,
    reqAbatesBase: 600, reqAbatesStep: 120,
    reqOuroBase: 19000, reqOuroStep: 5000,
    reqBossBase: 3,
    subRanks: ["-", "", "+"]
  },
  {
    key: "EX", slug: "ex", cor: "#fff2a6", aura: "rgba(255,242,166,0.58)",
    base: 28.00, step: 0,
    xpBase: 15.00, xpStep: 0,
    ouroBase: 16.50, ouroStep: 0,
    habBase: 35.00, habStep: 0,
    critBase: 0.35, critStep: 0,
    velBase: 85, velStep: 0,
    reqNivelBase: 999, reqNivelStep: 0,
    reqAbatesBase: 999999, reqAbatesStep: 0,
    reqOuroBase: 999999999, reqOuroStep: 0,
    reqBossBase: 99,
    subRanks: [""]
  }
];

function slugSubRank(tierSlug, sub) {
  if (sub === "-") return `${tierSlug}_minus`;
  if (sub === "+") return `${tierSlug}_plus`;
  return tierSlug;
}

export const RANKS = [];
for (const tier of RANK_TIERS) {
  tier.subRanks.forEach((sub, subIdx) => {
    const label = `${tier.key}${sub}`;
    const subSlug = slugSubRank(tier.slug, sub);
    const mult = Number((tier.base + tier.step * subIdx).toFixed(2));
    RANKS.push({
      index: RANKS.length,
      label,
      tier: tier.key,
      tierSlug: tier.slug,
      sub,
      subIdx,
      subSlug,
      cor: tier.cor,
      aura: tier.aura,
      tierBase: tier.base,
      tierStep: tier.step,
      hpMult: mult,
      atkMult: mult,
      defMult: Number((1 + (mult - 1) * 0.85).toFixed(2)),
      xpMult: Number((tier.xpBase + tier.xpStep * subIdx).toFixed(2)),
      ouroMult: Number((tier.ouroBase + tier.ouroStep * subIdx).toFixed(2)),
      habMult: Number((tier.habBase + tier.habStep * subIdx).toFixed(2)),
      critAdd: Number((tier.critBase + tier.critStep * subIdx).toFixed(3)),
      velAdd: Math.round(tier.velBase + tier.velStep * subIdx),
      reqNivel: tier.reqNivelBase + tier.reqNivelStep * subIdx,
      reqAbates: tier.reqAbatesBase + tier.reqAbatesStep * subIdx,
      reqOuro: tier.reqOuroBase + tier.reqOuroStep * subIdx,
      reqBoss: tier.reqBossBase
    });
  });
}

export const RANK_MAX_INDEX = RANKS.length - 1;

export function obterRankPorIndex(idx = 0) {
  const i = Math.max(0, Math.min(RANK_MAX_INDEX, Math.floor(Number(idx) || 0)));
  return RANKS[i];
}

export function obterProximoRank(idx = 0) {
  const i = Math.max(0, Math.floor(Number(idx) || 0));
  return i < RANK_MAX_INDEX ? RANKS[i + 1] : null;
}

export function obterBuffsRank(rank, quebraDimensional = false) {
  const r = rank || RANKS[0];
  if (!quebraDimensional || r.index === 0) {
    return {
      hpMult: r.hpMult,
      atkMult: r.atkMult,
      defMult: r.defMult,
      xpMult: r.xpMult,
      ouroMult: r.ouroMult,
      habMult: r.habMult,
      critAdd: r.critAdd,
      velAdd: r.velAdd
    };
  }
  const i = r.index;
  const qdBase = Math.max(1 + (r.atkMult - 1) * 3, 1 + Math.pow(r.atkMult, 1.85) * 1.8 + i * 1.5);
  const qdMult = Number(qdBase.toFixed(2));
  const qdDef = Number(Math.max(1 + (r.defMult - 1) * 3, 1 + (qdMult - 1) * 0.9).toFixed(2));
  return {
    hpMult: qdMult,
    atkMult: qdMult,
    defMult: qdDef,
    xpMult: Number(Math.max(1 + (r.xpMult - 1) * 3, r.xpMult * (1 + i * 0.35)).toFixed(2)),
    ouroMult: Number(Math.max(1 + (r.ouroMult - 1) * 3, r.ouroMult * (1 + i * 0.35)).toFixed(2)),
    habMult: Number(Math.max(1 + (r.habMult - 1) * 3, r.habMult * (1 + i * 0.5)).toFixed(2)),
    critAdd: Math.min(0.75, Number((r.critAdd * 3 + i * 0.01).toFixed(3))),
    velAdd: Math.round(r.velAdd * 3 + i * 18)
  };
}

export function checarRequisitosRankUp(progresso) {
  const atual = obterRankPorIndex(progresso.rankIndex || 0);
  const prox = obterProximoRank(progresso.rankIndex || 0);
  if (!prox) {
    return { pode: false, maximo: true, atual, prox: null, itens: [] };
  }
  const nivel = progresso.nivel || 1;
  const abates = progresso.abatesNoRank || 0;
  const ouro = progresso.ouro || 0;
  const boss = progresso.bossesNoRank || 0;

  const itens = [
    { chave: "nivel", label: "Nível", atual: nivel, req: atual.reqNivel, ok: nivel >= atual.reqNivel },
    { chave: "abates", label: "Abates no Rank", atual: abates, req: atual.reqAbates, ok: abates >= atual.reqAbates },
    { chave: "ouro", label: "Ouro", atual: ouro, req: atual.reqOuro, ok: ouro >= atual.reqOuro }
  ];
  if (atual.reqBoss > 0) {
    itens.push({ chave: "boss", label: "Boss no Rank", atual: boss, req: atual.reqBoss, ok: boss >= atual.reqBoss });
  }
  return {
    pode: itens.every(x => x.ok),
    maximo: false,
    atual,
    prox,
    itens
  };
}

// ===== CAMINHOS DE SPRITES (3 POSES: idle, walk, attack) =====
// Ordem de prioridade (o primeiro arquivo existente é carregado e cacheado):
//   Roupa:  ranks/<subSlug>/<pose>.png  ->  ranks/<tierSlug>/<pose>.png  -> fallback padrão
//   Arma:   weapons/<subtipo>/<subSlug>/<pose>.png -> weapons/<subtipo>/<tierSlug>/<pose>.png -> weapons/<subtipo>/default/<pose>.png
//   Emblema HUD: ui/ranks/rank_<subSlug>.png -> ui/ranks/rank_<tierSlug>.png

export function candidatosSpriteHeroi(rank, pose = "idle") {
  const p = POSES_HEROI.includes(pose) ? pose : "idle";
  const r = rank || RANKS[0];
  const lista = [`assets/characters/player/ranks/${r.subSlug}/${p}.png`];
  if (r.subSlug !== r.tierSlug) {
    lista.push(`assets/characters/player/ranks/${r.tierSlug}/${p}.png`);
  }
  return lista;
}

export function candidatosSpriteArma(subtipo, rank, pose = "idle") {
  if (!subtipo || !SUBTIPOS_ARMA_VISUAL.includes(subtipo)) return [];
  const p = POSES_HEROI.includes(pose) ? pose : "idle";
  const r = rank || RANKS[0];
  const lista = [`assets/characters/player/weapons/${subtipo}/${r.subSlug}/${p}.png`];
  if (r.subSlug !== r.tierSlug) {
    lista.push(`assets/characters/player/weapons/${subtipo}/${r.tierSlug}/${p}.png`);
  }
  lista.push(`assets/characters/player/weapons/${subtipo}/default/${p}.png`);
  return lista;
}

export function candidatosEmblemaRank(rank) {
  const r = rank || RANKS[0];
  const lista = [`assets/ui/ranks/rank_${r.subSlug}.png`];
  if (r.subSlug !== r.tierSlug) {
    lista.push(`assets/ui/ranks/rank_${r.tierSlug}.png`);
  }
  return lista;
}
