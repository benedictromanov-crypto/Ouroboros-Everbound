// ===== CATÁLOGO EXPANDIDO DO MUNDO DE OUROBOROS =====
// Biomas, Climas, Ciclo Dia/Noite, Elites, Pets, Encantamentos, Títulos, Loja, Conquistas e Contratos.

export const BIOMAS = [
  {
    id: "floresta",
    nome: "Floresta Antiga",
    reqAbates: 0,
    cor: "#6ec94b",
    tint: "rgba(0,0,0,0)",
    chaoCor: "#4d351e",
    multStats: 1.0,
    multXp: 1.0,
    multOuro: 1.0,
    inimigos: ["slime_green", "horned_rabbit", "mushroom_walker", "forest_beetle", "goblin_scout", "forest_wolf", "treant_sapling", "goblin_shaman"],
    desc: "Floresta viva cheia de criaturas iniciais e recursos naturais."
  },
  {
    id: "caverna",
    nome: "Cavernas Profundas",
    reqAbates: 15,
    cor: "#5cb8e6",
    tint: "rgba(18, 26, 52, 0.56)",
    chaoCor: "#2c2f3b",
    multStats: 1.55,
    multXp: 1.75,
    multOuro: 2.6,
    inimigos: ["cave_bat", "cave_bat", "stone_golem", "forest_beetle", "goblin_shaman"],
    desc: "Gruta escura rica em minérios, Morcegos e Golens de Pedra."
  },
  {
    id: "ruinas",
    nome: "Ruínas do Tempo",
    reqAbates: 35,
    cor: "#c988e6",
    tint: "rgba(42, 14, 58, 0.58)",
    chaoCor: "#2b2033",
    multStats: 2.35,
    multXp: 2.8,
    multOuro: 6.5,
    inimigos: ["shadow_knight", "shadow_knight", "stone_golem", "cave_bat", "goblin_shaman"],
    desc: "Antigo santuário dominado pelos Cavaleiros das Sombras."
  },
  {
    id: "arena_boss",
    nome: "Trono do Guardião",
    reqAbates: 55,
    cor: "#f2c14e",
    tint: "rgba(58, 22, 12, 0.52)",
    chaoCor: "#3d2415",
    multStats: 1.0,
    multXp: 4.5,
    multOuro: 16.0,
    boss: "ouroboros_warden",
    inimigos: ["shadow_knight", "cave_bat"],
    desc: "Arena do chefe supremo Guardião Ouroboros!"
  }
];

export const BIOMA_POR_ID = Object.fromEntries(BIOMAS.map(b => [b.id, b]));

export const PERIODOS_DIA = [
  { id: "amanhecer", nome: "Amanhecer", tint: "rgba(255, 168, 92, 0.14)", multXp: 1.05, multRaro: 1.05, multHab: 1.0, cor: "#ffb36b" },
  { id: "dia",       nome: "Dia",       tint: "rgba(0, 0, 0, 0)",          multXp: 1.00, multRaro: 1.00, multHab: 1.0, cor: "#ffe87a" },
  { id: "entardecer",nome: "Entardecer",tint: "rgba(218, 92, 48, 0.22)",  multXp: 1.15, multRaro: 1.15, multHab: 1.15,cor: "#f08546" },
  { id: "noite",     nome: "Noite",     tint: "rgba(12, 18, 48, 0.44)",   multXp: 1.38, multRaro: 1.35, multHab: 1.8, cor: "#7ec8ff" }
];

export const CLIMAS = [
  { id: "limpo",      nome: "Céu Limpo",       cor: "#ffe87a", multXp: 1.0,  multOuro: 1.0,  multHab: 1.0,  multLoot: 1.0 },
  { id: "chuva",      nome: "Chuva",           cor: "#7ec8ff", multXp: 1.12, multOuro: 1.0,  multHab: 1.1,  multLoot: 1.28 },
  { id: "nevoa",      nome: "Névoa Mística",   cor: "#c8b8ff", multXp: 1.20, multOuro: 1.15, multHab: 1.45, multLoot: 1.15 },
  { id: "tempestade", nome: "Tempestade Arcana",cor: "#78ffe0",multXp: 1.35, multOuro: 1.35, multHab: 1.9,  multLoot: 1.35 },
  { id: "eclipse",    nome: "Eclipse Dourado", cor: "#f2c14e", multXp: 1.75, multOuro: 2.0,  multHab: 3.0,  multLoot: 1.6 }
];

