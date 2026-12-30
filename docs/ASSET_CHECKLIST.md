# Checklist Completo de Assets e Estados — Ouroboros: Everbound

Este documento lista **exatamente** tudo o que já está ativo no jogo e tudo o que você precisa criar/subir (caminhos, estados de sprite e status) para ativar 100% dos **32 materiais**, **36 receitas de craft**, **12 inimigos/boss** e **combate da personagem**.

> Todos os itens marcados como `ativo: false` nos arquivos `js/data/` já funcionam mecanicamente com ícones procedurais temporários. Quando você adicionar o PNG no caminho indicado, basta trocar `ativo: false` para `ativo: true` no arquivo correspondente (e conectar o desenho do sprite no carregador se for inimigo novo).

---

## 1. Já Ativos no Projeto (Não Precisa Refazer)

| Grupo | Caminho |
|---|---|
| Personagem (Parada) | `assets/characters/player/player_idle.png` |
| Personagem (Andando) | `assets/characters/player/player_walk.png` |
| Floresta (4 camadas) | `assets/forest/sky.png`, `far.png`, `mid.png`, `ground.png` |
| HUD Pergaminho | `assets/ui/parchment_bg.png` |
| Vila Segura (5 telas) | `assets/props/village/player_house.jpg`, `alchemy.jpg`, `blacksmith.jpg`, `carpentry.jpg`, `adventurer_guild.jpg` |
| Slime Verde (Ativo) | `assets/enemies/forest/slime_green/green_forest_slime_idle.png`, `_squish.png`, `_attack.png` |
| Árvore de Habilidades | `assets/ui/skills/background/skill_tree_bg.jpg`, `connectors/line_{locked,unlocked}.png`, `nodes/nodule_{locked,unlocked}.png` |

---

## 2. Personagem — Ataques e Habilidades Pendentes

| Categoria | Caminho sugerido | Observação |
|---|---|---|
| Soco / Melee | `assets/characters/player/attacks/melee/player_punch.png` | **Já na pasta** (falta ligar ao ataque) |
| Corte / Melee | `assets/characters/player/attacks/melee/player_slash.png` | **Já na pasta** (falta ligar ao ataque) |
| Conjuração / Ranged | `assets/characters/player/attacks/ranged/player_cast.png` | **Já na pasta** (falta ligar ao ataque) |
| Tiro / Ranged | `assets/characters/player/attacks/ranged/player_shoot.png` | **Já na pasta** (falta ligar ao ataque) |
| Animações de Skill | `assets/characters/player/skills/animations/` | Animações ativas da personagem |
| Efeitos de Skill | `assets/characters/player/skills/effects/` | VFX (slashes, auras, explosão temporal) |
| Ícones de Skill | `assets/characters/player/skills/icons/` | **3 já na pasta:** `skill_corte_duplo.png`, `skill_bola_energia.png`, `skill_escudo_luz.png` |

---

## 3. Materiais — Área 1: Floresta (32 total, zero Ouroboros — **32/32 ativos**)

**Tamanho recomendado:** `256×256` ou `512×512` PNG transparente. *(Todos os 32 materiais estão na pasta com `ativo: true` em `js/data/materials.js`; falta apenas conectar o carregador de imagem em `desenharIconeMaterial` para exibi-los no Canvas.)*

### Drops de Inimigos (8) — `assets/items/materials/drops/` (8/8 ativos)
| ID | Nome | Raridade | Origem | Caminho |
|---|---|---|---|---|
| `gosma_verde` | Gosma Verde (**ATIVO**) | Comum | Slime Verde / Estrada | `assets/items/materials/drops/gosma_verde.png` |
| `nucleo_gelatinoso` | Núcleo Gelatinoso (**ATIVO**) | Incomum | Slime Verde (raro) | `assets/items/materials/drops/nucleo_gelatinoso.png` |
| `chifre_pequeno` | Chifre de Coelho (**ATIVO**) | Comum | Coelho Chifrudo | `assets/items/materials/drops/chifre_pequeno.png` |
| `carapaca_besouro` | Carapaça de Besouro (**ATIVO**) | Incomum | Besouro da Floresta | `assets/items/materials/drops/carapaca_besouro.png` |
| `couro_lobo` | Couro de Lobo (**ATIVO**) | Incomum | Lobo da Floresta | `assets/items/materials/drops/couro_lobo.png` |
| `presa_sombria` | Presa Sombria (**ATIVO**) | Raro | Lobo da Floresta (raro) | `assets/items/materials/drops/presa_sombria.png` |
| `tecido_goblin` | Trapo de Goblin (**ATIVO**) | Comum | Goblin Batedor | `assets/items/materials/drops/tecido_goblin.png` |
| `pluma_coruja` | Pena de Coruja (**ATIVO**) | Incomum | Arbustos / Clareira | `assets/items/materials/drops/pluma_coruja.png` |

