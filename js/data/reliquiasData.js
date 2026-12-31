// ===== RELIQUIAS DE RUN, MODIFICADORES DE EXPEDICAO & EXCLUSIVIDADES DA QUEBRA DIMENSIONAL =====

export const RELIQUIAS_RUN = [
  {
    id: "lamina_eco",
    nome: "Lâmina do Eco",
    proibida: false,
    cor: "#ffe066",
    categoria: "Ofensiva",
    resumo: "32% de chance de golpe extra (65% ATQ).",
    efeito: { echoChance: 0.32, echoMult: 0.65 }
  },
  {
    id: "coracao_ferro",
    nome: "Coração de Ferro",
    proibida: false,
    cor: "#7cc8ff",
    categoria: "Defensiva",
    resumo: "+35% HP Máx e +40% DEF nesta run.",
    efeito: { hpPct: 0.35, defPct: 0.40 }
  },
  {
    id: "olho_cacador",
    nome: "Olho do Caçador",
    proibida: false,
    cor: "#ff8c5a",
    categoria: "Crítico",
    resumo: "+18% Crítico e +55% Dano Crítico.",
    efeito: { critAdd: 0.18, critMultAdd: 0.55 }
  },
  {
    id: "botas_vento",
    nome: "Botas do Vendaval",
    proibida: false,
    cor: "#78ffe0",
    categoria: "Mobilidade",
    resumo: "+95 Velocidade e -20% recarga das skills.",
    efeito: { velAdd: 95, cdr: 0.20 }
  },
  {
    id: "ima_ouroboros",
    nome: "Ímã do Ouroboros",
    proibida: false,
    cor: "#f2c14e",
    categoria: "Riqueza",
    resumo: "+120 coleta, +45% Ouro e +30% XP na run.",
    efeito: { coletaAdd: 120, ouroPct: 0.45, xpPct: 0.30 }
  },
  {
    id: "sangue_vampirico",
    nome: "Cálice Carmesim",
    proibida: false,
    cor: "#ff5c77",
    categoria: "Sustento",
    resumo: "Cura 7% de todo dano causado em combate.",
    efeito: { lifesteal: 0.07 }
  },
  {
    id: "furia_combo",
    nome: "Tambor de Guerra",
    proibida: false,
    cor: "#ffa94d",
    categoria: "Combo",
    resumo: "Dobra o multiplicador de dano por combo.",
    efeito: { comboExtraMax: 1.0 }
  },
  {
    id: "escudo_ciclo",
    nome: "Égide do Ciclo",
    proibida: false,
    cor: "#a6f08c",
    categoria: "Sobrevivência",
    resumo: "+1 Âncora nesta run e regenera 2,5% HP/s.",
    efeito: { ancoraRun: 1, regenPctSeg: 0.025 }
  },
  {
    id: "chama_astral",
    nome: "Centelha Astral",
    proibida: false,
    cor: "#ff7840",
    categoria: "Elemental",
    resumo: "+25% ATQ e todo golpe aplica queimadura intensa.",
    efeito: { atkPct: 0.25, burn: 0.65 }
  },
  {
    id: "olho_mimico",
    nome: "Espelho Mímico",
    proibida: false,
    cor: "#d182e0",
    categoria: "Arcana",
    resumo: "×3,0 chance de Roubar Habilidade de Monstros.",
    efeito: { habMult: 3.0 }
  },

  // ===== RELÍQUIAS PROIBIDAS (EXCLUSIVAS DA QUEBRA DIMENSIONAL) =====
  {
    id: "pacto_abismo",
    nome: "Pacto do Abismo",
    proibida: true,
    cor: "#ff2438",
    categoria: "Relíquia Proibida",
    resumo: "+140% ATQ, mas você recebe +35% de dano.",
    efeito: { atkPct: 1.40, danoRecebidoMult: 1.35 }
  },
  {
    id: "olho_benedict",
    nome: "Selo de Romanov",
    proibida: true,
    cor: "#ff4757",
    categoria: "Relíquia Proibida",
    resumo: "+25% Crítico, +120% Dano Crít. e ×2 Pontos no Loop.",
    efeito: { critAdd: 0.25, critMultAdd: 1.20, pontosLoopMult: 2.0 }
  },
  {
    id: "ampulheta_profana",
    nome: "Ampulheta Profana",
    proibida: true,
    cor: "#c988e6",
    categoria: "Relíquia Proibida",
    resumo: "+140 Velocidade, -35% recarga e +100% XP/Ouro.",
    efeito: { velAdd: 140, cdr: 0.35, xpPct: 1.0, ouroPct: 1.0 }
  },
  {
    id: "devorador_almas",
    nome: "Devorador de Almas",
    proibida: true,
    cor: "#ff3b6b",
    categoria: "Relíquia Proibida",
    resumo: "Abates curam 12% HP, dão +2,5% ATQ na run e ×4 Hab.",
    efeito: { healKillPct: 0.12, atkPorAbateRun: 0.025, habMult: 4.0 }
  },
  {
    id: "nucleo_fraturado",
    nome: "Núcleo Fraturado",
    proibida: true,
    cor: "#ff9f43",
    categoria: "Relíquia Proibida",
    resumo: "Salva +50% da mochila no Loop e dobra roubo de status.",
    efeito: { salvarLoopAdd: 0.50, rouboStatusRunMult: 2.0 }
  },
  {
    id: "coroa_sofrimento",
    nome: "Coroa do Sofrimento",
    proibida: true,
    cor: "#e84118",
    categoria: "Relíquia Proibida",
    resumo: "Quanto menor o HP, até +220% ATQ e +16% roubo de vida.",
    efeito: { berserkAtkMax: 2.20, berserkLifestealMax: 0.16 }
  }
];

