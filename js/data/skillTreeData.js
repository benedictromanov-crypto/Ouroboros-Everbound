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
      if (maravilha) return {
        nome: `Sifão Ouroboros ${anel}`,
        efeito: { rouboMult: 1 + 0.08 * mult },
        desc: `Multiplica o Roubo de Status em +${(8 * mult).toFixed(0)}% para todas as mortes futuras.`
      };
      if (grande) return {
        nome: `Fome Profunda ${anel}`,
        efeito: { ecoInimigoBonus: 0.04 },
        desc: "Quando morrer para um tipo de inimigo já enfrentado, rouba +4% extra."
      };
      const v = +(0.015 * mult * Math.min(2.2, escalaAnel * 0.65)).toFixed(3);
      return {
        nome: `Absorção Menor`,
        efeito: { rouboSomaPct: v },
        desc: `+${(v * 100).toFixed(1)}% de eficiência no Roubo de Status.`
      };
    }
    case "tempo": {
      if (maravilha) return {
        nome: `Âncora Eterna ${anel}`,
        efeito: { ancoraExtra: 1, invulnAdd: 0.08 },
        desc: "Concede +1 uso de Âncora do Instante (sobrevive com 1 HP) e +0,08s invulnerável."
      };
      if (grande && rng() < 0.45) return {
        nome: `Memória do Loop ${anel}`,
        efeito: { bonusPontoChance: 0.04 },
        desc: "+4% de chance de ganhar +1 Ponto do Loop extra ao morrer."
      };
      if (rng() < 0.5) {
        const v = +(0.02 * mult).toFixed(3);
        return {
          nome: `Reflexo Temporal`,
          efeito: { invulnAdd: v },
          desc: `+${v.toFixed(2).replace(".", ",")}s de invulnerabilidade após levar dano.`
        };
      }
      const vel = +(1.5 * mult).toFixed(1);
      return {
        nome: `Passo do Tempo`,
        efeito: { velAdd: vel },
        desc: `+${vel.toFixed(1).replace(".", ",")} de velocidade de movimento.`
      };
    }
    case "forja": {
      if (maravilha) return {
        nome: `Mestre da Bigorna ${anel}`,
        efeito: { qteZonaForja: 0.04, bonusCraftForja: 0.06, chancePerfeitoForja: 0.03 },
        desc: "Forja: +4% zona perfeita, +6% status em armas/armaduras e +3% upgrade automático para Perfeito."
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
        efeito: { bonusCraftForja: +(0.015 * mult).toFixed(3) },
        desc: `Forja: +${(1.5 * mult).toFixed(1)}% nos status de itens forjados.`
      };
    }
    case "combate": {
      if (maravilha) return {
        nome: `Lâmina do Infinito ${anel}`,
        efeito: { atkBase: +(0.8 * mult).toFixed(2), critChance: 0.015, critMult: 0.06 },
        desc: `+${(0.8 * mult).toFixed(1).replace(".", ",")} ATQ base, +1,5% crítico e +6% dano crítico.`
      };
      if (rng() < 0.6) {
        const atk = +(0.12 * mult * Math.min(2.6, escalaAnel * 0.7)).toFixed(2);
        return {
          nome: grande ? `Punho Afiado` : `Golpe Firme`,
          efeito: { atkBase: atk },
          desc: `+${atk.toFixed(2).replace(".", ",")} de ATQ base.`
        };
      }
      return {
        nome: grande ? `Olhar Preciso` : `Precisão`,
        efeito: { critChance: +(0.0025 * mult).toFixed(4) },
        desc: `+${(0.25 * mult).toFixed(2).replace(".", ",")}% de chance de acerto crítico.`
      };
    }
    case "corpo": {
      if (maravilha) return {
        nome: `Corpo Imortal ${anel}`,
        efeito: { hpBase: +(2.4 * mult).toFixed(1), defBase: +(0.8 * mult).toFixed(2), hpPct: 0.02 },
        desc: `+${(2.4 * mult).toFixed(1).replace(".", ",")} HP base, +${(0.8 * mult).toFixed(2).replace(".", ",")} DEF e +2% HP máx.`
      };
      if (rng() < 0.62) {
        const hp = +(0.45 * mult * Math.min(2.6, escalaAnel * 0.7)).toFixed(2);
        return {
          nome: grande ? `Vigor Ouroboros` : `Casca Resistente`,
          efeito: { hpBase: hp },
          desc: `+${hp.toFixed(2).replace(".", ",")} de HP máximo base.`
        };
      }
      const def = +(0.14 * mult * Math.min(2.4, escalaAnel * 0.65)).toFixed(2);
      return {
        nome: grande ? `Pele Férrea` : `Postura Firme`,
        efeito: { defBase: def },
        desc: `+${def.toFixed(2).replace(".", ",")} de DEF base.`
      };
    }
    case "marcenaria": {
      if (maravilha) return {
        nome: `Mestre Carpinteiro ${anel}`,
        efeito: { qteZonaMarcenaria: 0.04, bonusCraftMarcenaria: 0.06, chancePerfeitoMarcenaria: 0.03 },
        desc: "Marcenaria: +4% zona de corte, +6% status em arcos/cajados/escudos e +3% Perfeito."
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
        efeito: { bonusCraftMarcenaria: +(0.015 * mult).toFixed(3) },
        desc: `Marcenaria: +${(1.5 * mult).toFixed(1)}% nos status de equipamentos de madeira.`
      };
    }
    case "alquimia": {
      if (maravilha) return {
        nome: `Elixir Primordial ${anel}`,
        efeito: { qteZonaAlquimia: 0.04, potenciaPocao: 0.08, chanceDobroAlquimia: 0.05 },
        desc: "Alquimia: +4% zona estável, +8% potência de poções e +5% chance de craft duplo."
      };
      const roll = rng();
      if (roll < 0.36) return {
        nome: grande ? `Chama Controlada` : `Fogo Brando`,
        efeito: { qteZonaAlquimia: +(0.012 * mult).toFixed(3) },
        desc: `Alquimia: +${(1.2 * mult).toFixed(1)}% zona estável no Caldeirão.`
      };
      if (roll < 0.68) return {
        nome: grande ? `Essência Pura` : `Mistura Clara`,
        efeito: { potenciaPocao: +(0.02 * mult).toFixed(3) },
        desc: `Alquimia: poções e buffs ${(2.0 * mult).toFixed(1)}% mais fortes.`
      };
      return {
        nome: grande ? `Gota Extra` : `Destilação`,
        efeito: { chanceDobroAlquimia: +(0.008 * mult).toFixed(4) },
        desc: `Alquimia: +${(0.8 * mult).toFixed(2).replace(".", ",")}% chance de criar 2 unidades.`
      };
    }
    case "reliquia":
    default: {
      if (maravilha) return {
        nome: `Pacto da Vila ${anel}`,
        efeito: { pctSalvarLoop: 0.05, chanceReembolsoCraft: 0.08, raioColeta: 14 },
        desc: "Salva +5% extra da mochila ao morrer, +8% reembolso em craft Horrível e +14 alcance de coleta."
      };
      const roll = rng();
      if (roll < 0.35) return {
        nome: grande ? `Olho de Relíquias` : `Olhar Atento`,
        efeito: { freqLoot: +(0.02 * mult).toFixed(3) },
        desc: `+${(2.0 * mult).toFixed(1)}% mais frequência de materiais na estrada.`
      };
      if (roll < 0.68) return {
        nome: grande ? `Ímã Dourado` : `Alcance Suave`,
        efeito: { raioColeta: +(3.5 * mult).toFixed(1) },
        desc: `+${(3.5 * mult).toFixed(1).replace(".", ",")} de alcance para coleta automática.`
      };
      return {
        nome: grande ? `Bolso Falso` : `Reserva`,
        efeito: { chanceReembolsoCraft: +(0.015 * mult).toFixed(3) },
        desc: `+${(1.5 * mult).toFixed(1)}% chance de recuperar parte dos materiais num craft Horrível.`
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
    desc: "Núcleo central já liberado. Ao morrer, o tempo retrocede à Vila como se você nunca tivesse saído: perde os itens não guardados e ganha +1 Ponto do Loop."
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
        tempo:      { nome: "Reflexo Temporal",  efeito: { invulnAdd: 0.25 }, desc: "+0,25s de invulnerabilidade após sofrer dano." },
        forja:      { nome: "Mãos na Bigorna",   efeito: { qteZonaForja: 0.08, bonusCraftForja: 0.04 }, desc: "Forja: +8% zona perfeita e +4% nos status forjados." },
        combate:    { nome: "Punho Teimoso",     efeito: { atkBase: 1.0 }, desc: "+1,0 de ATQ base." },
        corpo:      { nome: "Casca Frágil",      efeito: { hpBase: 3.0 }, desc: "+3,0 de HP máximo base." },
        marcenaria: { nome: "Formão Firme",      efeito: { qteZonaMarcenaria: 0.08, bonusCraftMarcenaria: 0.04 }, desc: "Marcenaria: +8% zona de corte e +4% em equipamentos de madeira." },
        alquimia:   { nome: "Caldeirão Estável", efeito: { qteZonaAlquimia: 0.08, potenciaPocao: 0.08 }, desc: "Alquimia: +8% zona estável e +8% potência em poções." },
        reliquia:   { nome: "Olho de Coletor",   efeito: { freqLoot: 0.20, raioColeta: 30 }, desc: "+20% frequência de materiais e +30 alcance de coleta." }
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
      const tier = ehMaravilha ? "maravilha" : (ehMaior ? "maior" : "menor");

      // Custo gradual: evolução lenta e constante (1..5 pts conforme o anel e importância)
      const custoBase = 1 + Math.floor((anel - 1) / 14);
      const custo = custoBase + (ehMaravilha ? 3 : (ehMaior ? 1 : 0));

      const jitter = ehMaravilha ? 0 : (rng() - 0.5) * 14;
      const x = Math.round(Math.cos(ang) * (raio + jitter));
      const y = Math.round(Math.sin(ang) * (raio + jitter));
      const info = efeitoDoRamo(ramo, anel, tier, rng);

      const no = registrar({
        id: `n_${anel}_${i}`,
        nome: info.nome,
        ramo,
        anel,
        tier,
        custo,
        x, y,
        pais,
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

// Soma todos os efeitos reais apenas dos nós desbloqueados (O(desbloqueados) — super rápido!).
export function calcularEfeitosArvore(arvore, idsDesbloqueados) {
  const eff = {
    desbloqueiaRoubo: false,
    rouboSomaPct: 0,
    rouboMult: 1,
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
    if (e.rouboSomaPct) eff.rouboSomaPct += e.rouboSomaPct;
    if (e.rouboMult) eff.rouboMult *= e.rouboMult;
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
