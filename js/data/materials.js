// ===== CATÁLOGO DE MATERIAIS — ÁREA 1: FLORESTA (32 MATERIAIS) =====
// Nenhum material envolve Ouroboros ou áreas futuras — tudo é da 1ª área (Floresta/Vila).
// Todos os 32/32 sprites estão ativos com PNGs no caminho indicado!
// (Observação: desenharIconeMaterial ainda desenha ícones procedurais até conectar o carregador de imagens de materiais.)

export const RARIDADES = {
  comum:    { id: "comum",    nome: "Comum",    cor: "#b8b0a0", qteVel: 1.00, qteZona: 1.00, rodadas: 2 },
  incomum:  { id: "incomum",  nome: "Incomum",  cor: "#6ec94b", qteVel: 1.18, qteZona: 0.88, rodadas: 3 },
  raro:     { id: "raro",     nome: "Raro",     cor: "#5cb8e6", qteVel: 1.35, qteZona: 0.76, rodadas: 3 },
  epico:    { id: "epico",    nome: "Épico",    cor: "#c988e6", qteVel: 1.55, qteZona: 0.65, rodadas: 4 },
  lendario: { id: "lendario", nome: "Lendário", cor: "#f2c14e", qteVel: 1.75, qteZona: 0.56, rodadas: 5 }
};

