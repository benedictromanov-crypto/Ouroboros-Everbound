// ===== SISTEMA DE CRAFT, BANCADAS, QTE ESCALÁVEL E COMPARAÇÃO DE PODER =====
import { MATERIAIS, RARIDADES } from "../data/materials.js";
import { CONJUNTO_POR_RECEITA } from "../data/worldData.js";

export const QUALIDADES = {
  horrivel:  { id: "horrivel",  nome: "Horrível",  mult: 0.65, cor: "#9c8f86", borda: "#4a403a" },
  meia_boca: { id: "meia_boca", nome: "Meia-Boca", mult: 1.00, cor: "#69b0d9", borda: "#25495e" },
  perfeito:  { id: "perfeito",  nome: "Perfeito",  mult: 1.45, cor: "#f2c14e", borda: "#7a5308" }
};

export function temIngredientes(bau, receita) {
  for (const [id, qtd] of Object.entries(receita.ingredientes)) {
    if ((bau[id] || 0) < qtd) return false;
  }
  return true;
}

export function consumirIngredientes(bau, receita) {
  for (const [id, qtd] of Object.entries(receita.ingredientes)) {
    bau[id] = Math.max(0, (bau[id] || 0) - qtd);
  }
}

export function obterChancePerfeitoBancada(bancada, eff = {}) {
  if (bancada === "ferreiro") return eff.chancePerfeitoForja || 0;
  if (bancada === "carpintaria" || bancada === "marcenaria") return eff.chancePerfeitoMarcenaria || 0;
  if (bancada === "alquimia") return eff.chancePerfeitoAlquimia || 0;
  return 0;
}

export function criarSessaoQTE(receita, eff, opts = {}) {
  const rar = RARIDADES[receita.raridade] || RARIDADES.comum;
  const qd = Boolean(opts?.quebraDimensional);
  const difId = Math.max(0, Math.min(3, Number(opts?.dificuldade || 0)));

  // Calcula modificador médio dos materiais usados na receita
  let velMat = 0, zonaMat = 0, n = 0;
  for (const id of Object.keys(receita.ingredientes)) {
    const m = MATERIAIS[id];
    if (m?.qteMod) {
      velMat += m.qteMod.vel;
      zonaMat += m.qteMod.zona;
      n++;
    }
  }
  if (n > 0) { velMat /= n; zonaMat /= n; } else { velMat = 1; zonaMat = 1; }

  let bonusZona = 0;
  let bonusLento = 0;
  if (receita.bancada === "ferreiro") {
    bonusZona = eff.qteZonaForja || 0;
    bonusLento = eff.qteLentoForja || 0;
  } else if (receita.bancada === "marcenaria" || receita.bancada === "carpintaria") {
    bonusZona = eff.qteZonaMarcenaria || 0;
    bonusLento = eff.qteLentoMarcenaria || 0;
  } else if (receita.bancada === "alquimia") {
    bonusZona = eff.qteZonaAlquimia || 0;
    bonusLento = eff.qteLentoAlquimia || 0;
  }

  const chancePerf = obterChancePerfeitoBancada(receita.bancada, eff);
  const autoPerfeito = chancePerf >= 1.0;

  // Escalonamento real por raridade + dificuldade do jogo:
  // Comum inicial é bem amigável e intuitivo; Raro/Épico/Lendário exigem muito mais precisão sem árvore!
  const rarVelMult = receita.raridade === "comum" ? 0.78
    : receita.raridade === "incomum" ? 1.02
    : receita.raridade === "raro" ? 1.24
    : receita.raridade === "epico" ? 1.46
    : 1.68;
  const rarZonaMult = receita.raridade === "comum" ? 1.32
    : receita.raridade === "incomum" ? 1.04
    : receita.raridade === "raro" ? 0.84
    : receita.raridade === "epico" ? 0.70
    : 0.58;

  const difVelMult = 1 + difId * 0.14;
  const difZonaMult = 1 - difId * 0.08;
  const fatorLento = Math.max(0.28, 1 - Math.min(0.72, bonusLento));

  let vel = Math.max(0.45, rarVelMult * velMat * difVelMult * fatorLento);
  let zonaBase = Math.min(0.68, Math.max(0.08, 0.23 * rarZonaMult * zonaMat * difZonaMult * (1 + bonusZona)));
  let zonaPerf = Math.min(zonaBase * 0.85, Math.max(0.045, zonaBase * (0.40 + Math.min(0.45, chancePerf * 0.45))));

  if (qd) {
    vel *= 1.28;
    zonaBase = Math.max(0.065, zonaBase * 0.74);
    zonaPerf = Math.max(0.032, zonaBase * 0.36);
  }

  if (autoPerfeito) {
    zonaBase = 1.0;
    zonaPerf = 1.0;
    vel *= 0.55;
  }

  return {
    receita,
    quebraDimensional: qd,
    dificuldadeId: difId,
    autoPerfeito,
    chancePerfeito: Math.min(1, chancePerf),
    bancada: receita.bancada, // ferreiro | carpintaria | alquimia
    rodada: 0,
    totalRodadas: autoPerfeito ? 1 : rar.rodadas,
    notas: [],                // 0 = horrivel, 1 = meia_boca, 2 = perfeito
    pos: 0,
    dir: 1,
    vel: vel * (receita.bancada === "alquimia" ? 0.88 : 1.0),
    alvoCentro: autoPerfeito ? 0.5 : (0.34 + Math.random() * 0.36),
    zonaMeia: zonaBase,
    zonaPerfeita: zonaPerf,
    feedbackTempo: 0,
    ultimoAcerto: null
  };
}

