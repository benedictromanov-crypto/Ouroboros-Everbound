// ===== CATÁLOGO DE INIMIGOS (12 INIMIGOS) & DIFICULDADES =====
// Todos os 8 inimigos da Floresta (Área 1) estão ativos com seus sprites reais.
// Inimigos de Caverna/Ruínas e o Boss ficam prontos com ativo: false até futuras áreas.

export const DIFICULDADES = [
  { id: 0, nome: "Normal",    reqAbates: 0,  multStats: 1.25, multPontos: 1.0, multXp: 1.0, multRouboHab: 1.0,  cor: "#6ec94b" },
  { id: 1, nome: "Difícil",   reqAbates: 10, multStats: 2.5,  multPontos: 2.0, multXp: 1.8, multRouboHab: 2.4,  cor: "#e8a838" },
  { id: 2, nome: "Pesadelo",  reqAbates: 30, multStats: 5.0,  multPontos: 3.8, multXp: 3.4, multRouboHab: 5.5,  cor: "#f06846" },
  { id: 3, nome: "Ouroboros", reqAbates: 75, multStats: 9.8,  multPontos: 7.5, multXp: 6.5, multRouboHab: 14.0, cor: "#d182e0" }
];

export const INIMIGOS_DATA = {
  slime_green: {
    id: "slime_green", nome: "Slime Verde", regiao: "floresta", tier: 1, ativo: true,
    hp: 145, atk: 18, def: 7, vel: 146,
    ia: "salto",
    habilidade: {
      id: "salto_acido", nome: "Salto Ácido", cd: 4.5, cor: "#7be856",
      desc: "Salta e esmaga o chão causando 2,2× ATQ em área."
    },
    sprites: {
      idle:   "assets/enemies/forest/slime_green/green_forest_slime_idle.png",
      squish: "assets/enemies/forest/slime_green/green_forest_slime_squish.png",
      attack: "assets/enemies/forest/slime_green/green_forest_slime_attack.png"
    },
    drops: [
      { item: "gosma_verde", chance: 0.75 },
      { item: "nucleo_gelatinoso", chance: 0.14 }
    ]
  },
  horned_rabbit: {
    id: "horned_rabbit", nome: "Coelho Chifrudo", regiao: "floresta", tier: 1, ativo: true,
    hp: 230, atk: 27, def: 10, vel: 222, ia: "investida_rapida",
    habilidade: {
      id: "investida_perfurante", nome: "Investida Perfurante", cd: 4.0, cor: "#ffd166",
      desc: "Avanço veloz causando 2,4× ATQ com +30% de crítico."
    },
    sprites: {
      idle:   "assets/enemies/forest/horned_rabbit/idle.png",
      walk:   "assets/enemies/forest/horned_rabbit/walk.png",
      attack: "assets/enemies/forest/horned_rabbit/attack.png"
    },
    drops: [
      { item: "chifre_pequeno", chance: 0.65 },
      { item: "fibra_cipo", chance: 0.25 }
    ]
  },
  mushroom_walker: {
    id: "mushroom_walker", nome: "Cogumelo Andarilho", regiao: "floresta", tier: 2, ativo: true,
    hp: 390, atk: 38, def: 19, vel: 108, ia: "nuvem_esporo",
    habilidade: {
      id: "nuvem_esporos", nome: "Nuvem de Esporos", cd: 6.0, cor: "#e85d75",
      desc: "Espalha esporos (2,6× ATQ em área) e cura 8% HP máx."
    },
    sprites: {
      idle:   "assets/enemies/forest/mushroom_walker/idle.png",
      walk:   "assets/enemies/forest/mushroom_walker/walk.png",
      attack: "assets/enemies/forest/mushroom_walker/attack.png"
    },
    drops: [
      { item: "esporo_cogumelo", chance: 0.55 },
      { item: "cogumelo_vermelho", chance: 0.50 },
      { item: "erva_floresta", chance: 0.45 },
      { item: "flor_lunar", chance: 0.12 }
    ]
  },
  forest_beetle: {
    id: "forest_beetle", nome: "Besouro da Floresta", regiao: "floresta", tier: 2, ativo: true,
    hp: 520, atk: 46, def: 34, vel: 124, ia: "tanque",
    habilidade: {
      id: "carapaca_espinhos", nome: "Carapaça Férrea", cd: 7.0, cor: "#4dc9a8",
      desc: "Impacto de 2,0× ATQ e reduz dano sofrido pela metade por 4s."
    },
    sprites: {
      idle:   "assets/enemies/forest/forest_beetle/idle.png",
      walk:   "assets/enemies/forest/forest_beetle/walk.png",
      attack: "assets/enemies/forest/forest_beetle/attack.png"
    },
    drops: [
      { item: "carapaca_besouro", chance: 0.60 },
      { item: "minerio_cobre", chance: 0.30 }
    ]
  },
  goblin_scout: {
    id: "goblin_scout", nome: "Goblin Batedor", regiao: "floresta", tier: 2, ativo: true,
    hp: 620, atk: 58, def: 26, vel: 192, ia: "escaramuca",
    habilidade: {
      id: "chuva_adagas", nome: "Chuva de Adagas", cd: 4.5, cor: "#cfd8e3",
      desc: "Dispara 3 adagas em sequência de 1,2× ATQ cada."
    },
    sprites: {
      idle:   "assets/enemies/forest/goblin_scout/idle.png",
      walk:   "assets/enemies/forest/goblin_scout/walk.png",
      attack: "assets/enemies/forest/goblin_scout/attack.png"
    },
    drops: [
      { item: "tecido_goblin", chance: 0.70 },
      { item: "minerio_cobre", chance: 0.35 },
      { item: "minerio_estanho", chance: 0.25 },
      { item: "minerio_ferro", chance: 0.15 }
    ]
  },
  forest_wolf: {
    id: "forest_wolf", nome: "Lobo da Floresta", regiao: "floresta", tier: 3, ativo: true,
    hp: 980, atk: 86, def: 36, vel: 260, ia: "cacador",
    habilidade: {
      id: "mordida_sombria", nome: "Mordida Sombria", cd: 5.5, cor: "#b983ff",
      desc: "Bote feroz de 2,9× ATQ que drena 10% do HP máx ao acertar."
    },
    sprites: {
      idle:   "assets/enemies/forest/forest_wolf/idle.png",
      walk:   "assets/enemies/forest/forest_wolf/walk.png",
      attack: "assets/enemies/forest/forest_wolf/attack.png"
    },
    drops: [
      { item: "couro_lobo", chance: 0.65 },
      { item: "presa_sombria", chance: 0.25 }
    ]
  },
  treant_sapling: {
    id: "treant_sapling", nome: "Broto de Treant", regiao: "floresta", tier: 3, ativo: true,
    hp: 1500, atk: 108, def: 66, vel: 92, ia: "guardiao",
    habilidade: {
      id: "raizes_ancestrais", nome: "Raízes Ancestrais", cd: 7.5, cor: "#82e06e",
      desc: "Onda telúrica (3,4× ATQ em grande área) + cura 14% HP máx."
    },
    sprites: {
      idle:   "assets/enemies/forest/treant_sapling/idle.png",
      walk:   "assets/enemies/forest/treant_sapling/walk.png",
      attack: "assets/enemies/forest/treant_sapling/attack.png"
    },
    drops: [
      { item: "madeira_ferro", chance: 0.65 },
      { item: "resina_pinho", chance: 0.45 },
      { item: "ambar_floresta", chance: 0.28 },
      { item: "casca_ancestral", chance: 0.20 },
      { item: "nucleo_treant", chance: 0.14 },
      { item: "nectar_dourado", chance: 0.12 }
    ]
  },
  goblin_shaman: {
    id: "goblin_shaman", nome: "Xamã Goblin", regiao: "floresta", tier: 3, ativo: true,
    hp: 1180, atk: 128, def: 40, vel: 136, ia: "distancia_magia",
    habilidade: {
      id: "descarga_xamanica", nome: "Descarga Xamânica", cd: 6.5, cor: "#4ef59e",
      desc: "Lança esfera esmeralda explosiva de 3,3× ATQ."
    },
    sprites: {
      idle:   "assets/enemies/forest/goblin_shaman/idle.png",
      walk:   "assets/enemies/forest/goblin_shaman/walk.png",
      attack: "assets/enemies/forest/goblin_shaman/attack.png"
    },
    drops: [
      { item: "poeira_estelar", chance: 0.55 },
      { item: "flor_lunar", chance: 0.35 },
      { item: "cristal_arcano", chance: 0.22 },
      { item: "seiva_ancia", chance: 0.06 }
    ]
  },
  cave_bat: {
    id: "cave_bat", nome: "Morcego da Caverna", regiao: "caverna", tier: 4, ativo: true,
    hp: 1950, atk: 175, def: 58, vel: 272, ia: "voador",
    habilidade: { id: "grito_sonico", nome: "Grito Sônico", cd: 5.0, cor: "#a28cff", desc: "Onda sônica perfurante (3,5× ATQ)." },
    sprites: {
      idle:   "assets/enemies/cave/cave_bat/idle.png",
      walk:   "assets/enemies/cave/cave_bat/fly.png",
      attack: "assets/enemies/cave/cave_bat/attack.png"
    },
    drops: [
      { item: "presa_sombria", chance: 0.55 },
      { item: "carvao_brasa", chance: 0.38 },
      { item: "pluma_coruja", chance: 0.20 }
    ]
  },
  stone_golem: {
    id: "stone_golem", nome: "Golem de Pedra", regiao: "caverna", tier: 4, ativo: true,
    hp: 4200, atk: 245, def: 150, vel: 82, ia: "colosso",
    habilidade: { id: "terremoto", nome: "Terremoto Colossal", cd: 8.0, cor: "#c99b66", desc: "Abalo sísmico (4,2× ATQ em área)." },
    sprites: {
      idle:   "assets/enemies/cave/stone_golem/idle.png",
      walk:   "assets/enemies/cave/stone_golem/special.png",
      attack: "assets/enemies/cave/stone_golem/attack.png"
    },
    drops: [
      { item: "minerio_ferro", chance: 0.80 },
      { item: "minerio_estanho", chance: 0.45 },
      { item: "cristal_arcano", chance: 0.25 }
    ]
  },
  shadow_knight: {
    id: "shadow_knight", nome: "Cavaleiro das Sombras", regiao: "ruinas", tier: 5, ativo: true,
    hp: 7500, atk: 390, def: 215, vel: 186, ia: "duelista",
    habilidade: { id: "corte_abisso", nome: "Corte do Abismo", cd: 6.0, cor: "#b84eff", desc: "Lâmina sombria de 4,8× ATQ." },
    sprites: {
      idle:   "assets/enemies/ruins/shadow_knight/idle.png",
      walk:   "assets/enemies/ruins/shadow_knight/special.png",
      attack: "assets/enemies/ruins/shadow_knight/attack.png"
    },
    drops: [
      { item: "minerio_ferro", chance: 0.65 },
      { item: "ambar_floresta", chance: 0.32 }
    ]
  },
  ouroboros_warden: {
    id: "ouroboros_warden", nome: "Guardião Ouroboros", regiao: "ruinas", tier: 6, boss: true, ativo: true,
    hp: 25000, atk: 840, def: 420, vel: 168, ia: "chefe_loop",
    habilidade: { id: "colapso_ouroboros", nome: "Colapso Ouroboros", cd: 9.0, cor: "#f2c14e", desc: "Explosão temporal (6,5× ATQ em grande área)." },
    sprites: {
      idle:   "assets/characters/bosses/ouroboros_warden/idle.png",
      attack: "assets/characters/bosses/ouroboros_warden/attack.png",
      special:"assets/characters/bosses/ouroboros_warden/special.png"
    },
    drops: [
      { item: "seiva_ancia", chance: 1.0 },
      { item: "coracao_floresta", chance: 0.55 },
      { item: "ambar_floresta", chance: 1.0 }
    ]
  }
};

export const LISTA_INIMIGOS = Object.values(INIMIGOS_DATA);

export const HABILIDADES_MONSTROS = Object.values(INIMIGOS_DATA).reduce((acc, e) => {
  if (e.habilidade) acc[e.habilidade.id] = { ...e.habilidade, origemId: e.id, origemNome: e.nome };
  return acc;
}, {});
