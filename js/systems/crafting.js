// ===== SISTEMA DE CRAFT, BANCADAS, QTE ESCALÁVEL E COMPARAÇÃO DE PODER =====
import { MATERIAIS, RARIDADES } from "../data/materials.js";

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
  return Math.max(0, Math.round(p * 10) / 10);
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