export function atualizarQTE(qte, dt) {
  if (!qte) return;
  if (qte.feedbackTempo > 0) {
    qte.feedbackTempo = Math.max(0, qte.feedbackTempo - dt);
  }
  if (qte.rodada >= qte.totalRodadas) return;

  if (qte.bancada === "carpintaria") {
    qte.pos += qte.vel * 0.72 * dt;
    if (qte.pos >= 1.0) {
      registrarAcertoQTE(qte, qte.autoPerfeito ? 2 : 0);
    }
  } else {
    qte.pos += qte.dir * qte.vel * 0.92 * dt;
    if (qte.pos >= 1) { qte.pos = 1; qte.dir = -1; }
    if (qte.pos <= 0) { qte.pos = 0; qte.dir = 1; }
  }
}

export function registrarAcertoQTE(qte, notaForcada) {
  if (!qte || qte.rodada >= qte.totalRodadas) return null;
  let nota = notaForcada;
  if (nota === undefined) {
    if (qte.autoPerfeito) {
      nota = 2;
    } else {
      const dist = Math.abs(qte.pos - qte.alvoCentro);
      if (dist <= qte.zonaPerfeita / 2) nota = 2;
      else if (dist <= qte.zonaMeia / 2) nota = 1;
      else nota = 0;
    }
  }

  qte.notas.push(nota);
  qte.ultimoAcerto = nota === 2 ? "perfeito" : (nota === 1 ? "meia_boca" : "horrivel");
  qte.feedbackTempo = 0.55;
  qte.rodada += 1;

  qte.pos = qte.bancada === "carpintaria" ? 0 : Math.random() * 0.25;
  qte.dir = 1;
  qte.alvoCentro = qte.autoPerfeito ? 0.5 : (0.30 + Math.random() * 0.44);
  return qte.ultimoAcerto;
}