export const ELITE_AFIXOS = [
  { id: "alfa",     nome: "Alfa",     cor: "#ff6b5a", hp: 2.2, atk: 1.55, def: 1.35, vel: 1.15, xp: 2.8, ouro: 3.0, hab: 2.8 },
  { id: "blindado", nome: "Blindado", cor: "#7cc8ff", hp: 2.8, atk: 1.25, def: 2.15, vel: 0.92, xp: 3.0, ouro: 3.2, hab: 2.5 },
  { id: "veloz",    nome: "Veloz",    cor: "#78ffe0", hp: 1.85,atk: 1.45, def: 1.15, vel: 1.42, xp: 2.7, ouro: 2.8, hab: 3.0 },
  { id: "sombrio",  nome: "Sombrio",  cor: "#c988e6", hp: 2.6, atk: 1.75, def: 1.5,  vel: 1.2,  xp: 3.4, ouro: 3.5, hab: 4.2 },
  { id: "dourado",  nome: "Dourado",  cor: "#f2c14e", hp: 2.4, atk: 1.35, def: 1.4,  vel: 1.25, xp: 4.2, ouro: 6.5, hab: 3.5 }
];

export const ENCANTAMENTOS = [
  { id: "flamejante", nome: "Flamejante", cor: "#ff7840", desc: "Aplica Queimadura nos golpes (DoT).",          atkPct: 0.08, burn: 0.45 },
  { id: "gelido",     nome: "Gélido",     cor: "#78d5ff", desc: "Aplica Lentidão e reduz vel. inimiga.",        defAdd: 2,    slow: 0.55 },
  { id: "vampirico",  nome: "Vampírico",  cor: "#ff5c77", desc: "Cura 4% do dano causado em combate.",          lifesteal: 0.04 },
  { id: "trovejante", nome: "Trovejante", cor: "#ffe866", desc: "+10% Crítico e +20% Dano Crítico.",            critAdd: 0.10, critMultAdd: 0.20 },
  { id: "veloz",      nome: "Ventoso",    cor: "#78ffc8", desc: "+45 Velocidade e -12% recarga das skills.",    velAdd: 45,   cdr: 0.12 },
  { id: "fortuna",    nome: "da Fortuna", cor: "#f2c14e", desc: "+35% Ouro e +25% XP por abate.",               ouroPct: 0.35,xpPct: 0.25 },
  { id: "ouroboros",  nome: "Ouroboros",  cor: "#d182e0", desc: "+15% ATQ/HP e ×1,6 chance de Roubar Hab.",     atkPct: 0.15, hpPct: 0.15, habMult: 1.6 }
];
export const ENCANTAMENTO_POR_ID = Object.fromEntries(ENCANTAMENTOS.map(e => [e.id, e]));

export const PETS = [
  {
    id: "slime_jr", nome: "Slime Jr.", cor: "#6ec94b", custo: 75,
    papel: "Curandeiro", desc: "Recupera 4% (+0,3%/nv) do HP máx a cada 6s na floresta.",
    bonus: { regenPct: 0.04, regenPorNv: 0.003 }
  },
  {
    id: "coelhinho", nome: "Coelho Ágil", cor: "#ffe5a8", custo: 160,
    papel: "Coletor", desc: "+35 alcance de coleta e +30 (+4/nv) Velocidade.",
    bonus: { coletaAdd: 35, velAdd: 30, velPorNv: 4 }
  },
  {
    id: "coruja_sabia", nome: "Coruja Sábia", cor: "#7ec8ff", custo: 320,
    papel: "Estudiosa", desc: "+22% (+3%/nv) XP e +12% (+1,5%/nv) Essência por abate.",
    bonus: { xpPct: 0.22, xpPorNv: 0.03, essPct: 0.12, essPorNv: 0.015 }
  },
  {
    id: "fada_clareira", nome: "Fada Dourada", cor: "#f2c14e", custo: 600,
    papel: "Riqueza", desc: "+35% (+4%/nv) Ouro e cura 3% HP ao coletar itens.",
    bonus: { ouroPct: 0.35, ouroPorNv: 0.04, curaLoot: 0.03 }
  },
  {
    id: "lobo_sombrio", nome: "Lobinho Sombrio", cor: "#c988e6", custo: 1050,
    papel: "Atacante", desc: "Ataca inimigos próximos a cada 1,8s causando 0,8× (+0,12/nv) ATQ.",
    bonus: { atkPet: 0.8, atkPorNv: 0.12 }
  },
  {
    id: "mini_ouroboros", nome: "Filhote Ouroboros", cor: "#ff99e6", custo: 2200,
    papel: "Mítico", desc: "Dispara fogo (1,1× ATQ), +30% XP/Ouro e ×2,5 chance de Roubar Hab.!",
    bonus: { atkPet: 1.1, atkPorNv: 0.18, xpPct: 0.30, ouroPct: 0.30, habMult: 2.5 }
  }
];
export const PET_POR_ID = Object.fromEntries(PETS.map(p => [p.id, p]));

