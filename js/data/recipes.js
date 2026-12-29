// ===== CATÁLOGO DE RECEITAS DE CRAFT (36 RECEITAS) =====
// Bancadas:
//   - ferreiro    (Forja): armas metálicas, armaduras médias/pesadas, escudos de metal
//   - carpintaria (Marcenaria): arcos, cajados, escudos de madeira, armas rústicas, acessórios de madeira
//   - alquimia    (Caldeirão): poções, elixires, óleos de arma, consumíveis de Loop e venenos
//
// Todos os itens têm ativo: false até você colocar a imagem no caminho `sprite`.

export const RECEITAS = [
  // ================= FERREIRO (14 receitas) =================
  {
    id: "espada_cobre", nome: "Espada de Cobre", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "sword", raridade: "comum",
    ingredientes: { minerio_cobre: 3, graveto_antigo: 1 },
    stats: { atk: 4, crit: 0.02 },
    sprite: "assets/weapons/swords/espada_cobre.png", ativo: false
  },
  {
    id: "adaga_pedra", nome: "Adaga Lascada", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "dagger", raridade: "comum",
    ingredientes: { pedra_bruta: 2, fibra_cipo: 1 },
    stats: { atk: 2.5, crit: 0.08, vel: 12 },
    sprite: "assets/weapons/daggers/adaga_pedra.png", ativo: false
  },
  {
    id: "machado_cobre", nome: "Machado de Cobre", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "axe", raridade: "comum",
    ingredientes: { minerio_cobre: 3, madeira_carvalho: 2 },
    stats: { atk: 5.5, crit: 0.01 },
    sprite: "assets/weapons/axes/machado_cobre.png", ativo: false
  },
  {
    id: "espada_ferro", nome: "Espada de Ferro", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "sword", raridade: "incomum",
    ingredientes: { minerio_ferro: 3, carvao_brasa: 2, madeira_carvalho: 1 },
    stats: { atk: 9, crit: 0.04 },
    sprite: "assets/weapons/swords/espada_ferro.png", ativo: false
  },
  {
    id: "adaga_presa", nome: "Adaga de Presa", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "dagger", raridade: "raro",
    ingredientes: { presa_sombria: 2, minerio_ferro: 2, couro_lobo: 1 },
    stats: { atk: 12, crit: 0.14, vel: 18 },
    sprite: "assets/weapons/daggers/adaga_presa.png", ativo: false
  },
  {
    id: "machado_besouro", nome: "Machado Quitinoso", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "axe", raridade: "incomum",
    ingredientes: { carapaca_besouro: 2, minerio_ferro: 2, madeira_carvalho: 2 },
    stats: { atk: 13, def: 1 },
    sprite: "assets/weapons/axes/machado_besouro.png", ativo: false
  },
  {
    id: "espada_sombria", nome: "Lâmina Sombria", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "sword", raridade: "epico",
    ingredientes: { minerio_ferro: 3, minerio_estanho: 2, cristal_arcano: 2 },
    stats: { atk: 28, crit: 0.12 },
    sprite: "assets/weapons/swords/espada_sombria.png", ativo: false
  },
  {
    id: "lamina_floresta", nome: "Lâmina da Floresta", bancada: "ferreiro", tipo: "arma", slot: "arma",
    subtipo: "sword", raridade: "lendario",
    ingredientes: { minerio_ferro: 4, seiva_ancia: 1, coracao_floresta: 1 },
    stats: { atk: 65, hpMax: 40, crit: 0.20 },
    sprite: "assets/weapons/swords/lamina_floresta.png", ativo: false
  },
  {
    id: "peitoral_cobre", nome: "Peitoral de Cobre", bancada: "ferreiro", tipo: "armadura", slot: "armadura",
    subtipo: "medium", raridade: "comum",
    ingredientes: { minerio_cobre: 4, tecido_goblin: 2 },
    stats: { def: 2.5, hpMax: 8 },
    sprite: "assets/armors/medium/peitoral_cobre.png", ativo: false
  },
  {
    id: "couraca_besouro", nome: "Couraça de Besouro", bancada: "ferreiro", tipo: "armadura", slot: "armadura",
    subtipo: "medium", raridade: "incomum",
    ingredientes: { carapaca_besouro: 3, couro_lobo: 2, minerio_cobre: 2 },
    stats: { def: 5.5, hpMax: 22 },
    sprite: "assets/armors/medium/couraca_besouro.png", ativo: false
  },
  {
    id: "armadura_ferro", nome: "Armadura de Ferro", bancada: "ferreiro", tipo: "armadura", slot: "armadura",
    subtipo: "heavy", raridade: "raro",
    ingredientes: { minerio_ferro: 5, carvao_brasa: 3, couro_lobo: 2 },
    stats: { def: 10, hpMax: 45, vel: -10 },
    sprite: "assets/armors/heavy/armadura_ferro.png", ativo: false
  },
  {
    id: "armadura_sombria", nome: "Placa Sombria", bancada: "ferreiro", tipo: "armadura", slot: "armadura",
    subtipo: "heavy", raridade: "epico",
    ingredientes: { minerio_ferro: 5, minerio_estanho: 3, nucleo_treant: 1 },
    stats: { def: 22, hpMax: 95 },
    sprite: "assets/armors/heavy/armadura_sombria.png", ativo: false
  },
  {
    id: "escudo_cobre", nome: "Escudo de Cobre", bancada: "ferreiro", tipo: "escudo", slot: "escudo",
    subtipo: "shield", raridade: "comum",
    ingredientes: { minerio_cobre: 2, madeira_carvalho: 2 },
    stats: { def: 2, hpMax: 6 },
    sprite: "assets/shields/escudo_cobre.png", ativo: false
  },
  {
    id: "escudo_treant", nome: "Égide de Treant", bancada: "ferreiro", tipo: "escudo", slot: "escudo",
    subtipo: "shield", raridade: "epico",
    ingredientes: { nucleo_treant: 1, minerio_estanho: 3, madeira_ferro: 2 },
    stats: { def: 18, hpMax: 70 },
    sprite: "assets/shields/escudo_treant.png", ativo: false
  },

  // ================= CARPINTARIA (11 receitas) =================
  {
    id: "porrete_madeira", nome: "Bastão de Carvalho", bancada: "carpintaria", tipo: "arma", slot: "arma",
    subtipo: "staff", raridade: "comum",
    ingredientes: { graveto_antigo: 2, madeira_carvalho: 1 },
    stats: { atk: 2.2, hpMax: 2 },
    sprite: "assets/weapons/staves/porrete_madeira.png", ativo: false
  },
  {
    id: "arco_cipo", nome: "Arco de Cipó", bancada: "carpintaria", tipo: "arma", slot: "arma",
    subtipo: "bow", raridade: "comum",
    ingredientes: { graveto_antigo: 2, fibra_cipo: 3 },
    stats: { atk: 3.5, crit: 0.05 },
    sprite: "assets/weapons/bows/arco_cipo.png", ativo: false
  },
  {
    id: "arco_chifre", nome: "Arco de Chifre", bancada: "carpintaria", tipo: "arma", slot: "arma",
    subtipo: "bow", raridade: "incomum",
    ingredientes: { chifre_pequeno: 2, madeira_carvalho: 2, fibra_cipo: 2 },
    stats: { atk: 7.5, crit: 0.09 },
    sprite: "assets/weapons/bows/arco_chifre.png", ativo: false
  },
  {
    id: "cajado_esporo", nome: "Cajado de Esporos", bancada: "carpintaria", tipo: "arma", slot: "arma",
    subtipo: "staff", raridade: "incomum",
    ingredientes: { madeira_carvalho: 2, esporo_cogumelo: 2, poeira_estelar: 1 },
    stats: { atk: 8, hpMax: 10 },
    sprite: "assets/weapons/staves/cajado_esporo.png", ativo: false
  },
  {
    id: "arco_ferro_vivo", nome: "Arco de Madeira-Ferro", bancada: "carpintaria", tipo: "arma", slot: "arma",
    subtipo: "bow", raridade: "raro",
    ingredientes: { madeira_ferro: 3, fibra_cipo: 3, presa_sombria: 1 },
    stats: { atk: 16, crit: 0.14, vel: 10 },
    sprite: "assets/weapons/bows/arco_ferro_vivo.png", ativo: false
  },
  {
    id: "cajado_floresta", nome: "Cajado da Floresta", bancada: "carpintaria", tipo: "arma", slot: "arma",
    subtipo: "staff", raridade: "epico",
    ingredientes: { casca_ancestral: 2, ambar_floresta: 2, cristal_arcano: 2 },
    stats: { atk: 24, hpMax: 45, crit: 0.10 },
    sprite: "assets/weapons/staves/cajado_floresta.png", ativo: false
  },
  {
    id: "broquel_madeira", nome: "Broquel de Madeira", bancada: "carpintaria", tipo: "escudo", slot: "escudo",
    subtipo: "shield", raridade: "comum",
    ingredientes: { madeira_carvalho: 2, fibra_cipo: 1 },
    stats: { def: 1.5, hpMax: 4 },
    sprite: "assets/shields/broquel_madeira.png", ativo: false
  },
  {
    id: "tunica_leve", nome: "Túnica de Caçadora", bancada: "carpintaria", tipo: "armadura", slot: "armadura",
    subtipo: "light", raridade: "comum",
    ingredientes: { fibra_cipo: 3, gosma_verde: 1 },
    stats: { def: 1, hpMax: 6, vel: 16 },
    sprite: "assets/armors/light/tunica_leve.png", ativo: false
  },
  {
    id: "manto_lobo", nome: "Manto de Lobo", bancada: "carpintaria", tipo: "armadura", slot: "armadura",
    subtipo: "light", raridade: "incomum",
    ingredientes: { couro_lobo: 3, fibra_cipo: 2, poeira_estelar: 1 },
    stats: { def: 3.5, hpMax: 18, vel: 26, crit: 0.04 },
    sprite: "assets/armors/light/manto_lobo.png", ativo: false
  },
  {
    id: "amuleto_madeira", nome: "Amuleto de Raiz", bancada: "carpintaria", tipo: "acessorio", slot: "acessorio",
    subtipo: "accessory", raridade: "comum",
    ingredientes: { graveto_antigo: 2, raiz_amarga: 2 },
    stats: { hpMax: 5, def: 0.8 },
    sprite: "assets/items/accessories/amuleto_madeira.png", ativo: false
  },
  {
    id: "anel_floresta", nome: "Anel da Clareira", bancada: "carpintaria", tipo: "acessorio", slot: "acessorio",
    subtipo: "accessory", raridade: "lendario",
    ingredientes: { casca_ancestral: 1, ambar_floresta: 3, coracao_floresta: 1 },
    stats: { hpMax: 55, atk: 18, def: 10, crit: 0.12 },
    sprite: "assets/items/accessories/anel_floresta.png", ativo: false
  },

  // ================= ALQUIMIA (11 receitas) =================
  {
    id: "pocao_cura_menor", nome: "Poção de Cura Menor", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "comum",
    ingredientes: { erva_floresta: 2, gosma_verde: 1 },
    efeito: { tipo: "cura", valor: 18, desc: "Recupera 18 HP (escalado pela qualidade)." },
    sprite: "assets/items/potions/pocao_cura_menor.png", ativo: false
  },
  {
    id: "pocao_cura_media", nome: "Poção de Cura", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "incomum",
    ingredientes: { erva_floresta: 3, nucleo_gelatinoso: 1, raiz_amarga: 1 },
    efeito: { tipo: "cura", valor: 55, desc: "Recupera 55 HP imediatamente." },
    sprite: "assets/items/potions/pocao_cura_media.png", ativo: false
  },
  {
    id: "elixir_lunar", nome: "Elixir Lunar", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "raro",
    ingredientes: { flor_lunar: 2, esporo_cogumelo: 2, poeira_estelar: 1 },
    efeito: { tipo: "cura", valor: 130, desc: "Recupera 130 HP e acalma os sentidos." },
    sprite: "assets/items/potions/elixir_lunar.png", ativo: false
  },
  {
    id: "tonico_pele", nome: "Tônico de Casca", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "comum",
    ingredientes: { gosma_verde: 2, raiz_amarga: 1 },
    efeito: { tipo: "buff_def", valor: 4, duracao: 25, desc: "+4 DEF por 25s na floresta." },
    sprite: "assets/items/consumables/tonico_pele.png", ativo: false
  },
  {
    id: "oleo_lamina", nome: "Óleo de Lâmina", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "incomum",
    ingredientes: { carvao_brasa: 1, gosma_verde: 2, poeira_estelar: 1 },
    efeito: { tipo: "buff_atk", valor: 6, duracao: 30, desc: "+6 ATQ por 30s na floresta." },
    sprite: "assets/items/consumables/oleo_lamina.png", ativo: true
  },
  {
    id: "pocao_velocidade", nome: "Poção do Vento", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "incomum",
    ingredientes: { fibra_cipo: 2, erva_floresta: 2, poeira_estelar: 1 },
    efeito: { tipo: "buff_vel", valor: 80, duracao: 22, desc: "+80 velocidade por 22s." },
    sprite: "assets/items/consumables/pocao_velocidade.png", ativo: true
  },
  {
    id: "soro_roubo", nome: "Soro do Sifão", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "raro",
    ingredientes: { esporo_cogumelo: 2, ambar_floresta: 1, nucleo_gelatinoso: 1 },
    efeito: { tipo: "buff_roubo", valor: 2.0, duracao: 60, desc: "Dobra o Roubo de Status se morrer durante 60s!" },
    sprite: "assets/items/consumables/soro_roubo.png", ativo: true
  },
  {
    id: "nectar_vital", nome: "Néctar Vital", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "epico",
    ingredientes: { nectar_dourado: 1, flor_lunar: 2, erva_floresta: 3 },
    efeito: { tipo: "cura_total", valor: 1.0, desc: "Restaura 100% da vida e concede 2s invulnerável." },
    sprite: "assets/items/potions/nectar_vital.png", ativo: true
  },
  {
    id: "frasco_retorno", nome: "Frasco de Retorno", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "raro",
    ingredientes: { ambar_floresta: 1, poeira_estelar: 2, erva_floresta: 1 },
    efeito: { tipo: "retorno_seguro", valor: 1, desc: "Volta imediatamente à Vila salvando toda a mochila." },
    sprite: "assets/items/consumables/frasco_retorno.png", ativo: true
  },
  {
    id: "amuleto_cristal", nome: "Pingente Arcano", bancada: "alquimia", tipo: "acessorio", slot: "acessorio",
    subtipo: "accessory", raridade: "raro",
    ingredientes: { cristal_arcano: 2, poeira_estelar: 2, flor_lunar: 1 },
    stats: { hpMax: 24, atk: 5, crit: 0.06 },
    sprite: "assets/items/accessories/amuleto_cristal.png", ativo: false
  },
  {
    id: "elixir_anciao", nome: "Elixir Ancião", bancada: "alquimia", tipo: "consumivel",
    subtipo: "potion", raridade: "lendario",
    ingredientes: { seiva_ancia: 1, nectar_dourado: 1, ambar_floresta: 2 },
    efeito: { tipo: "buff_roubo", valor: 10.0, duracao: 120, desc: "×10 Roubo de Status se morrer em até 2 minutos!" },
    sprite: "assets/items/potions/elixir_anciao.png", ativo: true
  }
];

// Gera automaticamente os 3 caminhos visuais de qualidade para cada receita:
//   <base>_horrivel.png  (esbagaçada / rachada / mal feita)
//   <base>_meia_boca.png (funcional / comum)
//   <base>_perfeito.png  (obra-prima / impecável / brilhante)
for (const r of RECEITAS) {
  if (!r.sprites && typeof r.sprite === "string") {
    const base = r.sprite.replace(/\.png$/i, "");
    r.sprites = {
      horrivel:  `${base}_horrivel.png`,
      meia_boca: `${base}_meia_boca.png`,
      perfeito:  `${base}_perfeito.png`
    };
  }
}

export const RECEITA_POR_ID = Object.fromEntries(RECEITAS.map(r => [r.id, r]));

export function obterSpriteReceita(receita, qualidade = "meia_boca") {
  if (!receita) return null;
  if (receita.sprites && receita.sprites[qualidade]) return receita.sprites[qualidade];
  return receita.sprite || null;
}

export function receitasPorBancada(bancada) {
  return RECEITAS.filter(r => r.bancada === bancada);
}