export function finalizarCraft(progresso, qte, eff) {
  const soma = qte.notas.reduce((a, b) => a + b, 0);
  const media = qte.notas.length > 0 ? soma / qte.notas.length : 0;

  let qualidadeId = "horrivel";
  if (media >= 1.65) qualidadeId = "perfeito";
  else if (media >= 0.80) qualidadeId = "meia_boca";

  const receita = qte.receita;

  // Bônus da Árvore: no endgame chega a 100% Perfeito garantido!
  const chUp = obterChancePerfeitoBancada(receita.bancada, eff);
  if (chUp >= 1.0) {
    qualidadeId = "perfeito";
  } else if (qualidadeId === "meia_boca" && chUp > 0 && Math.random() < chUp) {
    qualidadeId = "perfeito";
  } else if (qualidadeId === "horrivel" && chUp >= 0.5 && Math.random() < (chUp - 0.5)) {
    qualidadeId = "meia_boca";
  }

  const qInfo = QUALIDADES[qualidadeId];
  progresso.craftsTotais[qualidadeId] = (progresso.craftsTotais[qualidadeId] || 0) + 1;

  let multBancada = 1;
  if (receita.bancada === "ferreiro") multBancada += eff.bonusCraftForja || 0;
  else if (receita.bancada === "carpintaria") multBancada += eff.bonusCraftMarcenaria || 0;
  else if (receita.bancada === "alquimia") multBancada += eff.potenciaPocao || 0;

  const multTotal = qInfo.mult * multBancada;

  let reembolsado = null;
  if (qualidadeId === "horrivel" && eff.chanceReembolsoCraft > 0 && Math.random() < eff.chanceReembolsoCraft) {
    const keys = Object.keys(receita.ingredientes);
    if (keys.length > 0) {
      const k = keys[Math.floor(Math.random() * keys.length)];
      progresso.bauSalvo[k] = (progresso.bauSalvo[k] || 0) + 1;
      reembolsado = k;
    }
  }

  let qtd = 1;
  if (receita.tipo === "consumivel" && eff.chanceDobroAlquimia > 0 && Math.random() < eff.chanceDobroAlquimia) {
    qtd = 2;
  }

  const itemCriado = {
    uid: progresso.proximoUid++,
    receitaId: receita.id,
    nome: receita.nome,
    tipo: receita.tipo,
    slot: receita.slot || null,
    subtipo: receita.subtipo,
    qualidade: qualidadeId,
    qtd,
    stats: null,
    efeito: null
  };

  if (receita.stats) {
    itemCriado.stats = {};
    for (const [k, v] of Object.entries(receita.stats)) {
      itemCriado.stats[k] = v > 0 ? +(v * multTotal).toFixed(2) : v;
    }
  }

  if (receita.efeito) {
    itemCriado.efeito = {
      ...receita.efeito,
      valor: +(receita.efeito.valor * multTotal).toFixed(2)
    };
  }

  if (receita.tipo === "consumivel") {
    const existente = progresso.itensCraftados.find(
      it => it.receitaId === itemCriado.receitaId && it.qualidade === itemCriado.qualidade
    );
    if (existente) {
      existente.qtd += qtd;
    } else {
      progresso.itensCraftados.push(itemCriado);
    }
  } else {
    progresso.itensCraftados.push(itemCriado);
  }

  return {
    item: itemCriado,
    qualidade: qInfo,
    qtd,
    reembolsado
  };
}

export function somarStatsEquipados(progresso) {
  const out = { hpMax: 0, atk: 0, def: 0, vel: 0, crit: 0 };
  for (const slot of ["arma", "armadura", "escudo", "acessorio"]) {
    const uid = progresso.equipado?.[slot];
    if (!uid) continue;
    const item = progresso.itensCraftados.find(it => it.uid === uid);
    if (!item || !item.stats) continue;
    for (const k of Object.keys(out)) {
      if (item.stats[k]) out[k] += item.stats[k];
    }
  }
  return out;
}

export function calcularPoderItem(item) {
  if (!item || item.tipo === "consumivel" || !item.stats) return 0;
  const s = item.stats;
  let p = (s.atk || 0) * 4.5 + (s.hpMax || 0) * 0.65 + (s.def || 0) * 3.2 + (s.crit || 0) * 140 + (s.vel || 0) * 0.25;
  if (item.encanto) p += 8;
  if (item.encanto2) p += 8;
  if (item.fusao) p += item.fusao * 10;
  return Math.max(0, Math.round(p * 10) / 10);
}