export const TITULOS = [
  { id: "novata",      nome: "Novata",            cor: "#d8c7a6", req: "Inicial",                 bonus: { xpPct: 0 },                 check: () => true },
  { id: "cacadora",    nome: "Caçadora de Slimes",cor: "#6ec94b", req: "10 abates",               bonus: { atkPct: 0.05 },             check: p => (p.abatesTotais || 0) >= 10 },
  { id: "veterana",    nome: "Lâmina Veterana",   cor: "#5cb8e6", req: "50 abates",               bonus: { atkPct: 0.10, critAdd: 0.03 }, check: p => (p.abatesTotais || 0) >= 50 },
  { id: "artesa",      nome: "Artesã Perfeita",   cor: "#f2c14e", req: "5 crafts Perfeitos",      bonus: { ouroPct: 0.15 },            check: p => (p.craftsTotais?.perfeito || 0) >= 5 },
  { id: "reencarnada", nome: "Eterna do Loop",    cor: "#ff8866", req: "5 Loops Temporais",       bonus: { hpPct: 0.12 },              check: p => (p.loops || 0) >= 5 },
  { id: "mimica",      nome: "Devora-Habilidades",cor: "#d182e0", req: "1 Hab. Roubada",          bonus: { habMult: 1.5, atkPct: 0.12 },check: p => (p.habilidadesMonstros?.length || 0) >= 1 },
  { id: "matadora",    nome: "Algoz de Guardiões",cor: "#ff5c77", req: "Derrotar o Boss",         bonus: { atkPct: 0.22, xpPct: 0.25 }, check: p => (p.bossesDerrotados || 0) >= 1 },
  { id: "ascendente",  nome: "Ascendente",        cor: "#ffe066", req: "1 Ascensão Ouroboros",    bonus: { xpPct: 0.35, ouroPct: 0.35, habMult: 2.0 }, check: p => (p.ascensoes || 0) >= 1 }
];
export const TITULO_POR_ID = Object.fromEntries(TITULOS.map(t => [t.id, t]));