### Ervas & Fungos (6) — `assets/items/materials/herbs/` (6/6 ativos)
| ID | Nome | Raridade | Origem | Caminho |
|---|---|---|---|---|
| `erva_floresta` | Erva da Floresta (**ATIVO**) | Comum | Coleta na Floresta | `assets/items/materials/herbs/erva_floresta.png` |
| `cogumelo_vermelho` | Cogumelo Vermelho (**ATIVO**) | Comum | Troncos Úmidos / Cogumelo | `assets/items/materials/herbs/cogumelo_vermelho.png` |
| `esporo_cogumelo` | Esporo Luminoso (**ATIVO**) | Incomum | Cogumelo Andarilho | `assets/items/materials/herbs/esporo_cogumelo.png` |
| `flor_lunar` | Flor Lunar (**ATIVO**) | Raro | Clareiras / Xamã Goblin | `assets/items/materials/herbs/flor_lunar.png` |
| `raiz_amarga` | Raiz Amarga (**ATIVO**) | Comum | Coleta na Floresta | `assets/items/materials/herbs/raiz_amarga.png` |
| `nectar_dourado` | Néctar Dourado (**ATIVO**) | Épico | Brotos Antigos / Clareira Dourada | `assets/items/materials/herbs/nectar_dourado.png` |

### Madeiras & Fibras (6) — `assets/items/materials/woods/` (6/6 ativos)
| ID | Nome | Raridade | Origem | Caminho |
|---|---|---|---|---|
| `graveto_antigo` | Graveto Antigo (**ATIVO**) | Comum | Coleta na Floresta | `assets/items/materials/woods/graveto_antigo.png` |
| `madeira_carvalho` | Madeira de Carvalho (**ATIVO**) | Comum | Coleta / Floresta Profunda | `assets/items/materials/woods/madeira_carvalho.png` |
| `fibra_cipo` | Fibra de Cipó (**ATIVO**) | Comum | Coleta na Floresta | `assets/items/materials/woods/fibra_cipo.png` |
| `resina_pinho` | Resina de Pinho (**ATIVO**) | Comum | Pinheiros / Estrada | `assets/items/materials/woods/resina_pinho.png` |
| `madeira_ferro` | Madeira-Ferro (**ATIVO**) | Raro | Broto de Treant | `assets/items/materials/woods/madeira_ferro.png` |
| `casca_ancestral` | Casca Ancestral (**ATIVO**) | Épico | Broto de Treant / Árvore Velha | `assets/items/materials/woods/casca_ancestral.png` |

### Minérios & Pedras (7) — `assets/items/materials/ores/` (7/7 ativos)
| ID | Nome | Raridade | Origem | Caminho |
|---|---|---|---|---|
| `pedra_bruta` | Pedra Bruta (**ATIVO**) | Comum | Coleta na Estrada | `assets/items/materials/ores/pedra_bruta.png` |
| `argila_rio` | Argila de Rio (**ATIVO**) | Comum | Margens do Riacho | `assets/items/materials/ores/argila_rio.png` |
| `minerio_cobre` | Minério de Cobre (**ATIVO**) | Comum | Floresta / Goblin Batedor | `assets/items/materials/ores/minerio_cobre.png` |
| `minerio_estanho` | Minério de Estanho (**ATIVO**) | Incomum | Veios da Clareira / Goblin | `assets/items/materials/ores/minerio_estanho.png` |
| `minerio_ferro` | Minério de Ferro (**ATIVO**) | Incomum | Veios Rochosos / Goblin | `assets/items/materials/ores/minerio_ferro.png` |
| `carvao_brasa` | Carvão de Brasa (**ATIVO**) | Incomum | Troncos Queimados / Acampamento | `assets/items/materials/ores/carvao_brasa.png` |
| `cristal_arcano` | Cristal Arcano (**ATIVO**) | Raro | Clareira Antiga / Xamã | `assets/items/materials/ores/cristal_arcano.png` |