export function chanceFusaoItem(eff = {}) {
  return Math.min(1.0, (0.0005 + (eff?.chanceFusaoItemAdd || 0)) * (eff?.fusaoItemMult || 1));
}

export function chanceFusaoHabilidade(eff = {}) {
  return Math.min(1.0, (0.0002 + (eff?.chanceFusaoHabAdd || 0)) * (eff?.fusaoHabMult || 1));
}

export function custoFusaoItem(item1, item2) {
  const p = calcularPoderItem(item1) + calcularPoderItem(item2);
  return Math.max(25, Math.min(400, Math.round(25 + p * 0.4)));
}

export function custoFusaoHabilidade(existente) {
  return 80 * (1 + (existente?.nivel || 0));
}

export function tentarFundirItens(progresso, item1, item2, eff = {}) {
  if (!eff?.liberaFusaoItens) return { ok: false, motivo: "Desbloqueie 'Forja da Fusão' na Árvore (Anel 7)!" };
  if (!item1 || !item2 || item1.uid === item2.uid) return { ok: false, motivo: "Selecione 2 equipamentos diferentes!" };
  if (item1.tipo === "consumivel" || item2.tipo === "consumivel") return { ok: false, motivo: "Apenas equipamentos podem ser fundidos!" };
  if (!item1.slot || item1.slot !== item2.slot) return { ok: false, motivo: "Os dois itens precisam ser do mesmo tipo/slot!" };

  const custo = custoFusaoItem(item1, item2);
  if ((progresso.ouro || 0) < custo) return { ok: false, motivo: `Precisa de ${custo}g!` };

  progresso.ouro -= custo;
  progresso.fusoesItensTentativas = (progresso.fusoesItensTentativas || 0) + 1;

  // Desequipa item2 caso estivesse equipado e consome o catalisador
  if (progresso.equipado?.[item2.slot] === item2.uid) {
    progresso.equipado[item2.slot] = null;
  }
  progresso.itensCraftados = (progresso.itensCraftados || []).filter(x => x.uid !== item2.uid);

  const chance = chanceFusaoItem(eff);
  if (Math.random() >= chance) {
    return { ok: true, sucesso: false, chance, custo, itemBase: item1, itemConsumido: item2 };
  }

  // Sucesso: evolui o item base combinando poder dos dois itens!
  if (item1.qualidade === "horrivel") item1.qualidade = "meia_boca";
  else if (item1.qualidade === "meia_boca") item1.qualidade = "perfeito";

  item1.fusao = (item1.fusao || 0) + 1;
  const bonusFusao = 1 + (eff?.bonusFusaoItem || 0);
  const keys = new Set([...Object.keys(item1.stats || {}), ...Object.keys(item2.stats || {})]);
  const novosStats = {};
  for (const k of keys) {
    const v1 = item1.stats?.[k] || 0;
    const v2 = item2.stats?.[k] || 0;
    if (v1 < 0 && v2 >= 0) {
      novosStats[k] = 0;
    } else if (v1 < 0) {
      novosStats[k] = v1;
    } else {
      const merged = (v1 * 1.25 + Math.max(0, v2) * 0.65) * bonusFusao;
      novosStats[k] = k === "crit" ? +merged.toFixed(4) : +merged.toFixed(2);
    }
  }
  item1.stats = novosStats;
  item1.refino = Math.min(15, Math.max(item1.refino || 0, item2.refino || 0) + 1);
  progresso.maiorRefino = Math.max(progresso.maiorRefino || 0, item1.refino);

  if (!item1.encanto && item2.encanto) {
    item1.encanto = item2.encanto;
  } else if (item1.encanto && item2.encanto && item1.encanto !== item2.encanto && !item1.encanto2) {
    item1.encanto2 = item2.encanto;
  }

  progresso.fusoesItensSucesso = (progresso.fusoesItensSucesso || 0) + 1;
  return { ok: true, sucesso: true, chance, custo, item: item1, itemConsumido: item2 };
}

