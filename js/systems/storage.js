// ===== PERSISTÊNCIA LOCAL (localStorage v3, com migração automática da v1/v2) =====
import { gerarContratos, gerarMissaoGuildaFase, PORTAIS_ESTRADA } from "../data/worldData.js";

export const SAVE_KEY_V3 = "ouroboros_everbound_save_v3";
export const SAVE_KEY_V2 = "ouroboros_everbound_save_v2";
const SAVE_KEY_V1 = "ouroboros_everbound_save_v1";

export function ehNomeQuebraDimensional(nome) {
  return String(nome || "").trim().replace(/\s+/g, " ").toLowerCase() === "benedict romanov";
}

export function criarProgressoPadrao() {
  return {
    versao: 3,
    nomePersonagem: "",
    criacaoConcluida: false,
    quebraDimensional: false,
    armaInicial: null,
    loops: 0,
    nivel: 1,
    xp: 0,
    ouro: 25,
    ouroGanhoTotal: 25,
    pedrasRefino: 2,
    pergEncanto: 0,
    chavesTesouro: 1,
    biomaAtual: "floresta",
    pontosLoop: 0,
    nosDesbloqueados: ["loop_temporal"],
    statusRoubados: { hp: 0, atk: 0, def: 0 },
    bauSalvo: {},
    itensCraftados: [],
    equipado: { arma: null, armadura: null, escudo: null, acessorio: null },
    mortesPorInimigo: {},
    abatesTotais: 0,
    abatesPorInimigo: {},
    elitesDerrotados: 0,
    bossesDerrotados: 0,
    bausAbertos: 0,
    maiorCombo: 0,
    maiorRefino: 0,
    encantamentosFeitos: 0,
    essenciaPontos: 0,
    pontosPorAbateTotal: 0,
    dificuldade: 0,
    habilidadesMonstros: [],
    habilidadesFundidas: [],
    habilidadeMonstroEquipada: null,
    fusoesItensTentativas: 0,
    fusoesItensSucesso: 0,
    fusoesHabilidadesTentativas: 0,
    fusoesHabilidadesSucesso: 0,
    petsDesbloqueados: [],
    petEquipado: null,
    petNiveis: {},
    tituloEquipado: "novata",
    conquistas: [],
    contratos: gerarContratos(101, 1),
    contratosCompletos: 0,
    missaoGuildaFase: 1,
    missaoGuilda: null,
    missoesGuildaCompletas: 0,
    portaisAtivos: PORTAIS_ESTRADA.map(p => p.id),
    autoUpRamo: "todos",
    autoUpAtivo: false,
    ascensoes: 0,
    cristaisAsc: 0,
    rankIndex: 0,
    maiorRankIndex: 0,
    prestigiosTotais: 0,
    abatesNoRank: 0,
    bossesNoRank: 0,
    craftsTotais: { horrivel: 0, meia_boca: 0, perfeito: 0 },
    fragmentosProibidos: 0,
    bencaosProibidas: {},
    modificadoresAtivos: [],
    melhorRunAbates: 0,
    melhorRunDist: 0,
    reliquiasDescobertas: [],
    proximoUid: 1
  };
}