export const MATERIAIS = {
  // --- DROPS DE INIMIGOS (7) ---
  gosma_verde: {
    id: "gosma_verde", nome: "Gosma Verde", categoria: "drops", raridade: "comum",
    cor: "#6ec94b", brilho: "#c4f7a3", origem: "Slime Verde / Estrada da Floresta",
    qteMod: { vel: 0.95, zona: 1.05 }, ativo: true,
    sprite: "assets/items/materials/drops/gosma_verde.png"
  },
  nucleo_gelatinoso: {
    id: "nucleo_gelatinoso", nome: "Núcleo Gelatinoso", categoria: "drops", raridade: "incomum",
    cor: "#3fb87a", brilho: "#9ff5c8", origem: "Slime Verde (drop raro)",
    qteMod: { vel: 1.15, zona: 0.9 }, ativo: true,
    sprite: "assets/items/materials/drops/nucleo_gelatinoso.png"
  },
  chifre_pequeno: {
    id: "chifre_pequeno", nome: "Chifre de Coelho", categoria: "drops", raridade: "comum",
    cor: "#d8c7a6", brilho: "#fff3d8", origem: "Coelho Chifrudo",
    qteMod: { vel: 1.05, zona: 0.98 }, ativo: true,
    sprite: "assets/items/materials/drops/chifre_pequeno.png"
  },
  carapaca_besouro: {
    id: "carapaca_besouro", nome: "Carapaça de Besouro", categoria: "drops", raridade: "incomum",
    cor: "#385745", brilho: "#7eb092", origem: "Besouro da Floresta",
    qteMod: { vel: 1.22, zona: 0.85 }, ativo: true,
    sprite: "assets/items/materials/drops/carapaca_besouro.png"
  },
  couro_lobo: {
    id: "couro_lobo", nome: "Couro de Lobo", categoria: "drops", raridade: "incomum",
    cor: "#7a5b46", brilho: "#c7a387", origem: "Lobo da Floresta",
    qteMod: { vel: 1.10, zona: 0.92 }, ativo: true,
    sprite: "assets/items/materials/drops/couro_lobo.png"
  },
  presa_sombria: {
    id: "presa_sombria", nome: "Presa Sombria", categoria: "drops", raridade: "raro",
    cor: "#4d385e", brilho: "#b896d6", origem: "Lobo da Floresta (drop raro)",
    qteMod: { vel: 1.32, zona: 0.78 }, ativo: true,
    sprite: "assets/items/materials/drops/presa_sombria.png"
  },
  tecido_goblin: {
    id: "tecido_goblin", nome: "Trapo de Goblin", categoria: "drops", raridade: "comum",
    cor: "#8b6d52", brilho: "#cfb092", origem: "Goblin Batedor",
    qteMod: { vel: 1.0, zona: 1.0 }, ativo: true,
    sprite: "assets/items/materials/drops/tecido_goblin.png"
  },
  pluma_coruja: {
    id: "pluma_coruja", nome: "Pena de Coruja", categoria: "drops", raridade: "incomum",
    cor: "#8f7e6a", brilho: "#e8dccb", origem: "Arbustos / Clareira da Floresta",
    qteMod: { vel: 1.12, zona: 0.90 }, ativo: true,
    sprite: "assets/items/materials/drops/pluma_coruja.png"
  },

  // --- ERVAS & FUNGOS (6) ---
  erva_floresta: {
    id: "erva_floresta", nome: "Erva da Floresta", categoria: "herbs", raridade: "comum",
    cor: "#3da368", brilho: "#a6f0c6", origem: "Coleta na Floresta",
    qteMod: { vel: 0.95, zona: 1.05 }, ativo: true,
    sprite: "assets/items/materials/herbs/erva_floresta.png"
  },
  cogumelo_vermelho: {
    id: "cogumelo_vermelho", nome: "Cogumelo Vermelho", categoria: "herbs", raridade: "comum",
    cor: "#c94338", brilho: "#ffd2cc", origem: "Troncos Úmidos / Cogumelo Andarilho",
    qteMod: { vel: 1.02, zona: 0.98 }, ativo: true,
    sprite: "assets/items/materials/herbs/cogumelo_vermelho.png"
  },
  esporo_cogumelo: {
    id: "esporo_cogumelo", nome: "Esporo Luminoso", categoria: "herbs", raridade: "incomum",
    cor: "#9d66d4", brilho: "#e0c2ff", origem: "Cogumelo Andarilho",
    qteMod: { vel: 1.25, zona: 0.84 }, ativo: true,
    sprite: "assets/items/materials/herbs/esporo_cogumelo.png"
  },
  flor_lunar: {
    id: "flor_lunar", nome: "Flor Lunar", categoria: "herbs", raridade: "raro",
    cor: "#6ab6e8", brilho: "#c9e9ff", origem: "Clareiras Noturnas / Xamã Goblin",
    qteMod: { vel: 1.38, zona: 0.74 }, ativo: true,
    sprite: "assets/items/materials/herbs/flor_lunar.png"
  },
  raiz_amarga: {
    id: "raiz_amarga", nome: "Raiz Amarga", categoria: "herbs", raridade: "comum",
    cor: "#6e4e35", brilho: "#b8906e", origem: "Coleta na Floresta",
    qteMod: { vel: 1.08, zona: 0.94 }, ativo: true,
    sprite: "assets/items/materials/herbs/raiz_amarga.png"
  },
  nectar_dourado: {
    id: "nectar_dourado", nome: "Néctar Dourado", categoria: "herbs", raridade: "epico",
    cor: "#e8b339", brilho: "#fff0b3", origem: "Brotos Antigos / Clareira Dourada",
    qteMod: { vel: 1.52, zona: 0.66 }, ativo: true,
    sprite: "assets/items/materials/herbs/nectar_dourado.png"
  },

  // --- MADEIRAS & FIBRAS (6) ---
  graveto_antigo: {
    id: "graveto_antigo", nome: "Graveto Antigo", categoria: "woods", raridade: "comum",
    cor: "#9c6639", brilho: "#e3b98b", origem: "Coleta na Floresta",
    qteMod: { vel: 0.95, zona: 1.05 }, ativo: true,
    sprite: "assets/items/materials/woods/graveto_antigo.png"
  },
  madeira_carvalho: {
    id: "madeira_carvalho", nome: "Madeira de Carvalho", categoria: "woods", raridade: "comum",
    cor: "#824e2b", brilho: "#c99065", origem: "Coleta / Floresta Profunda",
    qteMod: { vel: 1.05, zona: 0.96 }, ativo: true,
    sprite: "assets/items/materials/woods/madeira_carvalho.png"
  },
  fibra_cipo: {
    id: "fibra_cipo", nome: "Fibra de Cipó", categoria: "woods", raridade: "comum",
    cor: "#5c8c42", brilho: "#b0e092", origem: "Coleta na Floresta",
    qteMod: { vel: 1.0, zona: 1.02 }, ativo: true,
    sprite: "assets/items/materials/woods/fibra_cipo.png"
  },
  resina_pinho: {
    id: "resina_pinho", nome: "Resina de Pinho", categoria: "woods", raridade: "comum",
    cor: "#d49a3a", brilho: "#ffe5a8", origem: "Pinheiros / Coleta na Estrada",
    qteMod: { vel: 1.04, zona: 0.97 }, ativo: true,
    sprite: "assets/items/materials/woods/resina_pinho.png"
  },
  madeira_ferro: {
    id: "madeira_ferro", nome: "Madeira-Ferro", categoria: "woods", raridade: "raro",
    cor: "#4c4a47", brilho: "#a39f98", origem: "Broto de Treant",
    qteMod: { vel: 1.4, zona: 0.72 }, ativo: true,
    sprite: "assets/items/materials/woods/madeira_ferro.png"
  },
  casca_ancestral: {
    id: "casca_ancestral", nome: "Casca Ancestral", categoria: "woods", raridade: "epico",
    cor: "#4e6346", brilho: "#a8c99b", origem: "Broto de Treant / Árvore Velha",
    qteMod: { vel: 1.5, zona: 0.68 }, ativo: true,
    sprite: "assets/items/materials/woods/casca_ancestral.png"
  },

  // --- MINÉRIOS & PEDRAS (7) ---
  pedra_bruta: {
    id: "pedra_bruta", nome: "Pedra Bruta", categoria: "ores", raridade: "comum",
    cor: "#7d7b78", brilho: "#cfccc8", origem: "Coleta na Estrada",
    qteMod: { vel: 1.0, zona: 1.0 }, ativo: true,
    sprite: "assets/items/materials/ores/pedra_bruta.png"
  },
  argila_rio: {
    id: "argila_rio", nome: "Argila de Rio", categoria: "ores", raridade: "comum",
    cor: "#a86b4c", brilho: "#e6b89e", origem: "Margens do Riacho da Floresta",
    qteMod: { vel: 0.98, zona: 1.02 }, ativo: true,
    sprite: "assets/items/materials/ores/argila_rio.png"
  },
  minerio_cobre: {
    id: "minerio_cobre", nome: "Minério de Cobre", categoria: "ores", raridade: "comum",
    cor: "#c47141", brilho: "#f2b28a", origem: "Floresta / Goblin Batedor",
    qteMod: { vel: 1.12, zona: 0.92 }, ativo: true,
    sprite: "assets/items/materials/ores/minerio_cobre.png"
  },
  minerio_estanho: {
    id: "minerio_estanho", nome: "Minério de Estanho", categoria: "ores", raridade: "incomum",
    cor: "#9aa6ad", brilho: "#e0ecf2", origem: "Veios da Clareira / Goblin Batedor",
    qteMod: { vel: 1.16, zona: 0.88 }, ativo: true,
    sprite: "assets/items/materials/ores/minerio_estanho.png"
  },
  minerio_ferro: {
    id: "minerio_ferro", nome: "Minério de Ferro", categoria: "ores", raridade: "incomum",
    cor: "#6e7c8a", brilho: "#b8c8d9", origem: "Veios Rochosos da Floresta / Goblin Batedor",
    qteMod: { vel: 1.24, zona: 0.84 }, ativo: true,
    sprite: "assets/items/materials/ores/minerio_ferro.png"
  },
  carvao_brasa: {
    id: "carvao_brasa", nome: "Carvão de Brasa", categoria: "ores", raridade: "incomum",
    cor: "#3b2c2a", brilho: "#f08546", origem: "Troncos Queimados / Acampamento Goblin",
    qteMod: { vel: 1.18, zona: 0.88 }, ativo: true,
    sprite: "assets/items/materials/ores/carvao_brasa.png"
  },
  cristal_arcano: {
    id: "cristal_arcano", nome: "Cristal Arcano", categoria: "ores", raridade: "raro",
    cor: "#4fa7e8", brilho: "#b8e3ff", origem: "Clareira Antiga / Xamã Goblin",
    qteMod: { vel: 1.38, zona: 0.74 }, ativo: true,
    sprite: "assets/items/materials/ores/cristal_arcano.png"
  },

  // --- ESSÊNCIAS NATURAIS DA FLORESTA (5) ---
  poeira_estelar: {
    id: "poeira_estelar", nome: "Poeira Estelar", categoria: "arcane", raridade: "incomum",
    cor: "#d4b55a", brilho: "#fff4b8", origem: "Clareiras da Floresta / Xamã Goblin",
    qteMod: { vel: 1.2, zona: 0.86 }, ativo: true,
    sprite: "assets/items/materials/arcane/poeira_estelar.png"
  },
  ambar_floresta: {
    id: "ambar_floresta", nome: "Âmbar da Floresta", categoria: "arcane", raridade: "raro",
    cor: "#d98926", brilho: "#ffe0a3", origem: "Seiva Antiga / Broto de Treant",
    qteMod: { vel: 1.36, zona: 0.74 }, ativo: true,
    sprite: "assets/items/materials/arcane/ambar_floresta.png"
  },
  nucleo_treant: {
    id: "nucleo_treant", nome: "Núcleo de Treant", categoria: "arcane", raridade: "epico",
    cor: "#4f8c4a", brilho: "#bdf2b8", origem: "Broto de Treant (drop raro)",
    qteMod: { vel: 1.54, zona: 0.65 }, ativo: true,
    sprite: "assets/items/materials/arcane/nucleo_treant.png"
  },
  seiva_ancia: {
    id: "seiva_ancia", nome: "Seiva Anciã", categoria: "arcane", raridade: "lendario",
    cor: "#2eb872", brilho: "#baffdc", origem: "Árvore Anciã / Xamã Goblin (raro)",
    qteMod: { vel: 1.68, zona: 0.58 }, ativo: true,
    sprite: "assets/items/materials/arcane/seiva_ancia.png"
  },
  coracao_floresta: {
    id: "coracao_floresta", nome: "Coração da Floresta", categoria: "arcane", raridade: "lendario",
    cor: "#62cf58", brilho: "#e0ffbd", origem: "Clareira Sagrada da Floresta",
    qteMod: { vel: 1.74, zona: 0.55 }, ativo: true,
    sprite: "assets/items/materials/arcane/coracao_floresta.png"
  }
};