### Essências Naturais da Floresta (5) — `assets/items/materials/arcane/` (5/5 ativos)
| ID | Nome | Raridade | Origem | Caminho |
|---|---|---|---|---|
| `poeira_estelar` | Poeira Estelar (**ATIVO**) | Incomum | Clareiras / Xamã Goblin | `assets/items/materials/arcane/poeira_estelar.png` |
| `ambar_floresta` | Âmbar da Floresta (**ATIVO**) | Raro | Seiva Antiga / Broto de Treant | `assets/items/materials/arcane/ambar_floresta.png` |
| `nucleo_treant` | Núcleo de Treant (**ATIVO**) | Épico | Broto de Treant (raro) | `assets/items/materials/arcane/nucleo_treant.png` |
| `seiva_ancia` | Seiva Anciã (**ATIVO**) | Lendário | Árvore Anciã / Xamã (raro) | `assets/items/materials/arcane/seiva_ancia.png` |
| `coracao_floresta` | Coração da Floresta (**ATIVO**) | Lendário | Clareira Sagrada da Floresta | `assets/items/materials/arcane/coracao_floresta.png` |

---

## 4. Receitas de Craft (36 receitas × 3 visuais = 108 sprites)

Cada item craftado agora suporta **3 sprites visuais distintos** ligados ao resultado do Quick-Time Event (QTE):
- **Horrível (`0,65×`):** `<nome>_horrivel.png` — *esbagaçada, torta, rachada, opaca*
- **Meia-Boca (`1,00×`):** `<nome>_meia_boca.png` — *funcional, acabamento normal*
- **Perfeito (`1,45×`):** `<nome>_perfeito.png` — *obra-prima, polida, brilhante*

Exemplo para a `espada_cobre`:
- `assets/weapons/swords/espada_cobre_horrivel.png`
- `assets/weapons/swords/espada_cobre_meia_boca.png`
- `assets/weapons/swords/espada_cobre_perfeito.png`

> Enquanto você não sobe os PNGs (ou enquanto `ativo: false`), o jogo já desenha **visualmente diferente** cada qualidade no Baú e na tela de resultado do QTE (lâmina dentada/rachada/torta para Horrível, normal para Meia-Boca e brilhante com estrela dourada para Perfeito).
>
> **Dica para começar rápido na Área 1:** faça primeiro as 3 versões de `espada_cobre`, `adaga_pedra`, `machado_cobre`, `arco_cipo`, `porrete_madeira` e `pocao_cura_menor`.

*(Os caminhos na tabela abaixo mostram o nome base sem sufixo `_horrivel` / `_meia_boca` / `_perfeito`, e os valores são a base **Meia-Boca 1,00×**, antes dos bônus da Árvore de 10.000 nós.)*

