// ===== ÁRVORE DE HABILIDADES DO OUROBOROS — 10.000 NÓDULOS =====
// Geração 100% determinística em anéis concêntricos com Spatial Hash (60 FPS mesmo com 10.000 nós).
// Núcleo central: `loop_temporal` (já liberado).
// Início humilde e limpo -> desbloqueio gradual de sistemas secundários -> poder divino exponencial nos anéis externos!

export const TOTAL_NOS_ALVO = 10000;
const CELL_SIZE = 360;

export const RAMOS_ORDEM = [
  "absorcao",
  "tempo",
  "forja",
  "combate",
  "corpo",
  "marcenaria",
  "alquimia",
  "reliquia"
];

export const RAMOS_INFO = {
  nucleo:     { id: "nucleo",     nome: "Núcleo",     cor: "#f2c14e" },
  absorcao:   { id: "absorcao",   nome: "Absorção",   cor: "#6ec94b" },
  tempo:      { id: "tempo",      nome: "Tempo",      cor: "#5cb8e6" },
  forja:      { id: "forja",      nome: "Forja",      cor: "#e8a838" },
  combate:    { id: "combate",    nome: "Combate",    cor: "#f06846" },
  corpo:      { id: "corpo",      nome: "Corpo",      cor: "#e04d5b" },
  marcenaria: { id: "marcenaria", nome: "Marcenaria", cor: "#b57c4a" },
  alquimia:   { id: "alquimia",   nome: "Alquimia",   cor: "#8b63e8" },
  reliquia:   { id: "reliquia",   nome: "Relíquias",  cor: "#d182e0" }
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fatorEscalaAnel(anel) {
  if (anel <= 4) return 1 + anel * 0.05;
  if (anel <= 10) return 1.2 + (anel - 4) * 0.16;
  // Crescimento exponencial suave para tornar anéis externos verdadeiramente divinos
  return 2.16 + (anel - 10) * 0.45 + Math.pow(anel - 10, 1.75) * 0.18;
}

function efeitoDoRamo(ramo, anel, tier, rng) {
  const grande = tier === "maior";
  const maravilha = tier === "maravilha";
  const mult = maravilha ? 4.8 : (grande ? 2.2 : 1.0);
  const escalaAnel = fatorEscalaAnel(anel);
  const ehDivino = anel >= 18;

  switch (ramo) {
    case "absorcao": {
      if (maravilha) {
        if (anel >= 11) {
          const pctDiv = ehDivino ? +(0.04 + (anel - 16) * 0.012).toFixed(2) : 0;
          const habAdd = +(0.0005 * Math.pow(1.22, Math.min(20, anel - 11))).toFixed(6);
          const fusHabAdd = anel >= 12 ? +(0.0035 * Math.pow(1.16, Math.min(18, anel - 12))).toFixed(5) : 0;
          const fusHabMult = anel >= 12 ? 1.42 : 1;
          return {
            nome: `Sifão Ouroboros ${anel}`,
            efeito: {
              rouboMult: +(1 + 0.10 * mult * Math.min(3.5, 1 + anel * 0.05)).toFixed(3),
              rouboHabAdd: habAdd,
              rouboHabMult: +(1 + 0.25 * mult).toFixed(3),
              danoSkillMonstro: +(0.18 + anel * 0.02).toFixed(2),
              ...(fusHabAdd > 0 ? { chanceFusaoHabAdd: fusHabAdd, fusaoHabMult: fusHabMult } : {}),
              ...(pctDiv > 0 ? { poderDivinoMult: +(1 + pctDiv).toFixed(3) } : {})
            },
            desc: `Multiplica Roubo de Status e Roubar Habilidade (+${(habAdd * 100).toFixed(3).replace(".", ",")}% base, rumo a 100%)${fusHabAdd > 0 ? `, +${(fusHabAdd * 100).toFixed(2).replace(".", ",")}% Fusão de Hab.` : ""}${pctDiv > 0 ? ` e ×${(1 + pctDiv).toFixed(2)} Poder Divino!` : "."}`
          };
        }
        return {
          nome: `Sifão Ouroboros ${anel}`,
          efeito: { rouboMult: +(1 + 0.09 * mult).toFixed(3), rouboHabMult: 1.35, bonusEssencia: 0.14 },
          desc: `Multiplica o Roubo de Status em +${(9 * mult).toFixed(0)}%, ×1,35 Roubo de Hab. e +14% Essência.`
        };
      }
      if (grande) {
        if (anel >= 6 && rng() < 0.72) {
          const add = anel >= 11
            ? +(0.00018 * Math.pow(1.22, Math.min(20, anel - 11))).toFixed(6)
            : +(0.000003 * Math.min(8.0, escalaAnel * 0.55)).toFixed(7);
          const habMult = anel >= 11 ? 1.55 : 1.32;
          const fusHabAdd = anel >= 12 && rng() < 0.55 ? +(0.0014 * Math.pow(1.15, Math.min(18, anel - 12))).toFixed(5) : 0;
          const fusHabMult = fusHabAdd > 0 ? 1.22 : 1;
          return {
            nome: fusHabAdd > 0 ? `Síntese Sombria ${anel}` : `Mimetismo Sombrio ${anel}`,
            efeito: {
              rouboHabAdd: add,
              rouboHabMult: habMult,
              ...(fusHabAdd > 0 ? { chanceFusaoHabAdd: fusHabAdd, fusaoHabMult: fusHabMult } : {})
            },
            desc: `Roubar Habilidade +${(add * 100).toFixed(4).replace(".", ",")}% base e ×${habMult.toFixed(2).replace(".", ",")} captura${fusHabAdd > 0 ? ` · Fusão Hab. +${(fusHabAdd * 100).toFixed(2).replace(".", ",")}% (×1,22)` : "."}`
          };
        }
        return {
          nome: `Fome Profunda ${anel}`,
          efeito: { ecoInimigoBonus: 0.05, bonusEssencia: 0.08, ...(anel >= 11 ? { rouboHabMult: 1.25 } : {}) },
          desc: `Ao morrer para um inimigo já enfrentado, rouba +5% extra e concede +8% Essência${anel >= 11 ? " (×1,25 Roubo Hab.)" : ""}.`
        };
      }
      const v = +(0.018 * mult * Math.min(6.0, escalaAnel * 0.60)).toFixed(3);
      if (anel >= 11) {
        const habAdd = +(0.00002 * Math.pow(1.22, Math.min(22, anel - 11))).toFixed(6);
        const fusHabAdd = anel >= 12 && rng() < 0.40 ? +(0.00045 * Math.pow(1.15, Math.min(18, anel - 12))).toFixed(5) : 0;
        return {
          nome: fusHabAdd > 0 ? `Absorção Sintética` : `Absorção Mimética`,
          efeito: {
            rouboSomaPct: v,
            rouboHabAdd: habAdd,
            rouboHabMult: 1.18,
            ...(fusHabAdd > 0 ? { chanceFusaoHabAdd: fusHabAdd } : {})
          },
          desc: `+${(v * 100).toFixed(1)}% Roubo de Status, +${(habAdd * 100).toFixed(4).replace(".", ",")}% Roubar Hab. (×1,18)${fusHabAdd > 0 ? ` e +${(fusHabAdd * 100).toFixed(2).replace(".", ",")}% Fusão de Hab.` : "."}`
        };
      }
      return {
        nome: `Absorção Menor`,
        efeito: { rouboSomaPct: v },
        desc: `+${(v * 100).toFixed(1)}% de eficiência no Roubo de Status.`
      };
    }
    case "tempo": {
      if (maravilha) {
        const pctDiv = ehDivino ? +(0.05 + (anel - 16) * 0.01).toFixed(2) : 0;
        return {
          nome: `Âncora Eterna ${anel}`,
          efeito: {
            ancoraExtra: 1,
            invulnAdd: 0.08,
            bonusEssencia: 0.20,
            bonusXp: 0.18,
            ...(pctDiv > 0 ? { poderDivinoMult: +(1 + pctDiv).toFixed(3) } : {})
          },
          desc: `+1 Âncora do Instante, +0,08s invulnerável, +20% Essência, +18% XP${pctDiv > 0 ? ` e ×${(1 + pctDiv).toFixed(2)} Poder Divino!` : " por abate."}`
        };
      }
      if (grande && rng() < 0.55) return {
        nome: `Memória do Loop ${anel}`,
        efeito: { bonusPontoChance: 0.06, bonusEssencia: 0.12, bonusXp: 0.10 },
        desc: "+6% chance de +1 Ponto extra no Loop, +12% Essência e +10% XP por abate."
      };
      if (rng() < 0.5) {
        const v = +(0.02 * mult).toFixed(3);
        return {
          nome: `Reflexo Temporal`,
          efeito: { invulnAdd: v },
          desc: `+${v.toFixed(2).replace(".", ",")}s de invulnerabilidade após levar dano.`
        };
      }
      const vel = +(8.5 * mult * Math.min(3.0, 1 + anel * 0.04)).toFixed(1);
      return {
        nome: `Passo do Tempo`,
        efeito: { velAdd: vel },
        desc: `+${vel.toFixed(1).replace(".", ",")} de velocidade de movimento.`
      };
    }
    case "forja": {
      if (maravilha) {
        const fusAdd = anel >= 7 ? +(0.004 * Math.pow(1.16, Math.min(18, anel - 7))).toFixed(5) : 0;
        const fusMult = anel >= 7 ? 1.38 : 1;
        return {
          nome: `Mestre da Bigorna ${anel}`,
          efeito: {
            qteZonaForja: 0.07,
            qteLentoForja: 0.04,
            bonusCraftForja: +(0.08 + anel * 0.015).toFixed(3),
            chancePerfeitoForja: +(0.08 + Math.min(0.14, anel * 0.008)).toFixed(3),
            danoSkillMonstro: 0.12,
            ...(fusAdd > 0 ? { chanceFusaoItemAdd: fusAdd, fusaoItemMult: fusMult, bonusFusaoItem: 0.06 } : {})
          },
          desc: `Forja: +7% zona perfeita, +${((0.08 + anel * 0.015) * 100).toFixed(0)}% status forjados${fusAdd > 0 ? `, +${(fusAdd * 100).toFixed(2).replace(".", ",")}% Fusão de Itens (×1,38)` : ""} e grande chance de Perfeito!`
        };
      }
      const roll = rng();
      if (roll < 0.24) return {
        nome: grande ? `Olho de Ferreiro` : `Foco na Bigorna`,
        efeito: { qteZonaForja: +(0.018 * mult).toFixed(3) },
        desc: `Forja: +${(1.8 * mult).toFixed(1)}% tamanho da zona de acerto no QTE.`
      };
      if (roll < 0.46) return {
        nome: grande ? `Martelo Leve` : `Ritmo de Forja`,
        efeito: { qteLentoForja: +(0.015 * mult).toFixed(3) },
        desc: `Forja: cursor do QTE ${(1.5 * mult).toFixed(1)}% mais lento e fácil.`
      };
      if (roll < 0.68 && anel >= 4) {
        const ch = +(0.025 * mult).toFixed(3);
        return {
          nome: grande ? `Golpe Perfeito` : `Toque de Mestre`,
          efeito: { chancePerfeitoForja: ch },
          desc: `Forja: +${(ch * 100).toFixed(1)}% chance de elevar o item para Perfeito (100% no endgame!).`
        };
      }
      if (roll < 0.88 && anel >= 7) {
        const fusAdd = +((grande ? 0.0018 : 0.0006) * Math.pow(1.15, Math.min(18, anel - 7))).toFixed(5);
        const fusMult = grande ? 1.24 : 1.08;
        return {
          nome: grande ? `Alquimia Metálica` : `Solda Arcana`,
          efeito: { chanceFusaoItemAdd: fusAdd, fusaoItemMult: fusMult, bonusFusaoItem: grande ? 0.04 : 0.015 },
          desc: `Fusão de Itens: +${(fusAdd * 100).toFixed(3).replace(".", ",")}% chance base, ×${fusMult.toFixed(2).replace(".", ",")} mult. e +${grande ? 4 : 1.5}% poder na fusão.`
        };
      }
      const bf = +(0.02 * mult * Math.min(4.0, 1 + anel * 0.06)).toFixed(3);
      return {
        nome: grande ? `Têmpera Fina` : `Liga Firme`,
        efeito: { bonusCraftForja: bf },
        desc: `Forja: +${(bf * 100).toFixed(1)}% nos status de itens forjados.`
      };
    }
    case "combate": {
      if (maravilha) {
        const atkM = +(1.1 * mult * escalaAnel).toFixed(1);
        const atkPct = +(0.08 + anel * 0.025).toFixed(3);
        const pctDiv = ehDivino ? +(0.06 + (anel - 16) * 0.014).toFixed(2) : 0;
        return {
          nome: `Lâmina do Infinito ${anel}`,
          efeito: {
            atkBase: atkM,
            atkPct,
            critChance: 0.022,
            critMult: +(0.12 + anel * 0.02).toFixed(2),
            danoSkillMonstro: 0.22,
            bonusXp: 0.12,
            ...(pctDiv > 0 ? { poderDivinoMult: +(1 + pctDiv).toFixed(3) } : {})
          },
          desc: `+${atkM} ATQ base, +${(atkPct * 100).toFixed(0)}% ATQ, +2,2% crítico${pctDiv > 0 ? ` e ×${(1 + pctDiv).toFixed(2)} Poder Divino!` : "."}`
        };
      }
      const roll = rng();
      if (roll < 0.45) {
        const atk = +(0.18 * mult * escalaAnel).toFixed(2);
        return {
          nome: grande ? `Punho Afiado` : `Golpe Firme`,
          efeito: { atkBase: atk, ...(anel >= 10 ? { atkPct: +(0.02 * mult).toFixed(3) } : {}) },
          desc: `+${atk.toFixed(2).replace(".", ",")} ATQ base${anel >= 10 ? ` e +${(2 * mult).toFixed(1)}% ATQ` : ""}.`
        };
      }
      if (roll < 0.74) {
        return {
          nome: grande ? `Olhar Preciso` : `Precisão`,
          efeito: { critChance: +(0.004 * mult).toFixed(4), ...(anel >= 10 ? { critMult: +(0.05 * mult).toFixed(2) } : {}) },
          desc: `+${(0.4 * mult).toFixed(2).replace(".", ",")}% chance de crítico${anel >= 10 ? ` e +${(5 * mult).toFixed(0)}% Dano Crítico` : ""}.`
        };
      }
      const dsm = +(0.025 * mult).toFixed(3);
      return {
        nome: grande ? `Instinto Selvagem` : `Fúria Mimética`,
        efeito: { danoSkillMonstro: dsm, bonusEssencia: grande ? 0.06 : 0.025, bonusXp: grande ? 0.07 : 0.03 },
        desc: `+${(dsm * 100).toFixed(1)}% dano em skills de monstros, +${grande ? 6 : 2.5}% Essência e +${grande ? 7 : 3}% XP.`
      };
    }
    case "corpo": {
      if (maravilha) {
        const hpM = +(3.4 * mult * escalaAnel).toFixed(1);
        const defM = +(1.0 * mult * escalaAnel).toFixed(2);
        const pctDiv = ehDivino ? +(0.05 + (anel - 16) * 0.012).toFixed(2) : 0;
        return {
          nome: `Corpo Imortal ${anel}`,
          efeito: {
            hpBase: hpM,
            defBase: defM,
            hpPct: +(0.04 + anel * 0.012).toFixed(3),
            defPct: +(0.03 + anel * 0.01).toFixed(3),
            bonusXp: 0.12,
            ...(pctDiv > 0 ? { poderDivinoMult: +(1 + pctDiv).toFixed(3) } : {})
          },
          desc: `+${hpM} HP, +${defM} DEF, +${((0.04 + anel * 0.012) * 100).toFixed(0)}% HP máx.${pctDiv > 0 ? ` e ×${(1 + pctDiv).toFixed(2)} Poder Divino!` : "."}`
        };
      }
      if (rng() < 0.60) {
        const hp = +(0.72 * mult * escalaAnel).toFixed(2);
        return {
          nome: grande ? `Vigor Ouroboros` : `Casca Resistente`,
          efeito: { hpBase: hp, ...(anel >= 10 ? { hpPct: +(0.018 * mult).toFixed(3) } : {}) },
          desc: `+${hp.toFixed(2).replace(".", ",")} HP máximo base${anel >= 10 ? ` e +${(1.8 * mult).toFixed(1)}% HP` : ""}.`
        };
      }
      const def = +(0.22 * mult * escalaAnel).toFixed(2);
      return {
        nome: grande ? `Pele Férrea` : `Postura Firme`,
        efeito: { defBase: def, ...(anel >= 10 ? { defPct: +(0.016 * mult).toFixed(3) } : {}) },
        desc: `+${def.toFixed(2).replace(".", ",")} DEF base${anel >= 10 ? ` e +${(1.6 * mult).toFixed(1)}% DEF` : ""}.`
      };
    }
    case "marcenaria": {
      if (maravilha) {
        const fusAdd = anel >= 7 ? +(0.003 * Math.pow(1.15, Math.min(18, anel - 7))).toFixed(5) : 0;
        const fusMult = anel >= 7 ? 1.28 : 1;
        return {
          nome: `Mestre Carpinteiro ${anel}`,
          efeito: {
            qteZonaMarcenaria: 0.07,
            qteLentoMarcenaria: 0.04,
            bonusCraftMarcenaria: +(0.08 + anel * 0.015).toFixed(3),
            chancePerfeitoMarcenaria: +(0.08 + Math.min(0.14, anel * 0.008)).toFixed(3),
            bonusEssencia: 0.10,
            ...(fusAdd > 0 ? { chanceFusaoItemAdd: fusAdd, fusaoItemMult: fusMult, bonusFusaoItem: 0.05 } : {})
          },
          desc: `Marcenaria: +7% zona de corte, +${((0.08 + anel * 0.015) * 100).toFixed(0)}% status de madeira${fusAdd > 0 ? `, +${(fusAdd * 100).toFixed(2).replace(".", ",")}% Fusão de Itens` : ""} e grande chance de Perfeito!`
        };
      }
      const roll = rng();
      if (roll < 0.25) return {
        nome: grande ? `Corte Exato` : `Lâmina Firme`,
        efeito: { qteZonaMarcenaria: +(0.018 * mult).toFixed(3) },
        desc: `Marcenaria: +${(1.8 * mult).toFixed(1)}% zona perfeita no QTE.`
      };
      if (roll < 0.48) return {
        nome: grande ? `Mão Serena` : `Talho Calmo`,
        efeito: { qteLentoMarcenaria: +(0.015 * mult).toFixed(3) },
        desc: `Marcenaria: anel de corte ${(1.5 * mult).toFixed(1)}% mais lento.`
      };
      if (roll < 0.70 && anel >= 4) {
        const ch = +(0.025 * mult).toFixed(3);
        return {
          nome: grande ? `Entalhe Perfeito` : `Encaixe Puro`,
          efeito: { chancePerfeitoMarcenaria: ch },
          desc: `Marcenaria: +${(ch * 100).toFixed(1)}% chance de elevar o item para Perfeito!`
        };
      }
      if (roll < 0.88 && anel >= 7) {
        const fusAdd = +((grande ? 0.0014 : 0.0005) * Math.pow(1.15, Math.min(18, anel - 7))).toFixed(5);
        return {
          nome: grande ? `Enxerto Simbiótico` : `União Firme`,
          efeito: { chanceFusaoItemAdd: fusAdd, ...(grande ? { fusaoItemMult: 1.18 } : {}), bonusFusaoItem: grande ? 0.03 : 0.01 },
          desc: `Fusão de Itens: +${(fusAdd * 100).toFixed(3).replace(".", ",")}% chance base${grande ? " e ×1,18 multiplicador" : ""}.`
        };
      }
      const bm = +(0.02 * mult * Math.min(4.0, 1 + anel * 0.06)).toFixed(3);
      return {
        nome: grande ? `Encaixe Nobre` : `Veio Forte`,
        efeito: { bonusCraftMarcenaria: bm },
        desc: `Marcenaria: +${(bm * 100).toFixed(1)}% nos status de equipamentos de madeira.`
      };
    }
    case "alquimia": {
      if (maravilha) {
        const baseEf = {
          qteZonaAlquimia: 0.07,
          qteLentoAlquimia: 0.04,
          potenciaPocao: +(0.12 + anel * 0.015).toFixed(3),
          chanceDobroAlquimia: 0.06,
          chancePerfeitoAlquimia: +(0.08 + Math.min(0.14, anel * 0.008)).toFixed(3)
        };
        if (anel >= 8) baseEf.rouboHabMult = 1.32;
        if (anel >= 12) {
          baseEf.chanceFusaoHabAdd = +(0.0025 * Math.pow(1.16, Math.min(18, anel - 12))).toFixed(5);
          baseEf.fusaoHabMult = 1.32;
        }
        return {
          nome: `Elixir Primordial ${anel}`,
          efeito: baseEf,
          desc: `Alquimia: +7% zona estável, +${(baseEf.potenciaPocao * 100).toFixed(0)}% potência de poções${anel >= 12 ? `, +${(baseEf.chanceFusaoHabAdd * 100).toFixed(2).replace(".", ",")}% Fusão de Hab.` : ""} e grande chance de Perfeito!`
        };
      }
      const roll = rng();
      if (roll < 0.24) return {
        nome: grande ? `Chama Controlada` : `Fogo Brando`,
        efeito: { qteZonaAlquimia: +(0.018 * mult).toFixed(3) },
        desc: `Alquimia: +${(1.8 * mult).toFixed(1)}% zona estável no Caldeirão.`
      };
      if (roll < 0.46) return {
        nome: grande ? `Caldeirão Sereno` : `Brisa Térmica`,
        efeito: { qteLentoAlquimia: +(0.015 * mult).toFixed(3) },
        desc: `Alquimia: cursor térmico ${(1.5 * mult).toFixed(1)}% mais lento.`
      };
      if (roll < 0.68 && anel >= 4) {
        const ch = +(0.025 * mult).toFixed(3);
        return {
          nome: grande ? `Alquimia Áurea` : `Essência Pura`,
          efeito: { chancePerfeitoAlquimia: ch },
          desc: `Alquimia: +${(ch * 100).toFixed(1)}% chance de elevar a poção para Perfeito!`
        };
      }
      if (roll < 0.84 && anel >= 12) {
        const fusHabAdd = +((grande ? 0.0012 : 0.0004) * Math.pow(1.15, Math.min(18, anel - 12))).toFixed(5);
        return {
          nome: grande ? `Transmutação Arcana` : `Catalisador Sutil`,
          efeito: { chanceFusaoHabAdd: fusHabAdd, ...(grande ? { fusaoHabMult: 1.18 } : {}) },
          desc: `Fusão de Habilidades: +${(fusHabAdd * 100).toFixed(3).replace(".", ",")}% chance base${grande ? " e ×1,18 multiplicador" : ""}.`
        };
      }
      if (roll < 0.92) return {
        nome: grande ? `Infusão Densa` : `Mistura Clara`,
        efeito: { potenciaPocao: +(0.028 * mult).toFixed(3) },
        desc: `Alquimia: poções e buffs ${(2.8 * mult).toFixed(1)}% mais fortes.`
      };
      return {
        nome: grande ? `Gota Extra` : `Destilação`,
        efeito: { chanceDobroAlquimia: +(0.01 * mult).toFixed(4) },
        desc: `Alquimia: +${(1.0 * mult).toFixed(1)}% chance de criar 2 unidades.`
      };
    }
    case "reliquia":
    default: {
      if (maravilha) {
        const pctDiv = ehDivino ? +(0.05 + (anel - 16) * 0.012).toFixed(2) : 0;
        const ef = {
          pctSalvarLoop: 0.06,
          chanceReembolsoCraft: 0.08,
          raioColeta: 16,
          bonusEssencia: 0.14,
          bonusXp: 0.14,
          ...(anel >= 8 ? { rouboHabMult: 1.55, rouboHabAdd: +(0.0001 * Math.pow(1.18, Math.min(18, anel - 8))).toFixed(6) } : {}),
          ...(anel >= 12 ? { chanceFusaoHabAdd: +(0.002 * Math.pow(1.15, Math.min(16, anel - 12))).toFixed(5), fusaoHabMult: 1.25 } : {}),
          ...(pctDiv > 0 ? { poderDivinoMult: +(1 + pctDiv).toFixed(3) } : {})
        };
        return {
          nome: `Pacto da Vila ${anel}`,
          efeito: ef,
          desc: `Salva +6% ao morrer, +8% reembolso, +16 alcance, +14% Essência/XP${anel >= 8 ? ", +Roubo Hab." : ""}${pctDiv > 0 ? ` e ×${(1 + pctDiv).toFixed(2)} Poder Divino!` : "."}`
        };
      }
      const roll = rng();
      if (roll < 0.28) return {
        nome: grande ? `Olho de Relíquias` : `Olhar Atento`,
        efeito: { freqLoot: +(0.025 * mult).toFixed(3) },
        desc: `+${(2.5 * mult).toFixed(1)}% mais frequência de materiais na estrada.`
      };
      if (roll < 0.56) return {
        nome: grande ? `Ímã Dourado` : `Alcance Suave`,
        efeito: { raioColeta: +(4.5 * mult).toFixed(1) },
        desc: `+${(4.5 * mult).toFixed(1).replace(".", ",")} de alcance para coleta automática.`
      };
      if (roll < 0.80 && anel >= 8) {
        const add = +(0.00003 * Math.pow(1.20, Math.min(20, anel - 8)) * mult).toFixed(6);
        return {
          nome: grande ? `Amuleto do Mimético` : `Estilhaço de Alma`,
          efeito: { rouboHabAdd: add, rouboHabMult: grande ? 1.25 : 1.12, bonusEssencia: +(0.04 * mult).toFixed(3), bonusXp: +(0.04 * mult).toFixed(3) },
          desc: `+${(add * 100).toFixed(4).replace(".", ",")}% chance base de Roubar Habilidade (×${grande ? "1,25" : "1,12"}), +${(4.0 * mult).toFixed(1)}% Essência e XP.`
        };
      }
      return {
        nome: grande ? `Bolso Falso` : `Reserva`,
        efeito: { chanceReembolsoCraft: +(0.02 * mult).toFixed(3), bonusEssencia: 0.04 },
        desc: `+${(2.0 * mult).toFixed(1)}% reembolso em craft Horrível e +4% Essência por abate.`
      };
    }
  }
}

export function gerarArvoreOuroboros() {
  const rng = mulberry32(20261229);
  const nos = [];
  const porId = new Map();
  const grade = new Map();

  function registrar(no) {
    nos.push(no);
    porId.set(no.id, no);
    const cx = Math.floor(no.x / CELL_SIZE);
    const cy = Math.floor(no.y / CELL_SIZE);
    const key = cx + "," + cy;
    let bucket = grade.get(key);
    if (!bucket) { bucket = []; grade.set(key, bucket); }
    bucket.push(no);
    return no;
  }

  // 1) Núcleo central JÁ LIBERADO
  const nucleo = registrar({
    id: "loop_temporal",
    nome: "Loop Temporal",
    ramo: "nucleo",
    anel: 0,
    tier: "nucleo",
    custo: 0,
    x: 0, y: 0,
    pais: [],
    efeito: {},
    desc: "Núcleo central já liberado. Ao morrer, o tempo retrocede à Vila: perde os itens não guardados e ganha Pontos do Loop. Matar monstros e subir a dificuldade também gera pontos!"
  });

  // 2) Anel 1 (8 portais diretos ao núcleo)
  let anelAnterior = [];
  const r1 = 178;
  for (let i = 0; i < RAMOS_ORDEM.length; i++) {
    const ramo = RAMOS_ORDEM[i];
    const ang = -Math.PI / 2 + i * (Math.PI * 2 / RAMOS_ORDEM.length);
    const x = Math.round(Math.cos(ang) * r1);
    const y = Math.round(Math.sin(ang) * r1);

    if (ramo === "absorcao") {
      const no = registrar({
        id: "roubar_status",
        nome: "Roubar Status",
        ramo: "absorcao",
        anel: 1,
        tier: "maravilha",
        custo: 1,
        x, y,
        pais: [nucleo.id],
        efeito: { desbloqueiaRoubo: true },
        desc: "1º Upgrade: ao morrer para um inimigo, rouba 0,0001% de HP, ATQ e DEF dele permanentemente."
      });
      anelAnterior.push({ no, ang });
    } else {
      const portais = {
        tempo:      { nome: "Reflexo Temporal",  efeito: { invulnAdd: 0.25, velAdd: 30, bonusEssencia: 0.08, bonusXp: 0.08 }, desc: "+30 velocidade de movimento, +0,25s invulnerável, +8% Essência e +8% XP." },
        forja:      { nome: "Mãos na Bigorna",   efeito: { qteZonaForja: 0.08, bonusCraftForja: 0.05 }, desc: "Forja: +8% zona perfeita e +5% nos status forjados." },
        combate:    { nome: "Punho Teimoso",     efeito: { atkBase: 1.2 }, desc: "+1,2 de ATQ base. Caminho para Corte Duplo [1]." },
        corpo:      { nome: "Casca Frágil",      efeito: { hpBase: 3.5 }, desc: "+3,5 de HP máximo base. Caminho para Escudo de Luz [3]." },
        marcenaria: { nome: "Formão Firme",      efeito: { qteZonaMarcenaria: 0.08, bonusCraftMarcenaria: 0.05 }, desc: "Marcenaria: +8% zona de corte e +5% em equipamentos de madeira." },
        alquimia:   { nome: "Caldeirão Estável", efeito: { qteZonaAlquimia: 0.08, potenciaPocao: 0.08 }, desc: "Alquimia: +8% zona estável e +8% potência em poções. Caminho para Bola de Energia [2]." },
        reliquia:   { nome: "Olho de Coletor",   efeito: { freqLoot: 0.20, raioColeta: 30, bonusEssencia: 0.06, bonusXp: 0.06 }, desc: "+20% frequência de materiais, +30 alcance, +6% Essência e +6% XP." }
      }[ramo];
      const no = registrar({
        id: `n_1_${ramo}`,
        nome: portais.nome,
        ramo,
        anel: 1,
        tier: "maior",
        custo: 1,
        x, y,
        pais: [nucleo.id],
        efeito: portais.efeito,
        desc: portais.desc
      });
      anelAnterior.push({ no, ang });
    }
  }

  // 3) Anéis 2..N até atingir EXATAMENTE 10.000 nós
  let anel = 2;
  const espacoRadial = 148;
  const espacoArco = 128;
  let colocouCorte = false;
  let colocouEscudo = false;
  let colocouBola = false;
  let colocouRouboHab = false;
  let colocouPassoVeloz = false;
  let colocouImpulsoTemp = false;
  let colocouArmaSword = false;
  let colocouArmaStaff = false;
  let colocouArmaDagger = false;
  let colocouArmaBow = false;
  let colocouArmaAxe = false;
  let colocouPortalExp = false;
  let colocouReliquias = false;
  let colocouPets = false;
  let colocouEncanto = false;
  let colocouAltar = false;
  let colocouFusaoItens = false;
  let colocouFusaoHabs = false;

  while (nos.length < TOTAL_NOS_ALVO) {
    const raio = r1 + (anel - 1) * espacoRadial;
    const cap = Math.max(8, Math.floor((2 * Math.PI * raio) / espacoArco));
    const restantes = TOTAL_NOS_ALVO - nos.length;
    const qtd = Math.min(cap, restantes);
    const passoAng = (Math.PI * 2) / qtd;
    const offsetAng = -Math.PI / 2 + (anel % 2 === 0 ? passoAng * 0.5 : 0);

    const anelAtual = [];
    for (let i = 0; i < qtd; i++) {
      const ang = offsetAng + i * passoAng;
      let norm = (ang + Math.PI / 2) % (Math.PI * 2);
      if (norm < 0) norm += Math.PI * 2;
      const setor = Math.floor((norm / (Math.PI * 2)) * RAMOS_ORDEM.length) % RAMOS_ORDEM.length;
      const ramo = RAMOS_ORDEM[setor];

      let melhorPai = anelAnterior[0];
      let melhorDiff = Infinity;
      for (const cand of anelAnterior) {
        let diff = Math.abs(ang - cand.ang);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;
        if (diff < melhorDiff) {
          melhorDiff = diff;
          melhorPai = cand;
        }
      }

      const pais = [melhorPai.no.id];
      const ehMaravilha = (anel % 5 === 0) && (i % Math.max(1, Math.floor(qtd / 8)) === 0);
      const ehMaior = !ehMaravilha && (anel % 3 === 0 || i % 7 === 0);
      let tier = ehMaravilha ? "maravilha" : (ehMaior ? "maior" : "menor");

      const custoBase = 1 + Math.floor((anel - 1) / 10);
      let custo = custoBase + (ehMaravilha ? 3 : (ehMaior ? 1 : 0));

      const jitter = ehMaravilha ? 0 : (rng() - 0.5) * 14;
      const x = Math.round(Math.cos(ang) * (raio + jitter));
      const y = Math.round(Math.sin(ang) * (raio + jitter));

      let id = `n_${anel}_${i}`;
      let info = efeitoDoRamo(ramo, anel, tier, rng);
      let especial = null;
      let reqOutrosUpgrades = 0;
      let reqRamosDistintos = 0;
      let reqForaAbsorcao = 0;

      // Marcos fixos de Habilidades, Armas e Desbloqueio de Sistemas Secundários!
      if (!colocouCorte && anel === 2 && ramo === "combate") {
        colocouCorte = true;
        id = "skill_corte_duplo";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Corte Duplo [1]",
          efeito: { liberaSkillCorte: true, atkBase: 0.5 },
          desc: "Habilidade Ativa [1]: desbloqueia Corte Duplo (2 golpes velozes de 1,8× ATQ). +0,5 ATQ base."
        };
      } else if (!colocouPassoVeloz && anel === 2 && ramo === "tempo") {
        colocouPassoVeloz = true;
        id = "skill_passo_veloz";
        tier = "maravilha";
        custo = 1;
        info = {
          nome: "Passos do Vento",
          efeito: { velAdd: 65 },
          desc: "Velocidade de Movimento +65. Essencial para vencer a lentidão inicial!"
        };
      } else if (!colocouArmaSword && anel === 2 && ramo === "forja") {
        colocouArmaSword = true;
        id = "forja_espadas";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Forja de Espadas",
          efeito: { liberaArmaSword: true, atkBase: 1.0 },
          desc: "Libera o craft de todas as Espadas na Forja do Ferreiro. +1,0 ATQ base."
        };
      } else if (!colocouArmaStaff && anel === 2 && ramo === "alquimia") {
        colocouArmaStaff = true;
        id = "arte_cajados";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Rito dos Cajados",
          efeito: { liberaArmaStaff: true, atkBase: 0.8, potenciaPocao: 0.05 },
          desc: "Libera o craft de todos os Cajados na Carpintaria. +0,8 ATQ base e +5% potência em poções."
        };
      } else if (!colocouPets && anel === 2 && ramo === "reliquia") {
        colocouPets = true;
        id = "sistema_pets";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Companhia Fiel (Pets)",
          efeito: { liberaPets: true, raioColeta: 25 },
          desc: "Sistema Desbloqueado: libera adotar e evoluir Mascotes na aba Pets + 25 de coleta."
        };
      } else if (!colocouEscudo && anel === 3 && ramo === "corpo") {
        colocouEscudo = true;
        id = "skill_escudo_luz";
        tier = "maravilha";
        custo = 3;
        info = {
          nome: "Escudo de Luz [3]",
          efeito: { liberaSkillEscudo: true, hpBase: 2.5, defBase: 0.5 },
          desc: "Habilidade Ativa [3]: desbloqueia Escudo de Luz (invulnerável 3,0s e cura 15% HP). +2,5 HP e +0,5 DEF."
        };
      } else if (!colocouBola && anel === 3 && ramo === "alquimia") {
        colocouBola = true;
        id = "skill_bola_energia";
        tier = "maravilha";
        custo = 3;
        info = {
          nome: "Bola de Energia [2]",
          efeito: { liberaSkillBola: true, atkBase: 0.4, potenciaPocao: 0.06 },
          desc: "Habilidade Ativa [2]: desbloqueia Bola de Energia (orbe perfurante de 2,6× ATQ). +0,4 ATQ e +6% poções."
        };
      } else if (!colocouArmaDagger && anel === 3 && ramo === "forja") {
        colocouArmaDagger = true;
        id = "forja_adagas";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Lâminas Ocultas (Adagas)",
          efeito: { liberaArmaDagger: true, critChance: 0.03 },
          desc: "Libera o craft de Adagas na Forja do Ferreiro. +3% de chance de acerto crítico."
        };
      } else if (!colocouArmaBow && anel === 3 && ramo === "marcenaria") {
        colocouArmaBow = true;
        id = "arte_arcos";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Arte dos Arcos",
          efeito: { liberaArmaBow: true, critChance: 0.03 },
          desc: "Libera o craft de Arcos na Bancada de Marcenaria. +3% de chance de acerto crítico."
        };
      } else if (!colocouPortalExp && anel === 3 && ramo === "tempo") {
        colocouPortalExp = true;
        id = "sistema_portal_expedicao";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Portal da Expedição",
          efeito: { liberaPortalExpedicao: true, velAdd: 25 },
          desc: "Sistema Desbloqueado: libera selecionar exatamente quais portais e pactos aparecem na estrada antes de sair da Vila! +25 Vel."
        };
      } else if (!colocouReliquias && anel === 3 && ramo === "reliquia") {
        colocouReliquias = true;
        id = "sistema_reliquias";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Santuário de Relíquias",
          efeito: { liberaReliquias: true, bonusXp: 0.10 },
          desc: "Sistema Desbloqueado: libera Relíquias automáticas em Santuários, Elites e marcos de abate sem pausar o combate! +10% XP."
        };
      } else if (!colocouImpulsoTemp && anel === 4 && ramo === "tempo") {
        colocouImpulsoTemp = true;
        id = "skill_impulso_temporal";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Aceleração Temporal",
          efeito: { velAdd: 120, bonusXp: 0.08 },
          desc: "Movimento acelerado: +120 de velocidade de movimento e +8% XP por abate."
        };
      } else if (!colocouArmaAxe && anel === 4 && ramo === "combate") {
        colocouArmaAxe = true;
        id = "forja_machados";
        tier = "maravilha";
        custo = 3;
        info = {
          nome: "Maestria em Machados",
          efeito: { liberaArmaAxe: true, atkBase: 1.8 },
          desc: "Libera o craft de Machados na Forja do Ferreiro. +1,8 ATQ base."
        };
      } else if (!colocouEncanto && anel === 4 && ramo === "forja") {
        colocouEncanto = true;
        id = "sistema_encantamento";
        tier = "maravilha";
        custo = 3;
        info = {
          nome: "Runas de Encanto",
          efeito: { liberaEncanto: true, bonusCraftForja: 0.08 },
          desc: "Sistema Desbloqueado: libera Encantar equipamentos no Baú com efeitos elementais. +8% status forjados."
        };
      } else if (!colocouAltar && anel === 4 && ramo === "reliquia") {
        colocouAltar = true;
        id = "sistema_ascensao";
        tier = "maravilha";
        custo = 3;
        info = {
          nome: "Altar da Ascensão",
          efeito: { liberaAltar: true, bonusEssencia: 0.12 },
          desc: "Sistema Desbloqueado: libera realizar Ascensões Ouroboros no Altar e ganhar Cristais multiplicadores. +12% Essência."
        };
      } else if (!colocouFusaoItens && anel === 7 && ramo === "forja") {
        colocouFusaoItens = true;
        id = "sistema_fusao_itens";
        tier = "maravilha";
        custo = 3;
        info = {
          nome: "Forja da Fusão",
          efeito: { liberaFusaoItens: true, chanceFusaoItemAdd: 0.0005, bonusFusaoItem: 0.05 },
          desc: "Sistema Desbloqueado: libera a Fusão de Itens na aba Fusão do Baú! Chance inicial baixíssima (0,10%) — treine Forja e Marcenaria na Árvore para chegar a 100%!"
        };
      } else if (!colocouRouboHab && anel === 10 && i === 0) {
        colocouRouboHab = true;
        id = "roubar_habilidades";
        tier = "maravilha";
        custo = 4;
        especial = "decimo_upgrade";
        reqOutrosUpgrades = 9;
        reqRamosDistintos = 4;
        reqForaAbsorcao = 6;
        info = {
          nome: "Roubar Habilidades",
          efeito: { desbloqueiaRouboHab: true, danoSkillMonstro: 0.18 },
          desc: "10º Upgrade: ao abater qualquer monstro, dá chance de roubar a habilidade dele para usar no slot [4]. Requer 4 ramos distintos e 6 nós fora de Absorção! Treine Absorção até atingir 100%!"
        };
      } else if (!colocouFusaoHabs && anel === 12 && ramo === "absorcao") {
        colocouFusaoHabs = true;
        id = "sistema_fusao_habilidades";
        tier = "maravilha";
        custo = 5;
        info = {
          nome: "Fusão de Habilidades",
          efeito: { liberaFusaoHabilidades: true, chanceFusaoHabAdd: 0.0003, rouboHabMult: 1.5 },
          desc: "Sistema Desbloqueado: libera fundir 2 Habilidades de Monstro roubadas na aba Fusão! Chance inicial baixíssima (0,05%) — treine Absorção/Alquimia na Árvore até 100%! (+50% mult. de Roubo Hab.)"
        };
      }

      const no = registrar({
        id,
        nome: info.nome,
        ramo,
        anel,
        tier,
        custo,
        x, y,
        pais,
        especial,
        reqOutrosUpgrades,
        reqRamosDistintos,
        reqForaAbsorcao,
        efeito: info.efeito,
        desc: info.desc
      });
      anelAtual.push({ no, ang });
    }

    if (anel % 4 === 0 && anelAtual.length >= 16) {
      for (let i = 0; i < anelAtual.length; i += 3) {
        const a = anelAtual[i].no;
        const b = anelAtual[(i + 1) % anelAtual.length].no;
        if (a.ramo === b.ramo && !b.pais.includes(a.id)) {
          b.pais.push(a.id);
        }
      }
    }

    anelAnterior = anelAtual;
    anel++;
  }

  function consultarArea(minX, minY, maxX, maxY) {
    const cx0 = Math.floor(minX / CELL_SIZE);
    const cy0 = Math.floor(minY / CELL_SIZE);
    const cx1 = Math.floor(maxX / CELL_SIZE);
    const cy1 = Math.floor(maxY / CELL_SIZE);
    const out = [];
    for (let cy = cy0; cy <= cy1; cy++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const bucket = grade.get(cx + "," + cy);
        if (bucket) {
          for (let i = 0; i < bucket.length; i++) out.push(bucket[i]);
        }
      }
    }
    return out;
  }

  function encontrarNo(wx, wy, raioMax = 52) {
    const lista = consultarArea(wx - raioMax, wy - raioMax, wx + raioMax, wy + raioMax);
    let escolhido = null;
    let melhor = raioMax;
    for (let i = 0; i < lista.length; i++) {
      const no = lista[i];
      const d = Math.hypot(wx - no.x, wy - no.y);
      if (d <= melhor) {
        melhor = d;
        escolhido = no;
      }
    }
    return escolhido;
  }

  return {
    nos,
    total: nos.length,
    porId,
    consultarArea,
    encontrarNo
  };
}