export function tentarFundirHabilidades(progresso, habA, habB, eff = {}) {
  if (!eff?.liberaFusaoHabilidades) return { ok: false, motivo: "Desbloqueie 'Fusão de Habilidades' na Árvore (Anel 12)!" };
  if (!habA || !habB || habA.id === habB.id) return { ok: false, motivo: "Selecione 2 habilidades diferentes!" };
  const possuidas = progresso.habilidadesMonstros || [];
  if (!possuidas.includes(habA.id) || !possuidas.includes(habB.id)) {
    return { ok: false, motivo: "Você precisa ter roubado as 2 habilidades!" };
  }

  const [a, b] = [habA.id, habB.id].sort();
  const fusaoId = `fusao_${a}__${b}`;
  if (!Array.isArray(progresso.habilidadesFundidas)) progresso.habilidadesFundidas = [];
  const existente = progresso.habilidadesFundidas.find(f => f.id === fusaoId);
  const custo = custoFusaoHabilidade(existente);
  if ((progresso.ouro || 0) < custo) return { ok: false, motivo: `Precisa de ${custo}g!` };

  progresso.ouro -= custo;
  progresso.fusoesHabilidadesTentativas = (progresso.fusoesHabilidadesTentativas || 0) + 1;

  const chance = chanceFusaoHabilidade(eff);
  if (Math.random() >= chance) {
    return { ok: true, sucesso: false, chance, custo };
  }

  progresso.fusoesHabilidadesSucesso = (progresso.fusoesHabilidadesSucesso || 0) + 1;
  if (existente) {
    existente.nivel = (existente.nivel || 1) + 1;
    return { ok: true, sucesso: true, chance, custo, fusao: existente, evoluiu: true };
  }

  const nomeCurtoA = (habA.nome || "").split(" ")[0];
  const nomeCurtoB = (habB.nome || "").split(" ")[0];
  const nova = {
    id: fusaoId,
    baseA: a,
    baseB: b,
    nome: `${nomeCurtoA} + ${nomeCurtoB}`,
    nomeCompleto: `${habA.nome} × ${habB.nome}`,
    cor: habA.cor || "#f2c14e",
    cor2: habB.cor || "#d182e0",
    nivel: 1
  };
  progresso.habilidadesFundidas.push(nova);
  return { ok: true, sucesso: true, chance, custo, fusao: nova, evoluiu: false };
}

export function formatarStatsCurto(stats) {
  if (!stats) return "";
  const map = { atk: "ATQ", hpMax: "HP", def: "DEF", crit: "CRIT", vel: "VEL" };
  return Object.entries(stats)
    .filter(([, v]) => v !== 0)
    .map(([k, v]) => {
      if (k === "crit") return `CRIT ${v > 0 ? "+" : ""}${(v * 100).toFixed(1).replace(".", ",")}%`;
      const valStr = Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1).replace(".", ",");
      return `${map[k] || k.toUpperCase()} ${v > 0 ? "+" : ""}${valStr}`;
    })
    .join(" · ");
}

export function compararStatsComEquipado(statsNovo, statsEquipado) {
  const keys = new Set([...Object.keys(statsNovo || {}), ...Object.keys(statsEquipado || {})]);
  const diffs = [];
  const map = { atk: "ATQ", hpMax: "HP", def: "DEF", crit: "CRIT", vel: "VEL" };
  for (const k of keys) {
    const a = statsNovo?.[k] || 0;
    const b = statsEquipado?.[k] || 0;
    const d = a - b;
    if (Math.abs(d) < 0.004) continue;
    const sinal = d > 0 ? "▲+" : "▼";
    if (k === "crit") {
      diffs.push({ k, d, txt: `${sinal}${(Math.abs(d) * 100).toFixed(1).replace(".", ",")}% ${map[k] || k}` });
    } else {
      const nStr = Math.abs(d) >= 10 || Math.abs(d - Math.round(d)) < 0.05
        ? String(Math.round(Math.abs(d)))
        : Math.abs(d).toFixed(1).replace(".", ",");
      diffs.push({ k, d, txt: `${sinal}${nStr} ${map[k] || k.toUpperCase()}` });
    }
  }
  return diffs;
}