### 4.1 Ferreiro / Forja (14 receitas) — QTE: Barra da Bigorna
| ID | Nome | Tipo | Raridade | Ingredientes | Status Base (1,00×) | Caminho |
|---|---|---|---|---|---|---|
| `espada_cobre` | Espada de Cobre (**ATIVO**) | Arma (Espada) | Comum | 3 Cobre, 1 Graveto | ATQ +4, CRIT +2% | `assets/weapons/swords/espada_cobre.png` |
| `adaga_pedra` | Adaga Lascada (**ATIVO**) | Arma (Adaga) | Comum | 2 Pedra, 1 Cipó | ATQ +2.5, CRIT +8%, VEL +12 | `assets/weapons/daggers/adaga_pedra.png` |
| `machado_cobre` | Machado de Cobre (**ATIVO**) | Arma (Machado) | Comum | 3 Cobre, 2 Carvalho | ATQ +5.5, CRIT +1% | `assets/weapons/axes/machado_cobre.png` |
| `espada_ferro` | Espada de Ferro (**ATIVO**) | Arma (Espada) | Incomum | 3 Ferro, 2 Carvão, 1 Carvalho | ATQ +9, CRIT +4% | `assets/weapons/swords/espada_ferro.png` |
| `adaga_presa` | Adaga de Presa (**ATIVO**) | Arma (Adaga) | Raro | 2 Presa, 2 Ferro, 1 Couro | ATQ +12, CRIT +14%, VEL +18 | `assets/weapons/daggers/adaga_presa.png` |
| `machado_besouro` | Machado Quitinoso (**ATIVO**) | Arma (Machado) | Incomum | 2 Carapaça, 2 Ferro, 2 Carvalho | ATQ +13, DEF +1 | `assets/weapons/axes/machado_besouro.png` |
| `espada_sombria` | Lâmina Sombria (**ATIVO**) | Arma (Espada) | Épico | 3 Ferro, 2 Estanho, 2 Cristal | ATQ +28, CRIT +12% | `assets/weapons/swords/espada_sombria.png` |
| `lamina_floresta` | Lâmina da Floresta (**ATIVO**) | Arma (Espada) | Lendário | 4 Ferro, 1 Seiva Anciã, 1 Coração da Floresta | ATQ +65, HP +40, CRIT +20% | `assets/weapons/swords/lamina_floresta.png` |
| `peitoral_cobre` | Peitoral de Cobre (**ATIVO**) | Armadura Média | Comum | 4 Cobre, 2 Trapo Goblin | DEF +2.5, HP +8 | `assets/armors/medium/peitoral_cobre.png` |
| `couraca_besouro` | Couraça de Besouro (**ATIVO**) | Armadura Média | Incomum | 3 Carapaça, 2 Couro, 2 Cobre | DEF +5.5, HP +22 | `assets/armors/medium/couraca_besouro.png` |
| `armadura_ferro` | Armadura de Ferro (**ATIVO**) | Armadura Pesada | Raro | 5 Ferro, 3 Carvão, 2 Couro | DEF +10, HP +45, VEL -10 | `assets/armors/heavy/armadura_ferro.png` |
| `armadura_sombria` | Placa Sombria (**ATIVO**) | Armadura Pesada | Épico | 5 Ferro, 3 Estanho, 1 Núcleo de Treant | DEF +22, HP +95 | `assets/armors/heavy/armadura_sombria.png` |
| `escudo_cobre` | Escudo de Cobre (**ATIVO**) | Escudo | Comum | 2 Cobre, 2 Carvalho | DEF +2, HP +6 | `assets/shields/escudo_cobre.png` |
| `escudo_treant` | Égide de Treant (**ATIVO**) | Escudo | Épico | 1 Núcleo de Treant, 3 Estanho, 2 Madeira-Ferro | DEF +18, HP +70 | `assets/shields/escudo_treant.png` |

### 4.2 Carpintaria / Marcenaria (11 receitas) — QTE: Anel Contraindo
| ID | Nome | Tipo | Raridade | Ingredientes | Status Base (1,00×) | Caminho |
|---|---|---|---|---|---|---|
| `porrete_madeira` | Bastão de Carvalho (**ATIVO**) | Arma (Cajado) | Comum | 2 Graveto, 1 Carvalho | ATQ +2.2, HP +2 | `assets/weapons/staves/porrete_madeira.png` |
| `arco_cipo` | Arco de Cipó (**ATIVO**) | Arma (Arco) | Comum | 2 Graveto, 3 Cipó | ATQ +3.5, CRIT +5% | `assets/weapons/bows/arco_cipo.png` |
| `arco_chifre` | Arco de Chifre (**ATIVO**) | Arma (Arco) | Incomum | 2 Chifre, 2 Carvalho, 2 Cipó | ATQ +7.5, CRIT +9% | `assets/weapons/bows/arco_chifre.png` |
| `cajado_esporo` | Cajado de Esporos (**ATIVO**) | Arma (Cajado) | Incomum | 2 Carvalho, 2 Esporo, 1 Poeira | ATQ +8, HP +10 | `assets/weapons/staves/cajado_esporo.png` |
| `arco_ferro_vivo` | Arco de Madeira-Ferro (**ATIVO**) | Arma (Arco) | Raro | 3 Madeira-Ferro, 3 Cipó, 1 Presa | ATQ +16, CRIT +14%, VEL +10 | `assets/weapons/bows/arco_ferro_vivo.png` |
| `cajado_floresta` | Cajado da Floresta (**ATIVO**) | Arma (Cajado) | Épico | 2 Casca Ancestral, 2 Âmbar, 2 Cristal | ATQ +24, HP +45, CRIT +10% | `assets/weapons/staves/cajado_floresta.png` |
| `broquel_madeira` | Broquel de Madeira (**ATIVO**) | Escudo | Comum | 2 Carvalho, 1 Cipó | DEF +1.5, HP +4 | `assets/shields/broquel_madeira.png` |
| `tunica_leve` | Túnica de Caçadora (**ATIVO**) | Armadura Leve | Comum | 3 Cipó, 1 Gosma | DEF +1, HP +6, VEL +16 | `assets/armors/light/tunica_leve.png` |
| `manto_lobo` | Manto de Lobo (**ATIVO**) | Armadura Leve | Incomum | 3 Couro, 2 Cipó, 1 Poeira | DEF +3.5, HP +18, VEL +26, CRIT +4% | `assets/armors/light/manto_lobo.png` |
| `amuleto_madeira` | Amuleto de Raiz (**ATIVO**) | Acessório | Comum | 2 Graveto, 2 Raiz Amarga | HP +5, DEF +0.8 | `assets/items/accessories/amuleto_madeira.png` |
| `anel_floresta` | Anel da Clareira (**ATIVO**) | Acessório | Lendário | 1 Casca, 3 Âmbar, 1 Coração da Floresta | HP +55, ATQ +18, DEF +10, CRIT +12% | `assets/items/accessories/anel_floresta.png` |