export function requisitosExtrasNo(no, arvore, idsDesbloqueados) {
  const motivos = [];
  if (!no) return { ok: false, motivos };

  if (no.reqOutrosUpgrades) {
    const upgrades = Math.max(0, idsDesbloqueados.length - 1);
    if (upgrades < no.reqOutrosUpgrades) {
      motivos.push(`Upgrades: ${upgrades}/${no.reqOutrosUpgrades}`);
    }
  }
  if (no.reqRamosDistintos) {
    const ramos = new Set();
    for (let i = 0; i < idsDesbloqueados.length; i++) {
      const item = arvore.porId.get(idsDesbloqueados[i]);
      if (item && item.ramo && item.ramo !== "nucleo") ramos.add(item.ramo);
    }
    if (ramos.size < no.reqRamosDistintos) {
      motivos.push(`Ramos distintos: ${ramos.size}/${no.reqRamosDistintos}`);
    }
  }
  if (no.reqForaAbsorcao) {
    let fora = 0;
    for (let i = 0; i < idsDesbloqueados.length; i++) {
      const item = arvore.porId.get(idsDesbloqueados[i]);
      if (item && item.ramo && item.ramo !== "nucleo" && item.ramo !== "absorcao") fora++;
    }
    if (fora < no.reqForaAbsorcao) {
      motivos.push(`Nós em outros ramos: ${fora}/${no.reqForaAbsorcao}`);
    }
  }
  return { ok: motivos.length === 0, motivos };
}

