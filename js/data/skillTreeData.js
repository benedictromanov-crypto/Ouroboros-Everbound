// ===== ÁRVORE DE HABILIDADES DO OUROBOROS — 10.000 NÓDULOS =====
// Geração 100% determinística em anéis concêntricos com Spatial Hash (60 FPS mesmo com 10.000 nós).
// Núcleo central: `loop_temporal` (já liberado).
// 1º upgrade conectado ao núcleo: `roubar_status` (custa 1 ponto -> rouba 0,0001% dos status).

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

function efeitoDoRamo(ramo, anel, tier, rng) {
  const grande = tier === "maior";
  const maravilha = tier === "maravilha";
  const mult = maravilha ? 4.5 : (grande ? 2.2 : 1.0);
  const escalaAnel = 1 + anel * 0.045;

  switch (ramo) {
    case "absorcao": {
      if (maravilha) {
        if (anel >= 11) {
          return {
            nome: `Sifão Ouroboros ${anel}`,
            efeito: {
              rouboMult: +(1 + 0.08 * mult).toFixed(3),
              rouboHabMult: +(1 + 0.14 * mult).toFixed(3),
              danoSkillMonstro: 0.14
            },
            desc: `Multiplica Roubo de Status (+${(8 * mult).toFixed(0)}%), chance de Roubar Habilidade (+${(14 * mult).toFixed(0)}%) e +14% dano de habilidades roubadas.`
          };
        }
        return {
          nome: `Sifão Ouroboros ${anel}`,
          efeito: { rouboMult: +(1 + 0.08 * mult).toFixed(3), bonusEssencia: 0.12 },
          desc: `Multiplica o Roubo de Status em +${(8 * mult).toFixed(0)}% e concede +12% Essência por abate.`
        };
      }
      if (grande) {
        if (anel >= 11 && rng() < 0.65) {
          const add = +(0.0000018 * Math.min(3.0, escalaAnel * 0.7)).toFixed(7);
          return {
            nome: `Mimetismo Sombrio ${anel}`,
            efeito: { rouboHabAdd: add, rouboHabMult: 1.28 },
            desc: `Chance base de Roubar Habilidade +${(add * 100).toFixed(5).replace(".", ",")}% e ×1,28 multiplicador de captura.`
          };
        }
        return {
          nome: `Fome Profunda ${anel}`,
          efeito: { ecoInimigoBonus: 0.04, bonusEssencia: 0.06 },
          desc: "Ao morrer para um inimigo já enfrentado, rouba +4% extra e concede +6% Essência por abate."
        };
      }
      const v = +(0.015 * mult * Math.min(2.2, escalaAnel * 0.65)).toFixed(3);
      if (anel >= 11) {
        const habAdd = +(0.0000003 * Math.min(2.6, escalaAnel * 0.7)).toFixed(7);
        return {
          nome: `Absorção Mimética`,
          efeito: { rouboSomaPct: v, rouboHabAdd: habAdd },
          desc: `+${(v * 100).toFixed(1)}% Roubo de Status e +${(habAdd * 100).toFixed(5).replace(".", ",")}% chance base de Roubar Habilidade.`
        };
      }
      return {
        nome: `Absorção Menor`,
        efeito: { rouboSomaPct: v },
        desc: `+${(v * 100).toFixed(1)}% de eficiência no Roubo de Status.`
      };
    }
    case "tempo": {
      if (maravilha) return {
        nome: `Âncora Eterna ${anel}`,
        efeito: { ancoraExtra: 1, invulnAdd: 0.08, bonusEssencia: 0.16, bonusXp: 0.14 },
        desc: "+1 uso de Âncora do Instante (sobrevive com 1 HP), +0,08s invulnerável, +16% Essência e +14% XP por abate."
      };
      if (grande && rng() < 0.55) return {
        nome: `Memória do Loop ${anel}`,
        efeito: { bonusPontoChance: 0.05, bonusEssencia: 0.09, bonusXp: 0.08 },
        desc: "+5% chance de +1 Ponto extra no Loop, +9% Essência e +8% XP por abate."
      };
      if (rng() < 0.5) {
        const v = +(0.02 * mult).toFixed(3);
        return {
          nome: `Reflexo Temporal`,
          efeito: { invulnAdd: v },
          desc: `+${v.toFixed(2).replace(".", ",")}s de invulnerabilidade após levar dano.`
        };
      }
      const vel = +(8.0 * mult).toFixed(1);
      return {
        nome: `Passo do Tempo`,
        efeito: { velAdd: vel },
        desc: `+${vel.toFixed(1).replace(".", ",")} de velocidade de movimento.`
      };
    }
    case "forja": {
      if (maravilha) return {
        nome: `Mestre da Bigorna ${anel}`,
        efeito: { qteZonaForja: 0.04, bonusCraftForja: 0.07, chancePerfeitoForja: 0.03, danoSkillMonstro: 0.10 },
        desc: "Forja: +4% zona perfeita, +7% status em armas/armaduras, +3% Perfeito e +10% dano em skills roubadas."
      };
      const roll = rng();
      if (roll < 0.36) return {
        nome: grande ? `Olho de Ferreiro` : `Foco na Bigorna`,
        efeito: { qteZonaForja: +(0.012 * mult).toFixed(3) },
        desc: `Forja: +${(1.2 * mult).toFixed(1)}% tamanho da zona de acerto no QTE.`
      };
      if (roll < 0.68) return {
        nome: grande ? `Martelo Leve` : `Ritmo de Forja`,
        efeito: { qteLentoForja: +(0.01 * mult).toFixed(3) },
        desc: `Forja: cursor do QTE ${(1.0 * mult).toFixed(1)}% mais lento e fácil.`
      };
      return {
        nome: grande ? `Têmpera Fina` : `Liga Firme`,
        efeito: { bonusCraftForja: +(0.016 * mult).toFixed(3) },
        desc: `Forja: +${(1.6 * mult).toFixed(1)}% nos status de itens forjados.`
      };
    }
    case "combate": {
      if (maravilha) return {
        nome: `Lâmina do Infinito ${anel}`,
        efeito: { atkBase: +(0.9 * mult).toFixed(2), critChance: 0.018, critMult: 0.08, danoSkillMonstro: 0.18, bonusXp: 0.10 },
        desc: `+${(0.9 * mult).toFixed(1).replace(".", ",")} ATQ base, +1,8% crítico, +8% dano crítico, +18% dano em skills roubadas e +10% XP.`
      };
      const roll = rng();
      if (roll < 0.52) {
        const atk = +(0.15 * mult * Math.min(2.8, escalaAnel * 0.72)).toFixed(2);
        return {
          nome: grande ? `Punho Afiado` : `Golpe Firme`,
          efeito: { atkBase: atk },
          desc: `+${atk.toFixed(2).replace(".", ",")} de ATQ base.`
        };
      }
      if (roll < 0.78) {
        return {
          nome: grande ? `Olhar Preciso` : `Precisão`,
          efeito: { critChance: +(0.003 * mult).toFixed(4) },
          desc: `+${(0.3 * mult).toFixed(2).replace(".", ",")}% de chance de acerto crítico.`
        };
      }
      const dsm = +(0.022 * mult).toFixed(3);
      return {
        nome: grande ? `Instinto Selvagem` : `Fúria Mimética`,
        efeito: { danoSkillMonstro: dsm, bonusEssencia: grande ? 0.05 : 0.02, bonusXp: grande ? 0.06 : 0.03 },
        desc: `+${(dsm * 100).toFixed(1)}% dano em habilidades de monstros, +${grande ? 5 : 2}% Essência e +${grande ? 6 : 3}% XP.`
      };
    }
    case "corpo": {
      if (maravilha) return {
        nome: `Corpo Imortal ${anel}`,
        efeito: { hpBase: +(2.8 * mult).toFixed(1), defBase: +(0.9 * mult).toFixed(2), hpPct: 0.025, bonusXp: 0.10 },
        desc: `+${(2.8 * mult).toFixed(1).replace(".", ",")} HP base, +${(0.9 * mult).toFixed(2).replace(".", ",")} DEF, +2,5% HP máx. e +10% XP.`
      };
      if (rng() < 0.62) {
        const hp = +(0.58 * mult * Math.min(2.8, escalaAnel * 0.72)).toFixed(2);
        return {
          nome: grande ? `Vigor Ouroboros` : `Casca Resistente`,
          efeito: { hpBase: hp },
          desc: `+${hp.toFixed(2).replace(".", ",")} de HP máximo base.`
        };
      }
      const def = +(0.17 * mult * Math.min(2.5, escalaAnel * 0.68)).toFixed(2);
      return {
        nome: grande ? `Pele Férrea` : `Postura Firme`,
        efeito: { defBase: def },
        desc: `+${def.toFixed(2).replace(".", ",")} de DEF base.`
      };
    }
    case "marcenaria": {
      if (maravilha) return {
        nome: `Mestre Carpinteiro ${anel}`,
        efeito: { qteZonaMarcenaria: 0.04, bonusCraftMarcenaria: 0.07, chancePerfeitoMarcenaria: 0.03, bonusEssencia: 0.08 },
        desc: "Marcenaria: +4% zona de corte, +7% status em equipamentos de madeira, +3% Perfeito e +8% Essência."
      };
      const roll = rng();
      if (roll < 0.36) return {
        nome: grande ? `Corte Exato` : `Lâmina Firme`,
        efeito: { qteZonaMarcenaria: +(0.012 * mult).toFixed(3) },
        desc: `Marcenaria: +${(1.2 * mult).toFixed(1)}% zona perfeita no QTE.`
      };
      if (roll < 0.68) return {
        nome: grande ? `Mão Serena` : `Talho Calmo`,
        efeito: { qteLentoMarcenaria: +(0.01 * mult).toFixed(3) },
        desc: `Marcenaria: anel de corte ${(1.0 * mult).toFixed(1)}% mais lento.`
      };
      return {
        nome: grande ? `Encaixe Nobre` : `Veio Forte`,
        efeito: { bonusCraftMarcenaria: +(0.016 * mult).toFixed(3) },
        desc: `Marcenaria: +${(1.6 * mult).toFixed(1)}% nos status de equipamentos de madeira.`
      };
    }
    case "alquimia": {
      if (maravilha) {
        if (anel >= 8) {
          return {
            nome: `Elixir Primordial ${anel}`,
            efeito: { qteZonaAlquimia: 0.04, potenciaPocao: 0.09, chanceDobroAlquimia: 0.05, rouboHabMult: 1.18 },
            desc: "Alquimia: +4% zona estável, +9% potência de poções, +5% craft duplo e ×1,18 chance de Roubar Habilidade."
          };
        }
        return {
          nome: `Elixir Primordial ${anel}`,
          efeito: { qteZonaAlquimia: 0.04, potenciaPocao: 0.09, chanceDobroAlquimia: 0.05 },
          desc: "Alquimia: +4% zona estável, +9% potência de poções e +5% chance de craft duplo."
        };
      }
      const roll = rng();
      if (roll < 0.34) return {
        nome: grande ? `Chama Controlada` : `Fogo Brando`,
        efeito: { qteZonaAlquimia: +(0.012 * mult).toFixed(3) },
        desc: `Alquimia: +${(1.2 * mult).toFixed(1)}% zona estável no Caldeirão.`
      };
      if (roll < 0.68) return {
        nome: grande ? `Essência Pura` : `Mistura Clara`,
        efeito: { potenciaPocao: +(0.022 * mult).toFixed(3) },
        desc: `Alquimia: poções e buffs ${(2.2 * mult).toFixed(1)}% mais fortes.`
      };
      return {
        nome: grande ? `Gota Extra` : `Destilação`,
        efeito: { chanceDobroAlquimia: +(0.008 * mult).toFixed(4) },
        desc: `Alquimia: +${(0.8 * mult).toFixed(2).replace(".", ",")}% chance de criar 2 unidades.`
      };
    }
    case "reliquia":
    default: {
      if (maravilha) {
        if (anel >= 8) {
          return {
            nome: `Pacto da Vila ${anel}`,
            efeito: { pctSalvarLoop: 0.05, chanceReembolsoCraft: 0.08, raioColeta: 14, rouboHabMult: 1.35, bonusEssencia: 0.12, bonusXp: 0.10 },
            desc: "Salva +5% extra ao morrer, +8% reembolso, ×1,35 Roubar Habilidade, +12% Essência e +10% XP por abate."
          };
        }
        return {
          nome: `Pacto da Vila ${anel}`,
          efeito: { pctSalvarLoop: 0.05, chanceReembolsoCraft: 0.08, raioColeta: 14, bonusEssencia: 0.10, bonusXp: 0.10 },
          desc: "Salva +5% extra ao morrer, +8% reembolso, +14 alcance, +10% Essência e +10% XP."
        };
      }
      const roll = rng();
      if (roll < 0.28) return {
        nome: grande ? `Olho de Relíquias` : `Olhar Atento`,
        efeito: { freqLoot: +(0.02 * mult).toFixed(3) },
        desc: `+${(2.0 * mult).toFixed(1)}% mais frequência de materiais na estrada.`
      };
      if (roll < 0.56) return {
        nome: grande ? `Ímã Dourado` : `Alcance Suave`,
        efeito: { raioColeta: +(3.5 * mult).toFixed(1) },
        desc: `+${(3.5 * mult).toFixed(1).replace(".", ",")} de alcance para coleta automática.`
      };
      if (roll < 0.80 && anel >= 8) {
        const add = +(0.0000004 * Math.min(2.5, escalaAnel * 0.7) * mult).toFixed(7);
        return {
          nome: grande ? `Amuleto do Mimético` : `Estilhaço de Alma`,
          efeito: { rouboHabAdd: add, bonusEssencia: +(0.03 * mult).toFixed(3), bonusXp: +(0.03 * mult).toFixed(3) },
          desc: `+${(add * 100).toFixed(5).replace(".", ",")}% chance base de Roubar Habilidade, +${(3.0 * mult).toFixed(1)}% Essência e XP.`
        };
      }
      return {
        nome: grande ? `Bolso Falso` : `Reserva`,
        efeito: { chanceReembolsoCraft: +(0.015 * mult).toFixed(3), bonusEssencia: 0.03 },
        desc: `+${(1.5 * mult).toFixed(1)}% reembolso em craft Horrível e +3% Essência por abate.`
      };
    }
  }
}