export const ITENS_LOJA = [
  { id: "pedra_refino",    nome: "Pedra de Refino ×2",     tipo: "consumivel_meta", campo: "pedrasRefino",    qtd: 2, preco: 40,   cor: "#7cc8ff", desc: "Usada para refinar equipamentos até +15." },
  { id: "perg_encanto",    nome: "Pergaminho Encantado",   tipo: "consumivel_meta", campo: "pergEncanto",     qtd: 1, preco: 115,  cor: "#c988e6", desc: "Aplica um encantamento elemental aleatório em um item." },
  { id: "chave_tesouro",   nome: "Chave Dourada ×1",       tipo: "consumivel_meta", campo: "chavesTesouro",   qtd: 1, preco: 75,   cor: "#f2c14e", desc: "Abre baús na estrada com o dobro de recompensas!" },
  { id: "mat_cobre",       nome: "Minério de Cobre ×4",    tipo: "material",        item: "minerio_cobre",    qtd: 4, preco: 22,   cor: "#c47141", desc: "Pacote de cobre para a Forja." },
  { id: "mat_ferro",       nome: "Minério de Ferro ×3",    tipo: "material",        item: "minerio_ferro",    qtd: 3, preco: 50,   cor: "#8aa0b5", desc: "Pacote de ferro para armas melhores." },
  { id: "mat_carvao",      nome: "Carvão de Brasa ×3",     tipo: "material",        item: "carvao_brasa",     qtd: 3, preco: 45,   cor: "#f08546", desc: "Combustível essencial para têmpera." },
  { id: "mat_erva",        nome: "Erva da Floresta ×5",    tipo: "material",        item: "erva_floresta",    qtd: 5, preco: 20,   cor: "#3da368", desc: "Ótima para fabricar poções de cura." },
  { id: "mat_poeira",      nome: "Poeira Estelar ×2",      tipo: "material",        item: "poeira_estelar",   qtd: 2, preco: 65,   cor: "#fff4b8", desc: "Pó mágico para cajados, mantos e elixires." },
  { id: "mat_cristal",     nome: "Cristal Arcano ×2",      tipo: "material",        item: "cristal_arcano",   qtd: 2, preco: 130,  cor: "#4fa7e8", desc: "Cristal raro para receitas épicas." },
  { id: "mat_ambar",       nome: "Âmbar da Floresta ×1",   tipo: "material",        item: "ambar_floresta",   qtd: 1, preco: 175,  cor: "#d98926", desc: "Essência rara para acessórios lendários." },
  { id: "pacote_xp",       nome: "Tomo de Sabedoria",      tipo: "xp_instantaneo",  valor: 180,               preco: 95,   cor: "#5cb8e6", desc: "Concede +180 XP instantaneamente!" },
  { id: "pacote_ponto",    nome: "Orbe do Ouroboros",      tipo: "ponto_arvore",    valor: 1,                 preco: 280,  cor: "#f2c14e", desc: "Concede +1 Ponto da Árvore imediatamente!" }
];