export function calcularBonusConjuntos(progresso) {
  const out = {
    atkPct: 0, hpPct: 0, defPct: 0, critAdd: 0, velAdd: 0,
    ouroPct: 0, xpPct: 0, habMult: 1, lifesteal: 0,
    ativos: []
  };
  const contagem = new Map();
  for (const slot of ["arma", "armadura", "escudo", "acessorio"]) {
    const uid = progresso.equipado?.[slot];
    if (!uid) continue;
    const it = (progresso.itensCraftados || []).find(x => x.uid === uid);
    if (!it) continue;
    const conj = CONJUNTO_POR_RECEITA[it.receitaId];
    if (!conj) continue;
    const prev = contagem.get(conj.id) || { conjunto: conj, qtd: 0 };
    prev.qtd += 1;
    contagem.set(conj.id, prev);
  }
  for (const { conjunto, qtd } of contagem.values()) {
    let melhorBonus = null;
    for (const b of conjunto.bonus) {
      if (qtd >= b.req) melhorBonus = b;
    }
    if (!melhorBonus) continue;
    const e = melhorBonus.e;
    if (e.atkPct) out.atkPct += e.atkPct;
    if (e.hpPct) out.hpPct += e.hpPct;
    if (e.defPct) out.defPct += e.defPct;
    if (e.critAdd) out.critAdd += e.critAdd;
    if (e.velAdd) out.velAdd += e.velAdd;
    if (e.ouroPct) out.ouroPct += e.ouroPct;
    if (e.xpPct) out.xpPct += e.xpPct;
    if (e.habMult) out.habMult *= e.habMult;
    if (e.lifesteal) out.lifesteal += e.lifesteal;
    out.ativos.push({ conjunto, qtd, bonus: melhorBonus });
  }
  return out;
}

export function autoEquiparMelhor(progresso) {
  if (!progresso.equipado) progresso.equipado = { arma: null, armadura: null, escudo: null, acessorio: null };
  const lista = progresso.itensCraftados || [];
  const trocados = [];
  for (const slot of ["arma", "armadura", "escudo", "acessorio"]) {
    const atualUid = progresso.equipado[slot];
    const atual = atualUid ? lista.find(x => x.uid === atualUid) : null;
    let melhor = atual;
    let melhorPoder = atual ? calcularPoderItem(atual) : -1;
    for (const it of lista) {
      if (it.tipo === "consumivel" || it.slot !== slot) continue;
      const p = calcularPoderItem(it);
      if (p > melhorPoder + 0.05) {
        melhor = it;
        melhorPoder = p;
      }
    }
    if (melhor && melhor.uid !== atualUid) {
      progresso.equipado[slot] = melhor.uid;
      trocados.push({ slot, item: melhor });
    }
  }
  return { trocados, qtd: trocados.length };
}

export function valorVendaItem(it, receitaPorId = {}) {
  if (!it) return 0;
  const rarValor = { comum: 2, incomum: 6, raro: 18, epico: 50, lendario: 140 };
  const rec = receitaPorId[it.receitaId];
  const base = rarValor[rec?.raridade || "comum"] || 2;
  const qualMult = it.qualidade === "perfeito" ? 1.5 : (it.qualidade === "horrivel" ? 0.65 : 1.0);
  return Math.round(base * qualMult * (1 + (it.refino || 0) * 0.35) * (1 + (it.fusao || 0) * 0.5) * (it.tipo === "consumivel" ? (it.qtd || 1) : 1));
}