### 4.3 Alquimia / Caldeirão (11 receitas) — QTE: Controle Térmico
| ID | Nome | Tipo | Raridade | Ingredientes | Efeito / Status Base (1,00×) | Caminho |
|---|---|---|---|---|---|---|
| `pocao_cura_menor` | Poção de Cura Menor (**ATIVO**) | Consumível | Comum | 2 Erva, 1 Gosma | Cura 18 HP | `assets/items/potions/pocao_cura_menor.png` |
| `pocao_cura_media` | Poção de Cura (**ATIVO**) | Consumível | Incomum | 3 Erva, 1 Núcleo Gel., 1 Raiz | Cura 55 HP | `assets/items/potions/pocao_cura_media.png` |
| `elixir_lunar` | Elixir Lunar (**ATIVO**) | Consumível | Raro | 2 Flor Lunar, 2 Esporo, 1 Poeira | Cura 130 HP | `assets/items/potions/elixir_lunar.png` |
| `tonico_pele` | Tônico de Casca (**ATIVO**) | Consumível | Comum | 2 Gosma, 1 Raiz | +4 DEF por 25s | `assets/items/consumables/tonico_pele.png` |
| `oleo_lamina` | Óleo de Lâmina (**ATIVO**) | Consumível | Incomum | 1 Carvão, 2 Gosma, 1 Poeira | +6 ATQ por 30s | `assets/items/consumables/oleo_lamina.png` |
| `pocao_velocidade` | Poção do Vento (**ATIVO**) | Consumível | Incomum | 2 Cipó, 2 Erva, 1 Poeira | +80 VEL por 22s | `assets/items/consumables/pocao_velocidade.png` |
| `soro_roubo` | Soro do Sifão (**ATIVO**) | Consumível | Raro | 2 Esporo, 1 Âmbar, 1 Núcleo Gel. | ×2 Roubo de Status por 60s | `assets/items/consumables/soro_roubo.png` |
| `nectar_vital` | Néctar Vital (**ATIVO**) | Consumível | Épico | 1 Néctar, 2 Flor Lunar, 3 Erva | Cura 100% HP + 2s invulnerável | `assets/items/potions/nectar_vital.png` |
| `frasco_retorno` | Frasco de Retorno (**ATIVO**) | Consumível | Raro | 1 Âmbar, 2 Poeira, 1 Erva | Volta à Vila salvando a mochila | `assets/items/consumables/frasco_retorno.png` |
| `amuleto_cristal` | Pingente Arcano (**ATIVO**) | Acessório | Raro | 2 Cristal, 2 Poeira, 1 Flor Lunar | HP +24, ATQ +5, CRIT +6% | `assets/items/accessories/amuleto_cristal.png` |
| `elixir_anciao` | Elixir Ancião (**ATIVO**) | Consumível | Lendário | 1 Seiva Anciã, 1 Néctar, 2 Âmbar | ×10 Roubo de Status por 120s | `assets/items/potions/elixir_anciao.png` |

---

## 5. Monstros & Boss (8 na Área 1 + 4 de áreas futuras)

**Padrão de sprites recomendado:** `1024×1024` PNG transparente, pés alinhados embaixo, olhando para a esquerda (o jogo espelha automaticamente para a direita).