export function carregarProgresso(arvorePorId) {
  const base = criarProgressoPadrao();
  try {
    let bruto = localStorage.getItem(SAVE_KEY_V3);
    let migrou = false;
    if (!bruto) {
      bruto = localStorage.getItem(SAVE_KEY_V2);
      migrou = Boolean(bruto);
    }
    if (!bruto) {
      bruto = localStorage.getItem(SAVE_KEY_V1);
      migrou = Boolean(bruto);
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
    const habsFundidas = Array.isArray(d.habilidadesFundidas)
      ? d.habilidadesFundidas.filter(f => f && typeof f === "object" && typeof f.id === "string" && typeof f.baseA === "string" && typeof f.baseB === "string")
      : [];
    const ehHabValida = id => typeof id === "string" && (habs.includes(id) || habsFundidas.some(f => f.id === id));
    const habEq = ehHabValida(d.habilidadeMonstroEquipada)
      ? d.habilidadeMonstroEquipada
      : (habsFundidas[0]?.id || habs[0] || null);

    const pets = Array.isArray(d.petsDesbloqueados)
      ? d.petsDesbloqueados.filter(x => typeof x === "string")
      : [];
    const petEq = (typeof d.petEquipado === "string" && pets.includes(d.petEquipado))
      ? d.petEquipado
      : (pets[0] || null);

    const nivel = Number.isFinite(d.nivel) ? Math.max(1, Math.floor(d.nivel)) : 1;
    const nomePersonagem = typeof d.nomePersonagem === "string" ? d.nomePersonagem.trim().slice(0, 32) : "";
    const quebraDimensional = Boolean(d.quebraDimensional) || ehNomeQuebraDimensional(nomePersonagem);
    const armaInicial = (d.armaInicial === "sword" || d.armaInicial === "staff") ? d.armaInicial : null;
    const criacaoConcluida = Boolean(d.criacaoConcluida) && nomePersonagem.length > 0 && Boolean(armaInicial);

    const progresso = {
      versao: 3,
      nomePersonagem,
      criacaoConcluida,
      quebraDimensional,
      armaInicial,
      loops: Number.isFinite(d.loops) ? Math.max(0, Math.floor(d.loops)) : 0,
      nivel,
      xp: Number.isFinite(d.xp) ? Math.max(0, Math.floor(d.xp)) : 0,
      ouro: Number.isFinite(d.ouro) ? Math.max(0, Math.floor(d.ouro)) : base.ouro,
      ouroGanhoTotal: Number.isFinite(d.ouroGanhoTotal) ? Math.max(0, Math.floor(d.ouroGanhoTotal)) : base.ouroGanhoTotal,
      pedrasRefino: Number.isFinite(d.pedrasRefino) ? Math.max(0, Math.floor(d.pedrasRefino)) : base.pedrasRefino,
      pergEncanto: Number.isFinite(d.pergEncanto) ? Math.max(0, Math.floor(d.pergEncanto)) : 0,
      chavesTesouro: Number.isFinite(d.chavesTesouro) ? Math.max(0, Math.floor(d.chavesTesouro)) : base.chavesTesouro,
      biomaAtual: typeof d.biomaAtual === "string" ? d.biomaAtual : "floresta",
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
      elitesDerrotados: Number.isFinite(d.elitesDerrotados) ? Math.max(0, Math.floor(d.elitesDerrotados)) : 0,
      bossesDerrotados: Number.isFinite(d.bossesDerrotados) ? Math.max(0, Math.floor(d.bossesDerrotados)) : 0,
      bausAbertos: Number.isFinite(d.bausAbertos) ? Math.max(0, Math.floor(d.bausAbertos)) : 0,
      maiorCombo: Number.isFinite(d.maiorCombo) ? Math.max(0, Math.floor(d.maiorCombo)) : 0,
      maiorRefino: Number.isFinite(d.maiorRefino) ? Math.max(0, Math.floor(d.maiorRefino)) : 0,
      encantamentosFeitos: Number.isFinite(d.encantamentosFeitos) ? Math.max(0, Math.floor(d.encantamentosFeitos)) : 0,
      essenciaPontos: Number.isFinite(d.essenciaPontos) ? Math.max(0, d.essenciaPontos) : 0,
      pontosPorAbateTotal: Number.isFinite(d.pontosPorAbateTotal) ? Math.max(0, Math.floor(d.pontosPorAbateTotal)) : 0,
      dificuldade: Number.isFinite(d.dificuldade) ? Math.max(0, Math.min(3, Math.floor(d.dificuldade))) : 0,
      habilidadesMonstros: habs,
      habilidadesFundidas: habsFundidas,
      habilidadeMonstroEquipada: habEq,
      fusoesItensTentativas: Number.isFinite(d.fusoesItensTentativas) ? Math.max(0, Math.floor(d.fusoesItensTentativas)) : 0,
      fusoesItensSucesso: Number.isFinite(d.fusoesItensSucesso) ? Math.max(0, Math.floor(d.fusoesItensSucesso)) : 0,
      fusoesHabilidadesTentativas: Number.isFinite(d.fusoesHabilidadesTentativas) ? Math.max(0, Math.floor(d.fusoesHabilidadesTentativas)) : 0,
      fusoesHabilidadesSucesso: Number.isFinite(d.fusoesHabilidadesSucesso) ? Math.max(0, Math.floor(d.fusoesHabilidadesSucesso)) : 0,
      petsDesbloqueados: pets,
      petEquipado: petEq,
      petNiveis: (d.petNiveis && typeof d.petNiveis === "object") ? d.petNiveis : {},
      tituloEquipado: typeof d.tituloEquipado === "string" ? d.tituloEquipado : "novata",
      conquistas: Array.isArray(d.conquistas) ? d.conquistas.filter(x => typeof x === "string") : [],
      contratos: Array.isArray(d.contratos) && d.contratos.length > 0 ? d.contratos : gerarContratos(101, nivel),
      contratosCompletos: Number.isFinite(d.contratosCompletos) ? Math.max(0, Math.floor(d.contratosCompletos)) : 0,
      missaoGuildaFase: Number.isFinite(d.missaoGuildaFase) ? Math.max(1, Math.floor(d.missaoGuildaFase)) : 1,
      missaoGuilda: (d.missaoGuilda && typeof d.missaoGuilda === "object" && d.missaoGuilda.alvoId)
        ? d.missaoGuilda
        : null,
      missoesGuildaCompletas: Number.isFinite(d.missoesGuildaCompletas) ? Math.max(0, Math.floor(d.missoesGuildaCompletas)) : 0,
      portaisAtivos: Array.isArray(d.portaisAtivos) ? d.portaisAtivos.filter(x => typeof x === "string") : PORTAIS_ESTRADA.map(p => p.id),
      autoUpRamo: typeof d.autoUpRamo === "string" ? d.autoUpRamo : "todos",
      autoUpAtivo: Boolean(d.autoUpAtivo),
      ascensoes: Number.isFinite(d.ascensoes) ? Math.max(0, Math.floor(d.ascensoes)) : 0,
      cristaisAsc: Number.isFinite(d.cristaisAsc) ? Math.max(0, Math.floor(d.cristaisAsc)) : 0,
      rankIndex: Number.isFinite(d.rankIndex) ? Math.max(0, Math.min(27, Math.floor(d.rankIndex))) : 0,
      maiorRankIndex: Number.isFinite(d.maiorRankIndex) ? Math.max(0, Math.min(27, Math.floor(d.maiorRankIndex))) : 0,
      prestigiosTotais: Number.isFinite(d.prestigiosTotais) ? Math.max(0, Math.floor(d.prestigiosTotais)) : 0,
      abatesNoRank: Number.isFinite(d.abatesNoRank) ? Math.max(0, Math.floor(d.abatesNoRank)) : 0,
      bossesNoRank: Number.isFinite(d.bossesNoRank) ? Math.max(0, Math.floor(d.bossesNoRank)) : 0,
      craftsTotais: (d.craftsTotais && typeof d.craftsTotais === "object")
        ? { horrivel: d.craftsTotais.horrivel || 0, meia_boca: d.craftsTotais.meia_boca || 0, perfeito: d.craftsTotais.perfeito || 0 }
        : { horrivel: 0, meia_boca: 0, perfeito: 0 },
      fragmentosProibidos: Number.isFinite(d.fragmentosProibidos) ? Math.max(0, Math.floor(d.fragmentosProibidos)) : 0,
      bencaosProibidas: (d.bencaosProibidas && typeof d.bencaosProibidas === "object") ? d.bencaosProibidas : {},
      modificadoresAtivos: Array.isArray(d.modificadoresAtivos) ? d.modificadoresAtivos.filter(x => typeof x === "string") : [],
      melhorRunAbates: Number.isFinite(d.melhorRunAbates) ? Math.max(0, Math.floor(d.melhorRunAbates)) : 0,
      melhorRunDist: Number.isFinite(d.melhorRunDist) ? Math.max(0, Math.floor(d.melhorRunDist)) : 0,
      reliquiasDescobertas: Array.isArray(d.reliquiasDescobertas) ? d.reliquiasDescobertas.filter(x => typeof x === "string") : [],
      proximoUid: Number.isFinite(d.proximoUid) ? Math.max(1, Math.floor(d.proximoUid)) : 1
    };

    if (migrou) salvarProgresso(progresso);
    return progresso;
  } catch {
    return base;
  }
}

export function salvarProgresso(progresso) {
  try {
    localStorage.setItem(SAVE_KEY_V3, JSON.stringify(progresso));
  } catch {
    // ignora erro se o navegador bloquear localStorage
  }
}