export const CONQUISTAS = [
  { id: "abate_1",     nome: "Primeiro Sangue",    desc: "Derrote 1 inimigo.",                 ouro: 3,    pts: 0, xp: 40,   check: p => (p.abatesTotais || 0) >= 1 },
  { id: "abate_10",    nome: "Caçadora",           desc: "Derrote 10 inimigos.",               ouro: 8,    pts: 1, xp: 100,  check: p => (p.abatesTotais || 0) >= 10 },
  { id: "abate_35",    nome: "Exterminadora",      desc: "Derrote 35 inimigos.",               ouro: 30,   pts: 2, xp: 260,  check: p => (p.abatesTotais || 0) >= 35 },
  { id: "abate_100",   nome: "Lenda da Floresta",  desc: "Derrote 100 inimigos.",              ouro: 320,  pts: 4, xp: 700,  check: p => (p.abatesTotais || 0) >= 100 },
  { id: "abate_250",   nome: "Terror do Ciclo",    desc: "Derrote 250 inimigos.",              ouro: 1400, pts: 8, xp: 1500, check: p => (p.abatesTotais || 0) >= 250 },
  { id: "nivel_5",     nome: "Aprendiz",           desc: "Alcance o Nível 5.",                 ouro: 10,   pts: 1, xp: 0,    check: p => (p.nivel || 1) >= 5 },
  { id: "nivel_10",    nome: "Aventureira",        desc: "Alcance o Nível 10.",                ouro: 55,   pts: 2, xp: 0,    check: p => (p.nivel || 1) >= 10 },
  { id: "nivel_20",    nome: "Mestra",             desc: "Alcance o Nível 20.",                ouro: 550,  pts: 5, xp: 0,    check: p => (p.nivel || 1) >= 20 },
  { id: "elite_1",     nome: "Caça ao Elite",      desc: "Derrote 1 inimigo Elite.",           ouro: 14,   pts: 1, xp: 120,  check: p => (p.elitesDerrotados || 0) >= 1 },
  { id: "elite_10",    nome: "Predadora de Elites",desc: "Derrote 10 inimigos Elites.",        ouro: 360,  pts: 3, xp: 450,  check: p => (p.elitesDerrotados || 0) >= 10 },
  { id: "boss_1",      nome: "Queda do Guardião",  desc: "Derrote o Guardião Ouroboros!",      ouro: 950,  pts: 6, xp: 1200, check: p => (p.bossesDerrotados || 0) >= 1 },
  { id: "combo_15",    nome: "Ritmo Implacável",   desc: "Atinja Combo 15 (Rank A+).",         ouro: 10,   pts: 1, xp: 100,  check: p => (p.maiorCombo || 0) >= 15 },
  { id: "combo_35",    nome: "Dança da Guerra",    desc: "Atinja Combo 35 (Rank S+).",         ouro: 75,   pts: 2, xp: 300,  check: p => (p.maiorCombo || 0) >= 35 },
  { id: "bau_3",       nome: "Caça-Tesouros",      desc: "Abra 3 baús na estrada.",            ouro: 10,   pts: 1, xp: 90,   check: p => (p.bausAbertos || 0) >= 3 },
  { id: "craft_1",     nome: "Primeira Obra",      desc: "Crie 1 item em qualquer bancada.",   ouro: 5,    pts: 1, xp: 60,   check: p => ((p.craftsTotais?.horrivel || 0) + (p.craftsTotais?.meia_boca || 0) + (p.craftsTotais?.perfeito || 0)) >= 1 },
  { id: "craft_perf1", nome: "Mãos de Ouro",       desc: "Crie 1 item Perfeito no QTE.",       ouro: 15,   pts: 1, xp: 150,  check: p => (p.craftsTotais?.perfeito || 0) >= 1 },
  { id: "craft_perf5", nome: "Grão-Mestra",        desc: "Crie 5 itens Perfeitos no QTE.",     ouro: 140,  pts: 3, xp: 400,  check: p => (p.craftsTotais?.perfeito || 0) >= 5 },
  { id: "refino_3",    nome: "Têmpera Viva",       desc: "Refine um equipamento até +3.",      ouro: 15,   pts: 1, xp: 120,  check: p => (p.maiorRefino || 0) >= 3 },
  { id: "refino_7",    nome: "Aço Lendário",       desc: "Refine um equipamento até +7.",      ouro: 340,  pts: 3, xp: 420,  check: p => (p.maiorRefino || 0) >= 7 },
  { id: "encanto_1",   nome: "Toque Arcano",       desc: "Encante 1 equipamento.",             ouro: 14,   pts: 1, xp: 120,  check: p => (p.encantamentosFeitos || 0) >= 1 },
  { id: "pet_1",       nome: "Amiga Fiel",         desc: "Adote seu primeiro Mascote.",        ouro: 12,   pts: 1, xp: 100,  check: p => (p.petsDesbloqueados?.length || 0) >= 1 },
  { id: "pet_3",       nome: "Tropa Fofa",         desc: "Desbloqueie 3 Mascotes.",            ouro: 260,  pts: 2, xp: 350,  check: p => (p.petsDesbloqueados?.length || 0) >= 3 },
  { id: "ouro_1000",   nome: "Bolsa Cheia",        desc: "Acumule 1.000 de ouro total.",       ouro: 120,  pts: 1, xp: 120,  check: p => (p.ouroGanhoTotal || 0) >= 1000 },
  { id: "loop_1",      nome: "Primeira Volta",     desc: "Complete 1 Loop Temporal.",          ouro: 6,    pts: 1, xp: 80,   check: p => (p.loops || 0) >= 1 },
  { id: "loop_5",      nome: "Senhora do Tempo",   desc: "Complete 5 Loops Temporais.",        ouro: 45,   pts: 2, xp: 240,  check: p => (p.loops || 0) >= 5 },
  { id: "arvore_10",   nome: "Dez Caminhos",       desc: "Libere 10 nós na Árvore.",           ouro: 24,   pts: 2, xp: 250,  check: p => (p.nosDesbloqueados?.length || 0) >= 11 },
  { id: "hab_roubada", nome: "Milagre Cósmico",    desc: "Roube uma habilidade de monstro!",   ouro: 2400, pts: 15,xp: 2500, check: p => (p.habilidadesMonstros?.length || 0) >= 1 },
  { id: "fusao_item_1",nome: "Forja Simbiótica",   desc: "Funda 1 equipamento com sucesso.",   ouro: 180,  pts: 3, xp: 450,  check: p => (p.fusoesItensSucesso || 0) >= 1 },
  { id: "fusao_hab_1", nome: "Síntese Suprema",    desc: "Funda 2 habilidades de monstro!",    ouro: 3500, pts: 20,xp: 3500, check: p => (p.fusoesHabilidadesSucesso || 0) >= 1 },
  { id: "asc_1",       nome: "Renascida",          desc: "Faça 1 Ascensão Ouroboros.",         ouro: 1100, pts: 5, xp: 0,    check: p => (p.ascensoes || 0) >= 1 }
];