export const LISTA_MATERIAIS = Object.values(MATERIAIS);
export const IDS_MATERIAIS = Object.keys(MATERIAIS);

// Progressão equilibrada de materiais por fase da Guilda (sem poluir o inventário cedo).
// Cada fase introduz apenas os itens úteis naquela etapa e remove gradualmente os obsoletos.
export const LOOT_POR_FASE = [
  // Fase 1 — Slime Verde: kits iniciais (poção menor, túnica leve, arco de cipó, adaga lascada)
  { maxFase: 1, itens: [
    { id: "gosma_verde",    peso: 32 },
    { id: "erva_floresta",  peso: 28 },
    { id: "graveto_antigo", peso: 22 },
    { id: "fibra_cipo",     peso: 18 },
    { id: "pedra_bruta",    peso: 14 }
  ]},
  // Fase 2 — Coelho Chifrudo: libera cobre, carvalho e raiz (primeiras armas/escudos/tônico)
  { maxFase: 2, itens: [
    { id: "minerio_cobre",    peso: 24 },
    { id: "madeira_carvalho", peso: 22 },
    { id: "erva_floresta",    peso: 20 },
    { id: "raiz_amarga",      peso: 16 },
    { id: "fibra_cipo",       peso: 14 },
    { id: "chifre_pequeno",   peso: 10 }
  ]},
  // Fase 3 — Cogumelo Andarilho: fungos e resina
  { maxFase: 3, itens: [
    { id: "cogumelo_vermelho", peso: 24 },
    { id: "esporo_cogumelo",   peso: 18 },
    { id: "erva_floresta",     peso: 18 },
    { id: "minerio_cobre",     peso: 16 },
    { id: "madeira_carvalho",  peso: 16 },
    { id: "nucleo_gelatinoso", peso: 10 }
  ]},
  // Fase 4 — Besouro da Floresta: estanho e poeira estelar
  { maxFase: 4, itens: [
    { id: "minerio_estanho",  peso: 22 },
    { id: "carapaca_besouro", peso: 20 },
    { id: "minerio_cobre",    peso: 16 },
    { id: "madeira_carvalho", peso: 16 },
    { id: "poeira_estelar",   peso: 12 },
    { id: "resina_pinho",     peso: 10 }
  ]},
  // Fase 5 — Goblin Batedor: ferro e carvão de brasa
  { maxFase: 5, itens: [
    { id: "minerio_ferro",   peso: 24 },
    { id: "carvao_brasa",    peso: 20 },
    { id: "tecido_goblin",   peso: 16 },
    { id: "minerio_estanho", peso: 14 },
    { id: "poeira_estelar",  peso: 12 }
  ]},
  // Fase 6 — Lobo da Floresta: couro e presa sombria
  { maxFase: 6, itens: [
    { id: "couro_lobo",      peso: 24 },
    { id: "minerio_ferro",   peso: 22 },
    { id: "carvao_brasa",    peso: 18 },
    { id: "presa_sombria",   peso: 12 },
    { id: "poeira_estelar",  peso: 12 }
  ]},
  // Fase 7 — Broto de Treant: madeira-ferro e âmbar
  { maxFase: 7, itens: [
    { id: "madeira_ferro",   peso: 24 },
    { id: "ambar_floresta",  peso: 16 },
    { id: "minerio_ferro",   peso: 18 },
    { id: "minerio_estanho", peso: 14 },
    { id: "casca_ancestral", peso: 10 }
  ]},
  // Fase 8+ — Xamã, Caverna, Ruínas e Chefe: materiais arcanos/endgame
  { maxFase: 999, itens: [
    { id: "flor_lunar",      peso: 20 },
    { id: "cristal_arcano",  peso: 18 },
    { id: "ambar_floresta",  peso: 18 },
    { id: "minerio_ferro",   peso: 16 },
    { id: "carvao_brasa",    peso: 14 },
    { id: "poeira_estelar",  peso: 14 }
  ]}
];

