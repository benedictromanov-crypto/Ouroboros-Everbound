// ===== PERSISTÊNCIA LOCAL (localStorage v2, com migração automática da v1) =====
export const SAVE_KEY_V2 = "ouroboros_everbound_save_v2";
const SAVE_KEY_V1 = "ouroboros_everbound_save_v1";

export function criarProgressoPadrao() {
  return {
    versao: 2,
    loops: 0,
    nivel: 1,
    xp: 0,
    pontosLoop: 0,
    nosDesbloqueados: ["loop_temporal"],
    statusRoubados: { hp: 0, atk: 0, def: 0 },
    bauSalvo: {},           // mapa { materialId: qtd }
    itensCraftados: [],     // [{ uid, receitaId, nome, tipo, slot, qualidade, stats, efeito, qtd }]
    equipado: { arma: null, armadura: null, escudo: null, acessorio: null }, // uid
    mortesPorInimigo: {},
    abatesTotais: 0,
    abatesPorInimigo: {},
    essenciaPontos: 0,
    pontosPorAbateTotal: 0,
    dificuldade: 0,
    habilidadesMonstros: [],
    habilidadeMonstroEquipada: null,
    craftsTotais: { horrivel: 0, meia_boca: 0, perfeito: 0 },
    proximoUid: 1
  };
}

export function carregarProgresso(arvorePorId) {
  const base = criarProgressoPadrao();
  try {
    let bruto = localStorage.getItem(SAVE_KEY_V2);
    let veioV1 = false;
    if (!bruto) {
      bruto = localStorage.getItem(SAVE_KEY_V1);
      veioV1 = Boolean(bruto);
    }
    if (!bruto) return base;

    const d = JSON.parse(bruto);
    if (!d || typeof d !== "object") return base;

    const nos = Array.isArray(d.nosDesbloqueados)
      ? d.nosDesbloqueados.filter(id => arvorePorId.has(id))
      : [];
    if (!nos.includes("loop_temporal")) nos.unshift("loop_temporal");

    const habs = Array.isArray(d.habilidadesMonstros)
      ? d.habilidadesMonstros.filter(x => typeof x === "string")
      : [];
    const habEq = (typeof d.habilidadeMonstroEquipada === "string" && habs.includes(d.habilidadeMonstroEquipada))
      ? d.habilidadeMonstroEquipada
      : (habs[0] || null);

    const progresso = {
      versao: 2,
      loops: Number.isFinite(d.loops) ? Math.max(0, Math.floor(d.loops)) : 0,
      nivel: Number.isFinite(d.nivel) ? Math.max(1, Math.floor(d.nivel)) : 1,
      xp: Number.isFinite(d.xp) ? Math.max(0, Math.floor(d.xp)) : 0,
      pontosLoop: Number.isFinite(d.pontosLoop) ? Math.max(0, Math.floor(d.pontosLoop)) : 0,
      nosDesbloqueados: nos,
      statusRoubados: {
        hp:  Number.isFinite(d.statusRoubados?.hp)  ? Math.max(0, d.statusRoubados.hp)  : 0,
        atk: Number.isFinite(d.statusRoubados?.atk) ? Math.max(0, d.statusRoubados.atk) : 0,
        def: Number.isFinite(d.statusRoubados?.def) ? Math.max(0, d.statusRoubados.def) : 0
      },
      bauSalvo: (d.bauSalvo && typeof d.bauSalvo === "object") ? d.bauSalvo : {},
      itensCraftados: Array.isArray(d.itensCraftados) ? d.itensCraftados : [],
      equipado: (d.equipado && typeof d.equipado === "object")
        ? { arma: d.equipado.arma || null, armadura: d.equipado.armadura || null, escudo: d.equipado.escudo || null, acessorio: d.equipado.acessorio || null }
        : { arma: null, armadura: null, escudo: null, acessorio: null },
      mortesPorInimigo: (d.mortesPorInimigo && typeof d.mortesPorInimigo === "object") ? d.mortesPorInimigo : {},
      abatesTotais: Number.isFinite(d.abatesTotais) ? Math.max(0, Math.floor(d.abatesTotais)) : 0,
      abatesPorInimigo: (d.abatesPorInimigo && typeof d.abatesPorInimigo === "object") ? d.abatesPorInimigo : {},
      essenciaPontos: Number.isFinite(d.essenciaPontos) ? Math.max(0, d.essenciaPontos) : 0,
      pontosPorAbateTotal: Number.isFinite(d.pontosPorAbateTotal) ? Math.max(0, Math.floor(d.pontosPorAbateTotal)) : 0,
      dificuldade: Number.isFinite(d.dificuldade) ? Math.max(0, Math.min(3, Math.floor(d.dificuldade))) : 0,
      habilidadesMonstros: habs,
      habilidadeMonstroEquipada: habEq,
      craftsTotais: (d.craftsTotais && typeof d.craftsTotais === "object")
        ? { horrivel: d.craftsTotais.horrivel || 0, meia_boca: d.craftsTotais.meia_boca || 0, perfeito: d.craftsTotais.perfeito || 0 }
        : { horrivel: 0, meia_boca: 0, perfeito: 0 },
      proximoUid: Number.isFinite(d.proximoUid) ? Math.max(1, Math.floor(d.proximoUid)) : 1
    };

    if (veioV1) salvarProgresso(progresso);
    return progresso;
  } catch {
    return base;
  }
}

export function salvarProgresso(progresso) {
  try {
    localStorage.setItem(SAVE_KEY_V2, JSON.stringify(progresso));
  } catch {
    // ignora erro se o navegador bloquear localStorage
  }
}