export function gerarArvoreOuroboros() {
  const rng = mulberry32(20261229);
  const nos = [];
  const porId = new Map();
  const grade = new Map(); // spatial hash: "cx,cy" -> [no]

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
    desc: "Núcleo central já liberado. Ao morrer, o tempo retrocede à Vila como se você nunca tivesse saído: perde os itens não guardados e ganha Pontos do Loop. Matar monstros e subir a dificuldade também gera pontos!"
  });

  // 2) Anel 1 (8 portais diretos ao núcleo — o topo `absorcao` É o 1º upgrade `roubar_status`!)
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

  // 3) Anéis 2..N até atingir EXATAMENTE 10.000 nós sem nenhuma sobreposição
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
      // Determina o setor (0..7)
      let norm = (ang + Math.PI / 2) % (Math.PI * 2);
      if (norm < 0) norm += Math.PI * 2;
      const setor = Math.floor((norm / (Math.PI * 2)) * RAMOS_ORDEM.length) % RAMOS_ORDEM.length;
      const ramo = RAMOS_ORDEM[setor];

      // Encontra o pai angularmente mais próximo no anel anterior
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

      // Custo gradual: anéis externos exigem muito mais pontos para equilibrar a dificuldade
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

      // Marcos fixos de Habilidades Ativas, Velocidade, Craft de Armas e o 10º Upgrade
      if (!colocouCorte && anel === 2 && ramo === "combate") {
        colocouCorte = true;
        id = "skill_corte_duplo";
        tier = "maravilha";
        custo = 2;
        info = {
          nome: "Corte Duplo [1]",
          efeito: { liberaSkillCorte: true, atkBase: 0.45 },
          desc: "Habilidade Ativa [1]: desbloqueia Corte Duplo (2 golpes velozes de 1,8× ATQ). +0,45 ATQ base."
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
          efeito: { liberaSkillBola: true, atkBase: 0.35, potenciaPocao: 0.06 },
          desc: "Habilidade Ativa [2]: desbloqueia Bola de Energia (orbe perfurante de 2,6× ATQ). +0,35 ATQ e +6% poções."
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
          efeito: { desbloqueiaRouboHab: true, danoSkillMonstro: 0.15 },
          desc: "10º Upgrade: ao abater qualquer monstro, dá 0,00001% de chance base de roubar a habilidade dele para usar no slot [4]. Requer 4 ramos distintos e 6 nós fora de Absorção!"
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

    // Pontes laterais suaves nos anéis de Maravilha (efeito teia de constelação)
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
    const upgrades = Math.max(0, idsDesbloqueados.length - 1); // exclui loop_temporal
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

// Soma todos os efeitos reais apenas dos nós desbloqueados (O(desbloqueados) — super rápido!).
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
    rouboSomaPct: 0,
    rouboMult: 1,
    rouboHabAdd: 0,
    rouboHabMult: 1,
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
    defBase: 0,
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
    chanceDobroAlquimia: 0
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
    if (e.rouboSomaPct) eff.rouboSomaPct += e.rouboSomaPct;
    if (e.rouboMult) eff.rouboMult *= e.rouboMult;
    if (e.rouboHabAdd) eff.rouboHabAdd += e.rouboHabAdd;
    if (e.rouboHabMult) eff.rouboHabMult *= e.rouboHabMult;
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
    if (e.defBase) eff.defBase += e.defBase;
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
  }

  return eff;
}
