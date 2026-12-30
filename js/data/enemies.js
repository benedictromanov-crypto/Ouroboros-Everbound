// ===== CATÁLOGO DE INIMIGOS (12 INIMIGOS) =====
// Todos os 8 inimigos da Floresta (Área 1) estão ativos com seus sprites reais.
// Inimigos de Caverna/Ruínas e o Boss ficam prontos com ativo: false até futuras áreas.

export const INIMIGOS_DATA = {
  slime_green: {
    id: "slime_green", nome: "Slime Verde", regiao: "floresta", tier: 1, ativo: true,
    hp: 100, atk: 12, def: 4, vel: 128,
    ia: "salto",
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
    hp: 160, atk: 18, def: 6, vel: 195, ia: "investida_rapida",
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
    hp: 260, atk: 24, def: 12, vel: 92, ia: "nuvem_esporo",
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
    hp: 340, atk: 29, def: 22, vel: 108, ia: "tanque",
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
    hp: 420, atk: 38, def: 16, vel: 168, ia: "escaramuca",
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
    hp: 650, atk: 54, def: 22, vel: 230, ia: "cacador",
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
    hp: 980, atk: 68, def: 42, vel: 78, ia: "guardiao",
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
    hp: 760, atk: 82, def: 24, vel: 118, ia: "distancia_magia",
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
    id: "cave_bat", nome: "Morcego da Caverna", regiao: "caverna", tier: 4, ativo: false,
    hp: 1200, atk: 110, def: 36, vel: 245, ia: "voador",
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
    id: "stone_golem", nome: "Golem de Pedra", regiao: "caverna", tier: 4, ativo: false,
    hp: 2600, atk: 155, def: 96, vel: 68, ia: "colosso",
    sprites: {
      idle:   "assets/enemies/cave/stone_golem/idle.png",
      walk:   "assets/enemies/cave/stone_golem/walk.png",
      attack: "assets/enemies/cave/stone_golem/attack.png"
    },
    drops: [
      { item: "minerio_ferro", chance: 0.80 },
      { item: "minerio_estanho", chance: 0.45 },
      { item: "cristal_arcano", chance: 0.25 }
    ]
  },
  shadow_knight: {
    id: "shadow_knight", nome: "Cavaleiro das Sombras", regiao: "ruinas", tier: 5, ativo: false,
    hp: 4500, atk: 240, def: 135, vel: 162, ia: "duelista",
    sprites: {
      idle:   "assets/enemies/ruins/shadow_knight/idle.png",
      walk:   "assets/enemies/ruins/shadow_knight/walk.png",
      attack: "assets/enemies/ruins/shadow_knight/attack.png"
    },
    drops: [
      { item: "minerio_ferro", chance: 0.65 },
      { item: "ambar_floresta", chance: 0.32 }
    ]
  },
  ouroboros_warden: {
    id: "ouroboros_warden", nome: "Guardião Ouroboros", regiao: "ruinas", tier: 6, boss: true, ativo: false,
    hp: 15000, atk: 520, def: 260, vel: 145, ia: "chefe_loop",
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
