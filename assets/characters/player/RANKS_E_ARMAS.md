# Guia de Sprites — Roupas por Rank, Armas por Tipo×Rank e Emblemas de HUD

Todos os sprites da personagem e das armas usam o **mesmo canvas** (`1024×1024` transparente, âncora nos pés em `x=512, y=920`) para alinhar perfeitamente sobre o corpo!

## 1. Roupas da Personagem por Rank (3 poses cada)
Em cada pasta coloque: `idle.png`, `walk.png`, `attack.png`.

- Pastas criadas (28 sub-ranks):
  `assets/characters/player/ranks/{f_minus,f,f_plus,e_minus,e,e_plus,d_minus,d,d_plus,c_minus,c,c_plus,b_minus,b,b_plus,a_minus,a,a_plus,s_minus,s,s_plus,ss_minus,ss,ss_plus,sss_minus,sss,sss_plus,ex}/`
- **Fallback automático**: se `f_plus/idle.png` não existir, usa `f/idle.png`; se não existir, usa o sprite padrão atual.

## 2. Armas Equipadas por Tipo × Rank (3 poses cada)
A imagem da arma deve ser **apenas a arma em PNG transparente**, posicionada na mão da personagem para cada pose (`idle.png`, `walk.png`, `attack.png`).

- Tipos suportados: `sword`, `dagger`, `axe`, `bow`, `staff`
- Pastas criadas: `assets/characters/player/weapons/<tipo>/{default,f,e,d,c,b,a,s,ss,sss,ex}/`
- Sub-ranks opcionais: se você criar p.ex. `assets/characters/player/weapons/sword/f_plus/attack.png`, o jogo prioriza ele antes de `sword/f/attack.png` e `sword/default/attack.png`.

## 3. Emblemas de Rank no HUD
Pasta: `assets/ui/ranks/`
- Base (10 imagens, quadrado transparente `256×256`):
  `rank_f.png`, `rank_e.png`, `rank_d.png`, `rank_c.png`, `rank_b.png`, `rank_a.png`, `rank_s.png`, `rank_ss.png`, `rank_sss.png`, `rank_ex.png`
- Opcionais por sub-rank: `rank_f_minus.png`, `rank_f_plus.png`, ..., `rank_sss_plus.png` (se não existirem, o jogo usa a base do tier e desenha o `-`/`+` no canto).