| ID | Nome | Região / Tier | Status | Status (`HP / ATQ / DEF / VEL`) | IA | Drops | Estados de Sprite Necessários |
|---|---|---|---|---|---|---|---|
| `slime_green` | Slime Verde | Floresta T1 | **ATIVO** | `100 / 12 / 4 / 128` | `salto` | Gosma (75%), Núcleo Gel. (14%) | `green_forest_slime_{idle,squish,attack}.png` |
| `horned_rabbit` | Coelho Chifrudo | Floresta T1 | Inativo (**3/3 PNGs**) | `160 / 18 / 6 / 195` | `investida_rapida` | Chifre (65%), Cipó (25%) | `assets/enemies/forest/horned_rabbit/{idle,walk,attack}.png` |
| `mushroom_walker` | Cogumelo Andarilho | Floresta T2 | Inativo (**3/3 PNGs**) | `260 / 24 / 12 / 92` | `nuvem_esporo` | Esporo (55%), Cog. Verm. (50%), Erva (45%), Flor Lunar (12%) | `assets/enemies/forest/mushroom_walker/{idle,walk,attack}.png` |
| `forest_beetle` | Besouro da Floresta | Floresta T2 | Inativo (**3/3 PNGs**) | `340 / 29 / 22 / 108` | `tanque` | Carapaça (60%), Cobre (30%) | `assets/enemies/forest/forest_beetle/{idle,walk,attack}.png` |
| `goblin_scout` | Goblin Batedor | Floresta T2 | Inativo (**3/3 PNGs**) | `420 / 38 / 16 / 168` | `escaramuca` | Trapo (70%), Cobre (35%), Estanho (25%), Ferro (15%) | `assets/enemies/forest/goblin_scout/{idle,walk,attack}.png` |
| `forest_wolf` | Lobo da Floresta | Floresta T3 | Inativo (**3/3 PNGs**) | `650 / 54 / 22 / 230` | `cacador` | Couro (65%), Presa (25%) | `assets/enemies/forest/forest_wolf/{idle,walk,attack}.png` |
| `treant_sapling` | Broto de Treant | Floresta T3 | Inativo (**3/3 PNGs**) | `980 / 68 / 42 / 78` | `guardiao` | Madeira-Ferro (65%), Resina (45%), Âmbar (28%), Casca (20%), Núcleo Treant (14%), Néctar (12%) | `assets/enemies/forest/treant_sapling/{idle,walk,attack}.png` |
| `goblin_shaman` | Xamã Goblin | Floresta T3 | Inativo (**3/3 PNGs**) | `760 / 82 / 24 / 118` | `distancia_magia` | Poeira (55%), Flor Lunar (35%), Cristal (22%), Seiva Anciã (6%) | `assets/enemies/forest/goblin_shaman/{idle,walk,attack}.png` |
| `cave_bat` | Morcego da Caverna | *Área futura* T4 | Inativo (**3/3 PNGs**) | `1200 / 110 / 36 / 245` | `voador` | Presa (55%), Carvão (38%), Pena (20%) | `assets/enemies/cave/cave_bat/{idle,fly,attack}.png` |
| `stone_golem` | Golem de Pedra | *Área futura* T4 | Inativo (3 PNGs) | `2600 / 155 / 96 / 68` | `colosso` | Ferro (80%), Estanho (45%), Cristal (25%) | `assets/enemies/cave/stone_golem/` — **salvos:** `idle.png`, `attack.png`, `special.png` (falta `walk.png`) |
| `shadow_knight` | Cavaleiro das Sombras | *Área futura* T5 | Inativo (3 PNGs) | `4500 / 240 / 135 / 162` | `duelista` | Ferro (65%), Âmbar (32%) | `assets/enemies/ruins/shadow_knight/` — **salvos:** `idle.png`, `attack.png`, `special.png` (falta `walk.png`) |
| `ouroboros_warden` | **Guardião Ouroboros (Boss)** | *Área futura* T6 | **Sprites 3/3 prontos** | `15000 / 520 / 260 / 145` | `chefe_loop` | Seiva Anciã (100%), Coração da Floresta (55%), Âmbar (100%) | `assets/characters/bosses/ouroboros_warden/` — **salvos:** `idle.png`, `attack.png`, `special.png` |

---

## 6. UI Opcional (Craft e QTE)

Pastas já criadas para substituir o visual desenhado via Canvas:
- `assets/ui/crafting/` — **3 já na pasta:** `icone_ferreiro.png`, `icone_carpintaria.png`, `icone_alquimia.png` (opcionais restantes: molduras e selos de qualidade `horrivel`, `meia_boca`, `perfeito`).
- `assets/ui/qte/` — **3 já na pasta:** `qte_anel_alvo.png`, `qte_zona_perfeita.png`, `qte_marcador_tempo.png`.