export function calcularEfeitosArvore(arvore, idsDesbloqueados) {
  const eff = {
    desbloqueiaRoubo: false,
    desbloqueiaRouboHab: false,
    liberaSkillCorte: false,
    liberaSkillBola: false,
    liberaSkillEscudo: false,
    liberaArmaSword: false,
    liberaArmaStaff: false,
    liberaArmaDagger: false,
    liberaArmaAxe: false,
    liberaArmaBow: false,
    liberaPortalExpedicao: false,
    liberaReliquias: false,
    liberaPets: false,
    liberaEncanto: false,
    liberaAltar: false,
    liberaFusaoItens: false,
    liberaFusaoHabilidades: false,
    rouboSomaPct: 0,
    rouboMult: 1,
    rouboHabAdd: 0,
    rouboHabMult: 1,
    chanceFusaoItemAdd: 0,
    fusaoItemMult: 1,
    bonusFusaoItem: 0,
    chanceFusaoHabAdd: 0,
    fusaoHabMult: 1,
    bonusEssencia: 0,
    bonusXp: 0,
    danoSkillMonstro: 0,
    ecoInimigoBonus: 0,
    invulnAdd: 0,
    velAdd: 0,
    ancoraExtra: 0,
    bonusPontoChance: 0,
    hpBase: 0,
    hpPct: 0,
    atkBase: 0,
    atkPct: 0,
    defBase: 0,
    defPct: 0,
    poderDivinoMult: 1,
    critChance: 0,
    critMult: 0,
    freqLoot: 0,
    raioColeta: 0,
    pctSalvarLoop: 0,
    chanceReembolsoCraft: 0,
    qteZonaForja: 0,
    qteLentoForja: 0,
    bonusCraftForja: 0,
    chancePerfeitoForja: 0,
    qteZonaMarcenaria: 0,
    qteLentoMarcenaria: 0,
    bonusCraftMarcenaria: 0,
    chancePerfeitoMarcenaria: 0,
    qteZonaAlquimia: 0,
    qteLentoAlquimia: 0,
    potenciaPocao: 0,
    chanceDobroAlquimia: 0,
    chancePerfeitoAlquimia: 0
  };

  for (let i = 0; i < idsDesbloqueados.length; i++) {
    const no = arvore.porId.get(idsDesbloqueados[i]);
    if (!no || !no.efeito) continue;
    const e = no.efeito;
    if (e.desbloqueiaRoubo) eff.desbloqueiaRoubo = true;
    if (e.desbloqueiaRouboHab) eff.desbloqueiaRouboHab = true;
    if (e.liberaSkillCorte) eff.liberaSkillCorte = true;
    if (e.liberaSkillBola) eff.liberaSkillBola = true;
    if (e.liberaSkillEscudo) eff.liberaSkillEscudo = true;
    if (e.liberaArmaSword) eff.liberaArmaSword = true;
    if (e.liberaArmaStaff) eff.liberaArmaStaff = true;
    if (e.liberaArmaDagger) eff.liberaArmaDagger = true;
    if (e.liberaArmaAxe) eff.liberaArmaAxe = true;
    if (e.liberaArmaBow) eff.liberaArmaBow = true;
    if (e.liberaPortalExpedicao) eff.liberaPortalExpedicao = true;
    if (e.liberaReliquias) eff.liberaReliquias = true;
    if (e.liberaPets) eff.liberaPets = true;
    if (e.liberaEncanto) eff.liberaEncanto = true;
    if (e.liberaAltar) eff.liberaAltar = true;
    if (e.liberaFusaoItens) eff.liberaFusaoItens = true;
    if (e.liberaFusaoHabilidades) eff.liberaFusaoHabilidades = true;
    if (e.rouboSomaPct) eff.rouboSomaPct += e.rouboSomaPct;
    if (e.rouboMult) eff.rouboMult *= e.rouboMult;
    if (e.rouboHabAdd) eff.rouboHabAdd += e.rouboHabAdd;
    if (e.rouboHabMult) eff.rouboHabMult *= e.rouboHabMult;
    if (e.chanceFusaoItemAdd) eff.chanceFusaoItemAdd += e.chanceFusaoItemAdd;
    if (e.fusaoItemMult) eff.fusaoItemMult *= e.fusaoItemMult;
    if (e.bonusFusaoItem) eff.bonusFusaoItem += e.bonusFusaoItem;
    if (e.chanceFusaoHabAdd) eff.chanceFusaoHabAdd += e.chanceFusaoHabAdd;
    if (e.fusaoHabMult) eff.fusaoHabMult *= e.fusaoHabMult;
    if (e.bonusEssencia) eff.bonusEssencia += e.bonusEssencia;
    if (e.bonusXp) eff.bonusXp += e.bonusXp;
    if (e.danoSkillMonstro) eff.danoSkillMonstro += e.danoSkillMonstro;
    if (e.ecoInimigoBonus) eff.ecoInimigoBonus += e.ecoInimigoBonus;
    if (e.invulnAdd) eff.invulnAdd += e.invulnAdd;
    if (e.velAdd) eff.velAdd += e.velAdd;
    if (e.ancoraExtra) eff.ancoraExtra += e.ancoraExtra;
    if (e.bonusPontoChance) eff.bonusPontoChance += e.bonusPontoChance;
    if (e.hpBase) eff.hpBase += e.hpBase;
    if (e.hpPct) eff.hpPct += e.hpPct;
    if (e.atkBase) eff.atkBase += e.atkBase;
    if (e.atkPct) eff.atkPct += e.atkPct;
    if (e.defBase) eff.defBase += e.defBase;
    if (e.defPct) eff.defPct += e.defPct;
    if (e.poderDivinoMult) eff.poderDivinoMult *= e.poderDivinoMult;
    if (e.critChance) eff.critChance += e.critChance;
    if (e.critMult) eff.critMult += e.critMult;
    if (e.freqLoot) eff.freqLoot += e.freqLoot;
    if (e.raioColeta) eff.raioColeta += e.raioColeta;
    if (e.pctSalvarLoop) eff.pctSalvarLoop += e.pctSalvarLoop;
    if (e.chanceReembolsoCraft) eff.chanceReembolsoCraft += e.chanceReembolsoCraft;
    if (e.qteZonaForja) eff.qteZonaForja += e.qteZonaForja;
    if (e.qteLentoForja) eff.qteLentoForja += e.qteLentoForja;
    if (e.bonusCraftForja) eff.bonusCraftForja += e.bonusCraftForja;
    if (e.chancePerfeitoForja) eff.chancePerfeitoForja += e.chancePerfeitoForja;
    if (e.qteZonaMarcenaria) eff.qteZonaMarcenaria += e.qteZonaMarcenaria;
    if (e.qteLentoMarcenaria) eff.qteLentoMarcenaria += e.qteLentoMarcenaria;
    if (e.bonusCraftMarcenaria) eff.bonusCraftMarcenaria += e.bonusCraftMarcenaria;
    if (e.chancePerfeitoMarcenaria) eff.chancePerfeitoMarcenaria += e.chancePerfeitoMarcenaria;
    if (e.qteZonaAlquimia) eff.qteZonaAlquimia += e.qteZonaAlquimia;
    if (e.qteLentoAlquimia) eff.qteLentoAlquimia += e.qteLentoAlquimia;
    if (e.potenciaPocao) eff.potenciaPocao += e.potenciaPocao;
    if (e.chanceDobroAlquimia) eff.chanceDobroAlquimia += e.chanceDobroAlquimia;
    if (e.chancePerfeitoAlquimia) eff.chancePerfeitoAlquimia += e.chancePerfeitoAlquimia;
  }

  return eff;
}

