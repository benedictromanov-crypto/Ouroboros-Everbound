// ===== SISTEMA DE CRAFT, BANCADAS E QUICK-TIME EVENTS (QTE) =====
// 3 estados de qualidade:
//   - horrivel   (0.65×)
//   - meia_boca  (1.00×)
//   - perfeito   (1.45×)
//
// Cada bancada tem um QTE próprio cuja dificuldade varia pela raridade e pelos materiais da receita,
// e é suavizado diretamente pelos nós liberados na Árvore do Ouroboros!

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

export function criarSessaoQTE(receita, eff, opts = {}) {
  const rar = RARIDADES[receita.raridade] || RARIDADES.comum;
  const qd = Boolean(opts?.quebraDimensional);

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

  let vel = Math.max(0.70, rar.qteVel * 1.18 * velMat * Math.max(0.48, 1 - bonusLento));
  let zonaBase = Math.min(0.38, Math.max(0.09, 0.20 * rar.qteZona * zonaMat * (1 + bonusZona)));
  let zonaPerf = Math.min(0.20, Math.max(0.04, zonaBase * 0.38));

  if (qd) {
    vel *= 1.68;
    zonaBase = Math.max(0.055, zonaBase * 0.50);
    zonaPerf = Math.max(0.022, zonaBase * 0.32);
  }

  return {
    receita,
    quebraDimensional: qd,
    bancada: receita.bancada, // ferreiro | carpintaria | alquimia
    rodada: 0,
    totalRodadas: rar.rodadas,
    notas: [],                // 0 = horrivel, 1 = meia_boca, 2 = perfeito
    pos: 0,                   // cursor 0..1 (barra ou anel)
    dir: 1,
    vel: vel * (receita.bancada === "alquimia" ? 0.88 : 1.0),
    alvoCentro: 0.35 + Math.random() * 0.38,
    zonaMeia: zonaBase,
    zonaPerfeita: zonaPerf,
    feedbackTempo: 0,
    ultimoAcerto: null        // "horrivel" | "meia_boca" | "perfeito"
  };
}

export function atualizarQTE(qte, dt) {
  if (!qte) return;
  if (qte.feedbackTempo > 0) {
    qte.feedbackTempo = Math.max(0, qte.feedbackTempo - dt);
  }
  if (qte.rodada >= qte.totalRodadas) return;

  if (qte.bancada === "carpintaria") {
    // Anel contraindo: começa em 0 e cresce até 1 (passar de 1 reinicia como erro suave)
    qte.pos += qte.vel * 0.72 * dt;
    if (qte.pos >= 1.0) {
      registrarAcertoQTE(qte, 0);
    }
  } else {
    // Ferreiro (bigorna) e Alquimia (caldeirão): cursor vai e volta na barra térmica
    qte.pos += qte.dir * qte.vel * 0.92 * dt;
    if (qte.pos >= 1) { qte.pos = 1; qte.dir = -1; }
    if (qte.pos <= 0) { qte.pos = 0; qte.dir = 1; }
  }
}

export function registrarAcertoQTE(qte, notaForcada) {
  if (!qte || qte.rodada >= qte.totalRodadas) return null;
  let nota = notaForcada;
  if (nota === undefined) {
    const dist = Math.abs(qte.pos - qte.alvoCentro);
    if (dist <= qte.zonaPerfeita / 2) nota = 2;
    else if (dist <= qte.zonaMeia / 2) nota = 1;
    else nota = 0;
  }

  qte.notas.push(nota);
  qte.ultimoAcerto = nota === 2 ? "perfeito" : (nota === 1 ? "meia_boca" : "horrivel");
  qte.feedbackTempo = 0.55;
  qte.rodada += 1;

  // Nova posição alvo para a próxima rodada
  qte.pos = qte.bancada === "carpintaria" ? 0 : Math.random() * 0.25;
  qte.dir = 1;
  qte.alvoCentro = 0.30 + Math.random() * 0.44;
  return qte.ultimoAcerto;
}

export function finalizarCraft(progresso, qte, eff) {
  const soma = qte.notas.reduce((a, b) => a + b, 0);
  const media = qte.notas.length > 0 ? soma / qte.notas.length : 0;

  let qualidadeId = "horrivel";
  if (media >= 1.65) qualidadeId = "perfeito";
  else if (media >= 0.80) qualidadeId = "meia_boca";

  const receita = qte.receita;

  // Bônus da Árvore: chance de elevar Meia-Boca -> Perfeito
  if (qualidadeId === "meia_boca") {
    let chUp = 0;
    if (receita.bancada === "ferreiro") chUp = eff.chancePerfeitoForja || 0;
    else if (receita.bancada === "carpintaria" || receita.bancada === "marcenaria") chUp = eff.chancePerfeitoMarcenaria || 0;
    if (chUp > 0 && Math.random() < chUp) qualidadeId = "perfeito";
  }

  const qInfo = QUALIDADES[qualidadeId];
  progresso.craftsTotais[qualidadeId] = (progresso.craftsTotais[qualidadeId] || 0) + 1;

  // Multiplicador de status vindo da bancada na Árvore
  let multBancada = 1;
  if (receita.bancada === "ferreiro") multBancada += eff.bonusCraftForja || 0;
  else if (receita.bancada === "carpintaria") multBancada += eff.bonusCraftMarcenaria || 0;
  else if (receita.bancada === "alquimia") multBancada += eff.potenciaPocao || 0;

  const multTotal = qInfo.mult * multBancada;

  // Reembolso parcial em craft Horrível (passiva de Relíquias)
  let reembolsado = null;
  if (qualidadeId === "horrivel" && eff.chanceReembolsoCraft > 0 && Math.random() < eff.chanceReembolsoCraft) {
    const keys = Object.keys(receita.ingredientes);
    if (keys.length > 0) {
      const k = keys[Math.floor(Math.random() * keys.length)];
      progresso.bauSalvo[k] = (progresso.bauSalvo[k] || 0) + 1;
      reembolsado = k;
    }
  }

  // Quantidade produzida (chance de craft duplo na Alquimia!)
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

  // Empilha consumíveis de mesma receita + qualidade; mantém equipamentos únicos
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