export function obterSobrasParaVenda(progresso, receitaPorId = {}) {
  const lista = progresso.itensCraftados || [];
  const equipadosSet = new Set(Object.values(progresso.equipado || {}).filter(Boolean));
  const melhorPorSlot = {};
  for (const slot of ["arma", "armadura", "escudo", "acessorio"]) {
    const uid = progresso.equipado?.[slot];
    const eq = uid ? lista.find(x => x.uid === uid) : null;
    if (eq) melhorPorSlot[slot] = calcularPoderItem(eq);
    else {
      for (const it of lista) {
        if (it.tipo !== "consumivel" && it.slot === slot) {
          melhorPorSlot[slot] = Math.max(melhorPorSlot[slot] || 0, calcularPoderItem(it));
        }
      }
    }
  }
  const sobras = [];
  let ouroTotal = 0;
  for (const it of lista) {
    if (it.tipo === "consumivel" || !it.slot) continue;
    if (equipadosSet.has(it.uid)) continue;
    if (it.fusao || it.encanto || it.encanto2) continue;
    const p = calcularPoderItem(it);
    const pRef = melhorPorSlot[it.slot] || 0;
    if (it.qualidade === "horrivel" || (pRef > 0 && p < pRef - 0.05)) {
      sobras.push(it);
      ouroTotal += valorVendaItem(it, receitaPorId);
    }
  }
  return { sobras, qtd: sobras.length, ouroTotal };
}

export function venderEmMassaSobras(progresso, receitaPorId = {}) {
  const { sobras, qtd, ouroTotal } = obterSobrasParaVenda(progresso, receitaPorId);
  if (qtd === 0) return { qtd: 0, ouroTotal: 0 };
  const remover = new Set(sobras.map(s => s.uid));
  progresso.itensCraftados = (progresso.itensCraftados || []).filter(it => !remover.has(it.uid));
  return { qtd, ouroTotal };
}

export function encontrarParAutoFusaoItem(progresso, preferredBaseUid = null) {
  const equips = (progresso.itensCraftados || []).filter(it => it.tipo !== "consumivel" && it.slot);
  const equipadosSet = new Set(Object.values(progresso.equipado || {}).filter(Boolean));

  const buscarCatalisador = (base) => {
    const cands = equips.filter(it =>
      it.uid !== base.uid &&
      it.slot === base.slot &&
      !equipadosSet.has(it.uid) &&
      !it.fusao &&
      !it.encanto &&
      !it.encanto2
    );
    if (cands.length === 0) return null;
    cands.sort((a, b) => calcularPoderItem(a) - calcularPoderItem(b));
    return cands[0];
  };

  if (preferredBaseUid) {
    const basePref = equips.find(it => it.uid === preferredBaseUid);
    if (basePref) {
      const cat = buscarCatalisador(basePref);
      if (cat) return { item1: basePref, item2: cat };
    }
  }

  // Caso contrário, prioriza o item equipado (ou mais forte) do slot que tenha catalisador seguro disponível
  const candidatosBase = [...equips].sort((a, b) => {
    const aEq = equipadosSet.has(a.uid) ? 1 : 0;
    const bEq = equipadosSet.has(b.uid) ? 1 : 0;
    if (aEq !== bEq) return bEq - aEq;
    return calcularPoderItem(b) - calcularPoderItem(a);
  });
  for (const base of candidatosBase) {
    const cat = buscarCatalisador(base);
    if (cat) return { item1: base, item2: cat };
  }
  return null;
}

export function encontrarParAutoFusaoHabilidade(progresso, habilidadesMap) {
  const possuidas = progresso.habilidadesMonstros || [];
  if (possuidas.length < 2) return null;
  const fundidasMap = new Map((progresso.habilidadesFundidas || []).map(f => [f.id, f]));
  let melhorPar = null;
  let melhorNivel = Infinity;
  for (let i = 0; i < possuidas.length; i++) {
    for (let j = i + 1; j < possuidas.length; j++) {
      const hA = habilidadesMap[possuidas[i]];
      const hB = habilidadesMap[possuidas[j]];
      if (!hA || !hB) continue;
      const [a, b] = [hA.id, hB.id].sort();
      const ex = fundidasMap.get(`fusao_${a}__${b}`);
      if (!ex) return { habA: hA, habB: hB };
      if ((ex.nivel || 1) < melhorNivel) {
        melhorNivel = ex.nivel || 1;
        melhorPar = { habA: hA, habB: hB };
      }
    }
  }
  return melhorPar;
}