export const RELIQUIA_POR_ID = Object.fromEntries(RELIQUIAS_RUN.map(r => [r.id, r]));

export const MODIFICADORES_RUN = [
  {
    id: "pacto_ganancia",
    nome: "Pacto da Ganância",
    exclusivoQD: false,
    cor: "#f2c14e",
    risco: "Inimigos +35% HP e +30% ATQ",
    recompensa: "+65% Ouro · +40% Chance de Drops",
    efeito: { inimigoHp: 1.35, inimigoAtk: 1.30, ouroMult: 1.65, lootMult: 1.40 }
  },
  {
    id: "frenesi_temporal",
    nome: "Frenesi Temporal",
    exclusivoQD: false,
    cor: "#78ffe0",
    risco: "Inimigos +35% Velocidade",
    recompensa: "-28% Recarga Skills · +50% XP",
    efeito: { inimigoVel: 1.35, cdr: 0.28, xpMult: 1.50 }
  },
  {
    id: "cacada_sanguinaria",
    nome: "Caçada Sanguinária",
    exclusivoQD: false,
    cor: "#ff6b5a",
    risco: "Chance de Elite sobe p/ 36%",
    recompensa: "×2,5 Chance Hab. Roubada · +Refino em Elites",
    efeito: { eliteChance: 0.36, habMult: 2.5, refinoEliteBonus: 0.30 }
  },
  {
    id: "colapso_real",
    nome: "Maldição: Colapso Real",
    exclusivoQD: true,
    cor: "#ff2438",
    risco: "Inimigos ×1,6 Stats · Sem cura automática inicial",
    recompensa: "Começa c/ 1 Relíquia Proibida · +120% XP/Ouro/Pts · +Fragmentos",
    efeito: {
      inimigoHp: 1.60, inimigoAtk: 1.60, inimigoDef: 1.35,
      xpMult: 2.20, ouroMult: 2.20, pontosLoopMult: 2.20,
      comecaProibida: true, bonusFragmentos: 2
    }
  }
];

export const MODIFICADOR_POR_ID = Object.fromEntries(MODIFICADORES_RUN.map(m => [m.id, m]));

export const BENCAOS_PROIBIDAS = [
  {
    id: "bencao_sangue_eterno",
    nome: "Sangue Proibido",
    cor: "#ff3b4e",
    maxNivel: 5,
    custoBase: 3,
    custoPasso: 3,
    desc: "+25% ATQ e +20% HP por nível (persiste entre Rank-Ups na Quebra Dimensional)."
  },
  {
    id: "bencao_passos_abismo",
    nome: "Passos do Abismo",
    cor: "#c988e6",
    maxNivel: 5,
    custoBase: 2,
    custoPasso: 2,
    desc: "+30 Velocidade base e +4% Crítico por nível na Quebra Dimensional."
  },
  {
    id: "bencao_colecionador_proibido",
    nome: "Tomo Proibido",
    cor: "#f2c14e",
    maxNivel: 3,
    custoBase: 4,
    custoPasso: 4,
    desc: "Inicia runs com +1 Relíquia (Nv.1+) e amplia chance de Relíquias Proibidas."
  }
];

export function custoBencaoProibida(bencao, nivelAtual = 0) {
  return bencao.custoBase + nivelAtual * bencao.custoPasso;
}