// ===== AUTO-UPGRADE INTELIGENTE DA ÁRVORE =====
// Permite upar qualquer ramo escolhido (ou "todos") com 1 clique respeitando conexões e custos.
export function autoComprarArvore(arvore, progresso, ramoAlvo = "todos", maxCompras = 999) {
  const temSet = new Set(progresso.nosDesbloqueados || []);
  if (!temSet.has("loop_temporal")) temSet.add("loop_temporal");

  // Mapa rápido de filhos para varredura O(fronteira) em vez de varrer 10.000 nós por iteração!
  if (!arvore._filhosPorId) {
    const mapa = new Map();
    for (const no of arvore.nos) {
      for (const pid of no.pais) {
        let arr = mapa.get(pid);
        if (!arr) { arr = []; mapa.set(pid, arr); }
        arr.push(no);
      }
    }
    arvore._filhosPorId = mapa;
  }

  const comprados = [];
  let pontosGastos = 0;

  while (comprados.length < maxCompras && (progresso.pontosLoop || 0) > 0) {
    const candidatos = [];
    for (const uid of temSet) {
      const filhos = arvore._filhosPorId.get(uid);
      if (!filhos) continue;
      for (const f of filhos) {
        if (temSet.has(f.id)) continue;
        if (f.custo > progresso.pontosLoop) continue;
        if (!requisitosExtrasNo(f, arvore, progresso.nosDesbloqueados).ok) continue;
        candidatos.push(f);
      }
    }
    if (candidatos.length === 0) break;

    let escolhidos = candidatos;
    if (ramoAlvo && ramoAlvo !== "todos") {
      const doRamo = candidatos.filter(n => n.ramo === ramoAlvo);
      if (doRamo.length > 0) {
        escolhidos = doRamo;
      } else {
        // Se nenhum nó direto do ramo escolhido está disponível ainda, para em vez de gastar em outros ramos
        break;
      }
    }

    // Prioridade: marcos de sistema/maravilha baratos primeiro, depois menor anel, depois menor custo
    escolhidos.sort((a, b) => {
      const aSis = (a.efeito?.liberaPortalExpedicao || a.efeito?.liberaReliquias || a.efeito?.liberaPets || a.efeito?.liberaEncanto || a.efeito?.liberaAltar || a.efeito?.liberaFusaoItens || a.efeito?.liberaFusaoHabilidades || a.efeito?.desbloqueiaRoubo || a.efeito?.desbloqueiaRouboHab || a.efeito?.liberaSkillCorte || a.efeito?.liberaSkillBola || a.efeito?.liberaSkillEscudo) ? 0 : 1;
      const bSis = (b.efeito?.liberaPortalExpedicao || b.efeito?.liberaReliquias || b.efeito?.liberaPets || b.efeito?.liberaEncanto || b.efeito?.liberaAltar || b.efeito?.liberaFusaoItens || b.efeito?.liberaFusaoHabilidades || b.efeito?.desbloqueiaRoubo || b.efeito?.desbloqueiaRouboHab || b.efeito?.liberaSkillCorte || b.efeito?.liberaSkillBola || b.efeito?.liberaSkillEscudo) ? 0 : 1;
      if (aSis !== bSis) return aSis - bSis;
      if (a.anel !== b.anel) return a.anel - b.anel;
      return a.custo - b.custo;
    });

    const alvo = escolhidos[0];
    progresso.pontosLoop -= alvo.custo;
    progresso.nosDesbloqueados.push(alvo.id);
    temSet.add(alvo.id);
    comprados.push(alvo);
    pontosGastos += alvo.custo;
  }

  return { comprados, pontosGastos, ultimoNo: comprados[comprados.length - 1] || null };
}