// ===== PORTAIS DA ESTRADA SELECIONÁVEIS NO PORTAL DE EXPEDIÇÃO =====
export const PORTAIS_ESTRADA = [
  { id: "bau",                nome: "Baú de Tesouro",      cor: "#f2c14e", exclusivoQD: false, reqReliquias: false, desc: "Ouro, materiais raros e chance de pedra de refino." },
  { id: "altar_cura",         nome: "Altar de Cura",       cor: "#6ec94b", exclusivoQD: false, reqReliquias: false, desc: "Restaura 55% do HP e reduz recarga das habilidades." },
  { id: "totem_furia",        nome: "Totem de Fúria",      cor: "#ff6b5a", exclusivoQD: false, reqReliquias: false, desc: "+45% ATQ e +12% Crítico por 18 segundos." },
  { id: "meteoro",            nome: "Minério Meteórico",   cor: "#7cc8ff", exclusivoQD: false, reqReliquias: false, desc: "Concede ferro, cobre, carvão e ouro." },
  { id: "santuario_reliquia", nome: "Santuário Relíquia",  cor: "#c988e6", exclusivoQD: false, reqReliquias: true,  desc: "Concede automaticamente 1 Relíquia sem pausar o combate." },
  { id: "fenda_proibida",     nome: "Fenda Proibida",      cor: "#ff2438", exclusivoQD: true,  reqReliquias: false, desc: "Exclusivo Quebra Dimensional: Fragmentos Proibidos + Relíquia Proibida!" }
];

// ===== MISSÕES DE GUILDA POR FASE (ALVO ESPECÍFICO) =====
export const MISSOES_GUILDA_FASES = [
  { fase: 1,  alvoId: "slime_green",      alvoNome: "Slime Verde",          bioma: "floresta",   meta: 10, ouro: 8,    xp: 65,   pts: 2 },
  { fase: 2,  alvoId: "horned_rabbit",    alvoNome: "Coelho Chifrudo",      bioma: "floresta",   meta: 10, ouro: 12,   xp: 90,   pts: 2 },
  { fase: 3,  alvoId: "mushroom_walker",  alvoNome: "Cogumelo Andarilho",   bioma: "floresta",   meta: 10, ouro: 18,   xp: 125,  pts: 2 },
  { fase: 4,  alvoId: "forest_beetle",    alvoNome: "Besouro da Floresta",  bioma: "floresta",   meta: 8,  ouro: 26,   xp: 165,  pts: 3 },
  { fase: 5,  alvoId: "goblin_scout",     alvoNome: "Goblin Batedor",       bioma: "floresta",   meta: 10, ouro: 38,   xp: 210,  pts: 3 },
  { fase: 6,  alvoId: "forest_wolf",      alvoNome: "Lobo da Floresta",     bioma: "floresta",   meta: 8,  ouro: 58,   xp: 280,  pts: 4 },
  { fase: 7,  alvoId: "treant_sapling",   alvoNome: "Broto de Treant",      bioma: "floresta",   meta: 6,  ouro: 90,   xp: 360,  pts: 4 },
  { fase: 8,  alvoId: "goblin_shaman",    alvoNome: "Xamã Goblin",          bioma: "floresta",   meta: 7,  ouro: 135,  xp: 450,  pts: 5 },
  { fase: 9,  alvoId: "cave_bat",         alvoNome: "Morcego da Caverna",   bioma: "caverna",    meta: 10, ouro: 240,  xp: 580,  pts: 6 },
  { fase: 10, alvoId: "stone_golem",      alvoNome: "Golem de Pedra",       bioma: "caverna",    meta: 7,  ouro: 420,  xp: 760,  pts: 7 },
  { fase: 11, alvoId: "shadow_knight",    alvoNome: "Cavaleiro das Sombras",bioma: "ruinas",     meta: 8,  ouro: 820,  xp: 1050, pts: 9 },
  { fase: 12, alvoId: "ouroboros_warden", alvoNome: "Guardião Ouroboros",   bioma: "arena_boss", meta: 1,  ouro: 1800, xp: 1800, pts: 15 }
];