export function somarEfeitosReliquias(ids = [], runAbates = 0, hpFrac = 1) {
  const soma = {
    atkPct: 0, hpPct: 0, defPct: 0, velAdd: 0, critAdd: 0, critMultAdd: 0,
    cdr: 0, coletaAdd: 0, ouroPct: 0, xpPct: 0, habMult: 1,
    echoChance: 0, echoMult: 0, lifesteal: 0, burn: 0,
    comboExtraMax: 0, ancoraRun: 0, regenPctSeg: 0,
    danoRecebidoMult: 1, pontosLoopMult: 1,
    healKillPct: 0, salvarLoopAdd: 0, rouboStatusRunMult: 1
  };
  const faltaHP = Math.max(0, Math.min(1, 1 - hpFrac));

  for (const id of ids) {
    const r = RELIQUIA_POR_ID[id];
    if (!r || !r.efeito) continue;
    const e = r.efeito;
    if (e.atkPct) soma.atkPct += e.atkPct;
    if (e.hpPct) soma.hpPct += e.hpPct;
    if (e.defPct) soma.defPct += e.defPct;
    if (e.velAdd) soma.velAdd += e.velAdd;
    if (e.critAdd) soma.critAdd += e.critAdd;
    if (e.critMultAdd) soma.critMultAdd += e.critMultAdd;
    if (e.cdr) soma.cdr += e.cdr;
    if (e.coletaAdd) soma.coletaAdd += e.coletaAdd;
    if (e.ouroPct) soma.ouroPct += e.ouroPct;
    if (e.xpPct) soma.xpPct += e.xpPct;
    if (e.habMult) soma.habMult *= e.habMult;
    if (e.echoChance) soma.echoChance = Math.min(0.85, soma.echoChance + e.echoChance);
    if (e.echoMult) soma.echoMult = Math.max(soma.echoMult, e.echoMult);
    if (e.lifesteal) soma.lifesteal += e.lifesteal;
    if (e.burn) soma.burn = Math.max(soma.burn, e.burn);
    if (e.comboExtraMax) soma.comboExtraMax += e.comboExtraMax;
    if (e.ancoraRun) soma.ancoraRun += e.ancoraRun;
    if (e.regenPctSeg) soma.regenPctSeg += e.regenPctSeg;
    if (e.danoRecebidoMult) soma.danoRecebidoMult *= e.danoRecebidoMult;
    if (e.pontosLoopMult) soma.pontosLoopMult *= e.pontosLoopMult;
    if (e.healKillPct) soma.healKillPct += e.healKillPct;
    if (e.atkPorAbateRun) soma.atkPct += Math.min(1.50, runAbates * e.atkPorAbateRun);
    if (e.salvarLoopAdd) soma.salvarLoopAdd += e.salvarLoopAdd;
    if (e.rouboStatusRunMult) soma.rouboStatusRunMult *= e.rouboStatusRunMult;
    if (e.berserkAtkMax) soma.atkPct += e.berserkAtkMax * faltaHP;
    if (e.berserkLifestealMax) soma.lifesteal += e.berserkLifestealMax * faltaHP;
  }
  return soma;
}

export function sortearOpcoesReliquia(jaTem = [], qd = false, garantirProibida = false, nivelTomo = 0) {
  const temSet = new Set(jaTem);
  const proibidasDisp = qd ? RELIQUIAS_RUN.filter(r => r.proibida && !temSet.has(r.id)) : [];
  const normaisDisp = RELIQUIAS_RUN.filter(r => !r.proibida && !temSet.has(r.id));
  const escolhidas = [];

  const chanceProibida = qd ? Math.min(0.65, 0.32 + nivelTomo * 0.10) : 0;
  if ((garantirProibida || Math.random() < chanceProibida) && proibidasDisp.length > 0) {
    const pickP = proibidasDisp[Math.floor(Math.random() * proibidasDisp.length)];
    escolhidas.push(pickP);
  }

  const poolMisto = [
    ...normaisDisp,
    ...(qd ? proibidasDisp : [])
  ].filter(r => !escolhidas.some(e => e.id === r.id));

  while (escolhidas.length < 3 && poolMisto.length > 0) {
    const idx = Math.floor(Math.random() * poolMisto.length);
    escolhidas.push(poolMisto.splice(idx, 1)[0]);
  }

  // Fallback caso o jogador já tenha coletado quase todas as relíquias na mesma run
  if (escolhidas.length < 3) {
    const fallback = RELIQUIAS_RUN.filter(r => (qd || !r.proibida) && !escolhidas.some(e => e.id === r.id));
    while (escolhidas.length < 3 && fallback.length > 0) {
      const idx = Math.floor(Math.random() * fallback.length);
      escolhidas.push(fallback.splice(idx, 1)[0]);
    }
  }
  return escolhidas;
}