// Fase mínima para que cada material apareça como drop (evita itens inúteis no início).
export const FASE_MIN_MATERIAL = {
  gosma_verde: 1, erva_floresta: 1, graveto_antigo: 1, fibra_cipo: 1, pedra_bruta: 1,
  chifre_pequeno: 2, madeira_carvalho: 2, raiz_amarga: 2, minerio_cobre: 2, nucleo_gelatinoso: 2,
  cogumelo_vermelho: 3, esporo_cogumelo: 3, resina_pinho: 3, argila_rio: 3,
  carapaca_besouro: 4, minerio_estanho: 4, poeira_estelar: 4,
  tecido_goblin: 5, minerio_ferro: 5, carvao_brasa: 5,
  couro_lobo: 6, presa_sombria: 6,
  madeira_ferro: 7, ambar_floresta: 7, casca_ancestral: 7, nucleo_treant: 7, nectar_dourado: 7,
  flor_lunar: 8, cristal_arcano: 8, seiva_ancia: 8, coracao_floresta: 8, pluma_coruja: 9
};

export function itemLiberadoNaFase(itemId, fase = 1) {
  const f = Math.max(1, Number(fase) || 1);
  return f >= (FASE_MIN_MATERIAL[itemId] || 1);
}

export const LOOT_ESTRADA_INICIAL = LOOT_POR_FASE[0].itens;

export function sortearLootEstrada(fase = 1) {
  const f = Math.max(1, Number(fase) || 1);
  const faixa = LOOT_POR_FASE.find(x => f <= x.maxFase) || LOOT_POR_FASE[LOOT_POR_FASE.length - 1];
  const pool = faixa.itens;
  const soma = pool.reduce((a, b) => a + b.peso, 0);
  let r = Math.random() * soma;
  for (const e of pool) {
    r -= e.peso;
    if (r <= 0) return e.id;
  }
  return pool[0]?.id || "gosma_verde";
}