export function gerarMissaoGuildaFase(fase = 1) {
  const n = Math.max(1, Math.floor(Number(fase) || 1));
  if (n <= MISSOES_GUILDA_FASES.length) {
    const base = MISSOES_GUILDA_FASES[n - 1];
    return { ...base, progresso: 0 };
  }
  const ciclo = (n - 1) % MISSOES_GUILDA_FASES.length;
  const volta = Math.floor((n - 1) / MISSOES_GUILDA_FASES.length);
  const tpl = MISSOES_GUILDA_FASES[ciclo];
  const metaExtra = tpl.alvoId === "ouroboros_warden" ? 1 : (tpl.meta + volta * 2);
  return {
    fase: n,
    alvoId: tpl.alvoId,
    alvoNome: tpl.alvoNome,
    bioma: tpl.bioma,
    meta: metaExtra,
    ouro: Math.round(tpl.ouro * (1 + volta * 0.95)),
    xp: Math.round(tpl.xp * (1 + volta * 0.65)),
    pts: tpl.pts + volta * 2,
    progresso: 0
  };
}

export function gerarContratos(seedBase = Date.now(), nivel = 1) {
  const esc = Math.max(1, Math.floor(nivel * 0.6));
  const escOuro = Math.round(Math.pow(esc, 1.45) * 4.5);
  const pool = [
    { tipo: "abates",  nome: "Limpeza da Estrada",   desc: "Derrote inimigos em expedições.",     meta: 5 + esc * 2,  ouro: 6 + escOuro,                  xp: 90 + esc * 40,  pts: 1 },
    { tipo: "elites",  nome: "Caça aos Elites",      desc: "Derrote inimigos Elite com aura.",    meta: Math.min(5, 1 + Math.floor(esc / 3)), ouro: 12 + Math.round(escOuro * 1.6), xp: 150 + esc * 55, pts: 1 },
    { tipo: "crafts",  nome: "Oficina Ativa",        desc: "Crie itens nas bancadas da Vila.",    meta: 2,            ouro: 7 + Math.round(escOuro * 0.9), xp: 100 + esc * 30, pts: 1 },
    { tipo: "baus",    nome: "Exploradora",          desc: "Abra baús de tesouro na estrada.",    meta: 2,            ouro: 8 + Math.round(escOuro * 1.1), xp: 110 + esc * 35, pts: 1 },
    { tipo: "skills",  nome: "Domínio Arcano",       desc: "Use habilidades ativas em combate.",  meta: 6,            ouro: 5 + Math.round(escOuro * 0.7), xp: 85 + esc * 28,  pts: 0 },
    { tipo: "combo",   nome: "Ritmo Mortal",         desc: "Acerte ataques mantendo combo.",      meta: 12,           ouro: 7 + Math.round(escOuro * 0.95),xp: 95 + esc * 32,  pts: 1 },
    { tipo: "dist",    nome: "Patrulha Profunda",    desc: "Caminhe metros para longe da Vila.",  meta: 120 + esc * 25, ouro: 6 + Math.round(escOuro * 0.8), xp: 90 + esc * 30,  pts: 0 }
  ];
  const escolhidos = [];
  const usados = new Set();
  for (let i = 0; i < 3; i++) {
    let idx = Math.abs(Math.floor((seedBase + i * 37) % pool.length));
    while (usados.has(idx)) idx = (idx + 1) % pool.length;
    usados.add(idx);
    const tpl = pool[idx];
    escolhidos.push({
      id: `q_${seedBase}_${i}`,
      ...tpl,
      progresso: 0,
      resgatada: false
    });
  }
  return escolhidos;
}

export function obterRankCombo(combo) {
  if (combo >= 50) return { rank: "SSS", cor: "#ff99e6" };
  if (combo >= 35) return { rank: "SS",  cor: "#f2c14e" };
  if (combo >= 24) return { rank: "S",   cor: "#ffe066" };
  if (combo >= 15) return { rank: "A",   cor: "#ff6b5a" };
  if (combo >= 9)  return { rank: "B",   cor: "#5cb8e6" };
  if (combo >= 4)  return { rank: "C",   cor: "#6ec94b" };
  return { rank: "D", cor: "#d8c7a6" };
}

export function maestriaInimigo(abates = 0) {
  if (abates >= 50) return { nome: "Ouroboros", cor: "#d182e0", danoMult: 0.40, habMult: 2.5 };
  if (abates >= 25) return { nome: "Ouro",      cor: "#f2c14e", danoMult: 0.25, habMult: 1.8 };
  if (abates >= 10) return { nome: "Prata",     cor: "#d2dce6", danoMult: 0.14, habMult: 1.35 };
  if (abates >= 3)  return { nome: "Bronze",    cor: "#d49a5a", danoMult: 0.06, habMult: 1.15 };
  return { nome: "Novato", cor: "#8a7a70", danoMult: 0, habMult: 1.0 };
}

export const CONJUNTOS_EQUIPAMENTO = [
  {
    id: "cobre",
    nome: "Forja de Cobre",
    cor: "#d9824c",
    pecas: ["espada_cobre", "machado_cobre", "peitoral_cobre", "escudo_cobre"],
    bonus: [
      { req: 2, desc: "+12% ATQ · +10% DEF", e: { atkPct: 0.12, defPct: 0.10 } },
      { req: 3, desc: "+22% ATQ · +20% DEF · +5% CRIT", e: { atkPct: 0.22, defPct: 0.20, critAdd: 0.05 } }
    ]
  },
  {
    id: "besouro",
    nome: "Quitina Férrea",
    cor: "#4dc9a8",
    pecas: ["machado_besouro", "couraca_besouro"],
    bonus: [
      { req: 2, desc: "+18% DEF · +15% HP", e: { defPct: 0.18, hpPct: 0.15 } }
    ]
  },
  {
    id: "ferro",
    nome: "Vanguarda de Ferro",
    cor: "#9ab4cc",
    pecas: ["espada_ferro", "armadura_ferro", "arco_ferro_vivo"],
    bonus: [
      { req: 2, desc: "+18% ATQ · +15% DEF · +14 VEL", e: { atkPct: 0.18, defPct: 0.15, velAdd: 14 } }
    ]
  },
  {
    id: "lobo",
    nome: "Caçada Lupina",
    cor: "#6ec94b",
    pecas: ["adaga_presa", "manto_lobo", "arco_chifre", "tunica_leve", "broquel_madeira"],
    bonus: [
      { req: 2, desc: "+8% CRIT · +20 VEL · +12% Ouro", e: { critAdd: 0.08, velAdd: 20, ouroPct: 0.12 } },
      { req: 3, desc: "+14% CRIT · +35 VEL · +20% ATQ", e: { atkPct: 0.20, critAdd: 0.14, velAdd: 35, ouroPct: 0.20 } }
    ]
  },
  {
    id: "sombrio",
    nome: "Pacto Sombrio",
    cor: "#b84eff",
    pecas: ["espada_sombria", "armadura_sombria", "amuleto_cristal"],
    bonus: [
      { req: 2, desc: "+25% ATQ · +20% DEF · +4% Roubo Vida", e: { atkPct: 0.25, defPct: 0.20, lifesteal: 0.04 } },
      { req: 3, desc: "+42% ATQ · +35% DEF · +8% CRIT · +6% Vida", e: { atkPct: 0.42, defPct: 0.35, critAdd: 0.08, lifesteal: 0.06 } }
    ]
  },
  {
    id: "floresta",
    nome: "Guardião da Floresta",
    cor: "#f2c14e",
    pecas: ["lamina_floresta", "cajado_floresta", "escudo_treant", "anel_floresta", "cajado_esporo", "amuleto_madeira", "porrete_madeira", "arco_cipo", "adaga_pedra"],
    bonus: [
      { req: 2, desc: "+25% HP · +20% ATQ · +15% XP", e: { hpPct: 0.25, atkPct: 0.20, xpPct: 0.15 } },
      { req: 3, desc: "+40% HP · +35% ATQ · +25% DEF · +10% CRIT", e: { hpPct: 0.40, atkPct: 0.35, defPct: 0.25, critAdd: 0.10, xpPct: 0.25 } },
      { req: 4, desc: "+65% HP · +55% ATQ · +40% DEF · +15% CRIT · ×1,25 Hab.", e: { hpPct: 0.65, atkPct: 0.55, defPct: 0.40, critAdd: 0.15, xpPct: 0.35, habMult: 1.25 } }
    ]
  }
];

export const CONJUNTO_POR_RECEITA = (() => {
  const m = {};
  for (const c of CONJUNTOS_EQUIPAMENTO) {
    for (const rid of c.pecas) m[rid] = c;
  }
  return m;
})();

