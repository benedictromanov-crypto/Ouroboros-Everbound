// ===== UI MODULAR DO MENU EXPANDIDO (Pets, Bestiário, Missões, Loja, Conquistas, Altar) =====
import { INIMIGOS_DATA, LISTA_INIMIGOS } from "../data/enemies.js";
import {
  PETS, TITULOS, ITENS_LOJA, CONQUISTAS,
  maestriaInimigo, ENCANTAMENTO_POR_ID, BIOMA_POR_ID
} from "../data/worldData.js";
import {
  RANKS, obterRankPorIndex, checarRequisitosRankUp, obterBuffsRank, NOMES_ARMA_VISUAL
} from "../data/rankSystem.js";
import {
  RELIQUIAS_RUN, BENCAOS_PROIBIDAS, custoBencaoProibida
} from "../data/reliquiasData.js";
import { HABILIDADES_MONSTROS } from "../data/enemies.js";
import { RECEITA_POR_ID } from "../data/recipes.js";
import { desenharIconeReceita } from "../ui/icons.js";
import {
  QUALIDADES, chanceFusaoItem, chanceFusaoHabilidade,
  custoFusaoItem, custoFusaoHabilidade, formatarStatsCurto
} from "./crafting.js";

export const ABAS_BAU = [
  { id: "status",     nome: "Status" },
  { id: "rank",       nome: "Rank" },
  { id: "equipamentos", nome: "Itens" },
  { id: "materiais",  nome: "Mat." },
  { id: "habilidades",nome: "Hab." },
  { id: "pets",       nome: "Pets" },
  { id: "bestiario",  nome: "Best." },
  { id: "missoes",    nome: "Missões" },
  { id: "loja",       nome: "Loja" },
  { id: "conquistas", nome: "Troféus" },
  { id: "altar",      nome: "Altar" },
  { id: "abismo",     nome: "Abismo" },
  { id: "fusao",      nome: "Fusão" }
];

export function maxScrollAbaExtra(aba, progresso, extra = {}) {
  if (aba === "rank") return Math.max(0, RANKS.length * 44 - 165);
  if (aba === "pets") return Math.max(0, PETS.length * 88 - 370);
  if (aba === "bestiario") return Math.max(0, LISTA_INIMIGOS.length * 76 - 410);
  if (aba === "missoes") return Math.max(0, (progresso.contratos?.length || 0) * 102 - 220);
  if (aba === "loja") return Math.max(0, ITENS_LOJA.length * 72 - 400);
  if (aba === "conquistas") return Math.max(0, CONQUISTAS.length * 64 - 410);
  if (aba === "altar") return Math.max(0, TITULOS.length * 56 - 200);
  if (aba === "abismo") return Math.max(0, RELIQUIAS_RUN.length * 58 - 188);
  if (aba === "fusao") {
    if (extra.fusaoModo === "habilidades") {
      return Math.max(0, (progresso.habilidadesMonstros?.length || 0) * 52 - 200);
    }
    const equips = (progresso.itensCraftados || []).filter(it => it.tipo !== "consumivel" && it.slot);
    return Math.max(0, equips.length * 56 - 200);
  }
  return 0;
}

export function desenharAbaExtra(ctx, aba, scrollBau, progresso, helpers) {
  const {
    caixa, circulo, formatarNum, calcularCristaisGanhoAsc, obterImgInimigo,
    desenharEmblemaRank, desenharHeroiPreview, obterArmaSubtipoEquipada, confirmandoRankUp,
    obterImgCaminho, obterImgMaterial, obterImgReceita, formatarChanceHab
  } = helpers;
  const imgDe = (caminho) => (obterImgCaminho ? obterImgCaminho(caminho) : null);
  const desenharImgCover = (img, x, y, w, h, raio = 10) => {
    if (!img) return false;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, raio); ctx.clip();
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
    return true;
  };
  const MAPA_ICONE_ABISMO = {
    bencao_sangue_eterno: "assets/ui/abismo/sangue_proibido.png",
    bencao_passos_abismo: "assets/ui/abismo/passos_do_abismo.png",
    bencao_colecionador_proibido: "assets/ui/abismo/tomo_proibido.png"
  };
  const MAPA_ICONE_LOJA = {
    pedra_refino: "assets/items/consumables/pedra_refino.png",
    perg_encanto: "assets/items/consumables/perg_encanto.png",
    chave_tesouro: "assets/items/consumables/chave_tesouro.png",
    pacote_xp: "assets/items/consumables/pacote_xp.png",
    pacote_ponto: "assets/items/consumables/pacote_ponto.png"
  };

  if (aba === "rank") {
    const info = checarRequisitosRankUp(progresso);
    const atual = info.atual;
    const prox = info.prox;
    const qd = Boolean(progresso.quebraDimensional);
    const bAtual = obterBuffsRank(atual, qd);
    const bProx = prox ? obterBuffsRank(prox, qd) : null;
    const armaSub = obterArmaSubtipoEquipada ? obterArmaSubtipoEquipada() : null;

    // Painel principal do Rank Atual
    caixa(66, 230, 588, 224, 16, qd ? "#2c0d14" : "#2c1b29", qd ? "#ff3b4e" : atual.cor, 4);

    // Prévia da Heroína com roupa do Rank + Arma equipada
    ctx.save();
    ctx.beginPath(); ctx.roundRect(80, 244, 134, 196, 12);
    ctx.fillStyle = qd ? "#3b141a" : "#462f3b"; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = atual.cor; ctx.stroke();
    ctx.clip();
    if (desenharHeroiPreview) {
      desenharHeroiPreview(147, 424, 0.165, atual, armaSub);
    }
    ctx.restore();

    if (desenharEmblemaRank) {
      desenharEmblemaRank(ctx, atual, 258, 274, 28);
    }
    ctx.textAlign = "left";
    ctx.fillStyle = atual.cor; ctx.font = "900 22px sans-serif";
    ctx.fillText(`RANK ${atual.label}${qd ? " · QUEBRA" : ""}`, 296, 264);
    ctx.fillStyle = "#e6cfa3"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(`Prestígios: ${progresso.prestigiosTotais || 0} · Arma: ${armaSub ? (NOMES_ARMA_VISUAL[armaSub] || armaSub) : "Mãos Livres"}`, 296, 287);

    // Comparativo de Buffs (Base do Tier + Sub-rank, amplificado na Quebra Dimensional)
    ctx.fillStyle = qd ? "#ff99a8" : "#f6e6c4"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(
      `HP/ATQ ×${bAtual.atkMult.toFixed(2)}${bProx ? ` → ×${bProx.atkMult.toFixed(2)}` : " (MÁX)"}  ·  DEF ×${bAtual.defMult.toFixed(2)}${bProx ? ` → ×${bProx.defMult.toFixed(2)}` : ""}`,
      228, 314
    );
    ctx.fillStyle = "#a6f08c";
    ctx.fillText(
      `XP ×${bAtual.xpMult.toFixed(2)}  ·  Ouro ×${bAtual.ouroMult.toFixed(2)}  ·  Hab ×${bAtual.habMult.toFixed(2)}  ·  +${Math.round(bAtual.critAdd * 100)}% CRIT`,
      228, 334
    );

    // Requisitos para subir de Rank (reseta tudo do zero!)
    if (info.maximo) {
      ctx.fillStyle = "#fff2a6"; ctx.textAlign = "center"; ctx.font = "bold 17px sans-serif";
      ctx.fillText("★ VOCÊ ALCANÇOU O ÁPICE: RANK EX ★", 434, 378);
    } else {
      ctx.textAlign = "left"; ctx.fillStyle = "#ffb8a6"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`Requisitos p/ ${prox.label} (volta Nv, Ouro, Itens, Árvore ao ZERO!):`, 228, 355);
      info.itens.forEach((it, idx) => {
        const rx = 228 + (idx % 2) * 208;
        const ry = 370 + Math.floor(idx / 2) * 22;
        ctx.fillStyle = it.ok ? "#a6f08c" : "#f6e6c4";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText(`${it.ok ? "✓" : "•"} ${it.label}: ${Math.min(it.atual, it.req)}/${it.req}`, rx, ry);
      });

      // Botão de Subir de Rank (2 passos para confirmar o reset total)
      if (!confirmandoRankUp) {
        caixa(228, 408, 408, 34, 10, info.pode ? "#a63fe0" : "#5a4654", info.pode ? "#f2c14e" : "#806b79", 3);
        ctx.fillStyle = info.pode ? "#fff" : "#cbbdc6"; ctx.textAlign = "center"; ctx.font = "bold 13px sans-serif";
        ctx.fillText(info.pode ? `SUBIR PARA RANK ${prox.label} (PRESTÍGIO)` : `Complete os requisitos p/ ${prox.label}`, 432, 425);
      } else {
        caixa(228, 408, 224, 34, 10, "#c93a32", "#f2c14e", 3);
        ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
        ctx.fillText("CONFIRMAR RESET TOTAL", 340, 425);
        caixa(462, 408, 174, 34, 10, "#6e4726", "#e6cfa3", 2);
        ctx.fillStyle = "#f6e6c4"; ctx.fillText("CANCELAR", 549, 425);
      }
    }

    // Cabeçalho da Tabela F- até EX
    ctx.textAlign = "left"; ctx.fillStyle = qd ? "#a31524" : "#41220f"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(
      qd
        ? "Escada de Ranks QUEBRA DIMENSIONAL (buffs massivos por Rank!):"
        : "Escada de Ranks (F- → EX) · base por Tier + bônus pequeno em - / / +:",
      68, 476
    );

    ctx.save(); ctx.beginPath(); ctx.rect(56, 488, 608, 198); ctx.clip();
    RANKS.forEach((r, i) => {
      const y = 492 + i * 44 - scrollBau;
      if (y + 38 < 488 || y > 690) return;
      const atualEh = r.index === atual.index;
      const passou = r.index < atual.index;
      const bR = obterBuffsRank(r, qd);
      caixa(66, y, 588, 38, 10, atualEh ? "#3b234d" : (passou ? "#d4edc2" : "#e3c58e"), atualEh ? "#f2c14e" : r.cor, atualEh ? 3 : 2);
      ctx.textAlign = "left";
      ctx.fillStyle = atualEh ? r.cor : "#41220f"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${passou ? "✓ " : (atualEh ? "▶ " : "")}${r.label}`, 82, y + 19);
      ctx.fillStyle = atualEh ? "#f6e6c4" : "#5e493b"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`HP/ATQ ×${bR.atkMult.toFixed(2)}  DEF ×${bR.defMult.toFixed(2)}  XP ×${bR.xpMult.toFixed(2)}  Ouro ×${bR.ouroMult.toFixed(2)}`, 164, y + 19);
      ctx.textAlign = "right";
      ctx.fillStyle = atualEh ? "#f2c14e" : (passou ? "#2d6a22" : "#6e4726");
      ctx.fillText(atualEh ? "ATUAL" : (passou ? "LIBERADO" : `Nv.${r.reqNivel}`), 638, y + 19);
    });
    ctx.restore();
    return;
  }

  if (aba === "pets") {
    const libPets = Boolean(helpers.eff?.liberaPets);
    if (!libPets) {
      caixa(66, 234, 588, 128, 14, "#3b234d", "#d182e0", 4);
      ctx.textAlign = "center";
      ctx.fillStyle = "#f2c14e"; ctx.font = "bold 20px sans-serif";
      ctx.fillText("SISTEMA DE MASCOTES BLOQUEADO", 360, 272);
      ctx.fillStyle = "#f3d1ff"; ctx.font = "bold 13px sans-serif";
      ctx.fillText("Desbloqueie o nó 'Companhia Fiel (Pets)' na Árvore (Anel 2 - Relíquias)!", 360, 306);
      ctx.fillStyle = "#e6cfa3"; ctx.font = "12px sans-serif";
      ctx.fillText("Sistemas secundários avançam progressivamente via Árvore de Habilidades.", 360, 334);
      return;
    }

    caixa(66, 232, 588, 48, 12, "#e3c58e", "#6e4726", 3);
    const imgOuroP = imgDe("assets/ui/icons/ouro.png");
    if (imgOuroP) ctx.drawImage(imgOuroP, 80, 243, 26, 26);
    ctx.fillStyle = "#41220f"; ctx.textAlign = "left"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`Ouro: ${progresso.ouro || 0}g · Pets: ${(progresso.petsDesbloqueados || []).length}/${PETS.length}`, imgOuroP ? 112 : 84, 256);
    ctx.fillStyle = "#6e4726"; ctx.textAlign = "right"; ctx.font = "bold 13px sans-serif";
    ctx.fillText("Toque: Adotar / Equipar / +Nv", 638, 256);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 286, 608, 400); ctx.clip();
    PETS.forEach((pet, i) => {
      const y = 294 + i * 86 - scrollBau;
      if (y + 76 < 286 || y > 690) return;
      const tem = (progresso.petsDesbloqueados || []).includes(pet.id);
      const eq = progresso.petEquipado === pet.id;
      const nv = progresso.petNiveis?.[pet.id] || 1;
      const custoUp = Math.round(55 * Math.pow(1.40, nv - 1));
      caixa(66, y, 588, 76, 14, eq ? "#4a2e1a" : (tem ? "#e3c58e" : "#cbb38a"), eq ? "#f2c14e" : pet.cor, 3);
      const imgPet = imgDe(`assets/pets/${pet.id}.png`);
      ctx.save();
      ctx.beginPath(); ctx.roundRect(76, y + 10, 56, 56, 12);
      ctx.fillStyle = eq ? "#2c1a10" : "#f6e6c4"; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = pet.cor; ctx.stroke();
      ctx.clip();
      if (imgPet) {
        if (!tem) ctx.filter = "grayscale(0.65) brightness(0.78)";
        ctx.drawImage(imgPet, 76, y + 10, 56, 56);
      } else {
        ctx.fillStyle = pet.cor; ctx.fillRect(76, y + 10, 56, 56);
        ctx.fillStyle = "#2b190e"; ctx.textAlign = "center"; ctx.font = "bold 20px sans-serif";
        ctx.fillText(pet.nome[0], 104, y + 39);
      }
      ctx.restore();

      ctx.textAlign = "left";
      ctx.fillStyle = eq ? "#f2c14e" : "#41220f"; ctx.font = "bold 16px sans-serif";
      ctx.fillText(`${pet.nome} · ${pet.papel}${tem ? ` (Nv.${nv})` : ""}`, 144, y + 23);
      ctx.fillStyle = eq ? "#e6cfa3" : "#5e493b"; ctx.font = "12px sans-serif";
      ctx.fillText(pet.desc.slice(0, 48), 144, y + 50);

      if (!tem) {
        const pode = (progresso.ouro || 0) >= pet.custo;
        caixa(520, y + 18, 122, 40, 10, pode ? "#2d6a22" : "#705740", "#2b190e", 2);
        ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 13px sans-serif";
        ctx.fillText(`${pet.custo}g`, 581, y + 38);
      } else {
        const podeUp = (progresso.ouro || 0) >= custoUp && nv < 20;
        caixa(412, y + 18, 104, 40, 10, eq ? "#8a5a2b" : "#2d6a22", "#2b190e", 2);
        ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
        ctx.fillText(eq ? "ATIVO" : "EQUIPAR", 464, y + 38);
        caixa(524, y + 18, 118, 40, 10, podeUp ? "#3b8bc4" : "#705740", "#2b190e", 2);
        ctx.fillText(nv >= 20 ? "MAX" : `+Nv ${custoUp}g`, 583, y + 38);
      }
    });
    ctx.restore();
    return;
  }

  if (aba === "bestiario") {
    caixa(66, 232, 588, 38, 10, "#e3c58e", "#6e4726", 2);
    ctx.fillStyle = "#41220f"; ctx.textAlign = "center"; ctx.font = "bold 14px sans-serif";
    ctx.fillText("Maestria dá +Dano e +Chance de Roubar Habilidade contra cada monstro!", 360, 251);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 276, 608, 410); ctx.clip();
    LISTA_INIMIGOS.forEach((e, i) => {
      const y = 282 + i * 74 - scrollBau;
      if (y + 66 < 276 || y > 690) return;
      const ab = progresso.abatesPorInimigo?.[e.id] || 0;
      const mo = progresso.mortesPorInimigo?.[e.id] || 0;
      const m = maestriaInimigo(ab);
      const roubou = (progresso.habilidadesMonstros || []).includes(e.habilidade?.id);
      caixa(66, y, 588, 66, 12, ab > 0 ? "#e3c58e" : "#cbb38a", e.boss ? "#f2c14e" : m.cor, 3);

      const img = obterImgInimigo(e.id, "idle");
      if (img) ctx.drawImage(img, 76, y + 6, 54, 54);
      ctx.textAlign = "left";
      ctx.fillStyle = "#41220f"; ctx.font = "bold 15px sans-serif";
      ctx.fillText(`${e.nome}${e.boss ? " ★ BOSS" : ""} · T${e.tier}`, 140, y + 21);
      ctx.fillStyle = "#5e493b"; ctx.font = "12px sans-serif";
      ctx.fillText(`Abates: ${ab} · Mortes: ${mo} · Hab: ${e.habilidade?.nome || "-"} ${roubou ? "✓" : ""}`, 140, y + 44);
      ctx.textAlign = "right"; ctx.fillStyle = m.cor === "#d2dce6" ? "#2d5f8a" : m.cor; ctx.font = "bold 13px sans-serif";
      ctx.fillText(`${m.nome}`, 638, y + 21);
      ctx.fillStyle = "#2d6a22"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`+${Math.round(m.danoMult * 100)}% dano · ×${m.habMult.toFixed(2)} hab`, 638, y + 44);
    });
    ctx.restore();
    return;
  }

  if (aba === "missoes") {
    const mg = progresso.missaoGuilda;
    const mgDone = mg && mg.progresso >= mg.meta;
    const biomaInfo = mg ? BIOMA_POR_ID[mg.bioma] : null;
    const qd = Boolean(progresso.quebraDimensional);

    // Painel Principal: Missão da Guilda por Fase (alvo específico!)
    caixa(66, 228, 588, 134, 14, mgDone ? "#214b24" : "#3a2216", mgDone ? "#6ec94b" : "#f2c14e", 4);
    const gx = 84;
    ctx.textAlign = "left";
    ctx.fillStyle = "#f2c14e"; ctx.font = "900 16px sans-serif";
    ctx.fillText(`MISSÃO DA GUILDA — FASE ${mg?.fase || (progresso.missaoGuildaFase || 1)}`, gx, 250);
    ctx.fillStyle = "#f6e6c4"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(
      mg ? `Elimine ${mg.meta}× ${mg.alvoNome} (${Math.min(mg.progresso, mg.meta)}/${mg.meta})` : "Nenhuma missão ativa — pegue na Guilda!",
      gx, 274
    );
    ctx.fillStyle = "#e6cfa3"; ctx.font = "12px sans-serif";
    const multRecomp = qd ? 3 : 1;
    ctx.fillText(
      mg ? `Bioma: ${biomaInfo?.nome || "Floresta"} · +${mg.ouro * multRecomp}g · +${mg.xp * multRecomp} XP · +${mg.pts * multRecomp} pt${qd ? " (3× QD!)" : ""}` : "Aceite 1 missão por vez (fase por fase) na Guilda.",
      gx, 296
    );

    const fracMg = mg ? Math.max(0, Math.min(1, mg.progresso / Math.max(1, mg.meta))) : 0;
    caixa(84, 316, 384, 22, 8, "#22120a", "#f2c14e", 2);
    if (fracMg > 0) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(84, 316, 384, 22, 8); ctx.clip();
      ctx.fillStyle = mgDone ? "#6ec94b" : "#f2c14e";
      ctx.fillRect(84, 316, 384 * fracMg, 22); ctx.restore();
    }

    caixa(482, 304, 156, 42, 10, mgDone ? "#2d6a22" : "#3b6ea5", "#f2c14e", 3);
    ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(mgDone ? "IR RESGATAR" : (mg ? "ABRIR GUILDA" : "PEGAR NA GUILDA"), 560, 325);

    // Cabeçalho dos Contratos Extras
    caixa(66, 372, 588, 42, 10, "#e3c58e", "#6e4726", 2);
    ctx.fillStyle = "#41220f"; ctx.textAlign = "left"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(`Contratos Extras · Concluídos: ${progresso.contratosCompletos || 0}`, 84, 393);
    caixa(496, 377, 146, 32, 8, "#8a5a2b", "#2b190e", 2);
    ctx.fillStyle = "#f6e6c4"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
    ctx.fillText("Novos (30g)", 569, 393);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 420, 608, 266); ctx.clip();
    (progresso.contratos || []).forEach((q, i) => {
      const y = 426 + i * 96 - scrollBau;
      if (y + 88 < 420 || y > 690) return;
      const done = q.progresso >= q.meta;
      caixa(66, y, 588, 88, 12, q.resgatada ? "#cbb38a" : (done ? "#d4edc2" : "#e3c58e"), done ? "#2d6a22" : "#6e4726", 3);
      ctx.textAlign = "left";
      ctx.fillStyle = "#41220f"; ctx.font = "bold 15px sans-serif";
      ctx.fillText(`${q.nome} (${Math.min(q.progresso, q.meta)}/${q.meta})`, 84, y + 20);
      ctx.fillStyle = "#5e493b"; ctx.font = "12px sans-serif";
      ctx.fillText(`${q.desc} · ${q.ouro * multRecomp}g, ${q.xp * multRecomp} XP${q.pts ? `, +${q.pts * multRecomp} pt` : ""}`, 84, y + 43);

      const frac = Math.max(0, Math.min(1, q.progresso / Math.max(1, q.meta)));
      caixa(84, y + 58, 390, 16, 7, "#4a2518", "#2b190e", 2);
      if (frac > 0) {
        ctx.save(); ctx.beginPath(); ctx.roundRect(84, y + 58, 390, 16, 7); ctx.clip();
        ctx.fillStyle = done ? "#6ec94b" : "#f2c14e";
        ctx.fillRect(84, y + 58, 390 * frac, 16); ctx.restore();
      }

      caixa(494, y + 44, 144, 34, 9, q.resgatada ? "#7a6855" : (done ? "#2d6a22" : "#8a5a2b"), "#2b190e", 2);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(q.resgatada ? "RESGATADO" : (done ? "RESGATAR!" : "EM CURSO"), 566, y + 61);
    });
    ctx.restore();
    return;
  }

  if (aba === "loja") {
    caixa(66, 232, 588, 44, 12, "#4a2e1a", "#f2c14e", 3);
    const imgOuroL = imgDe("assets/ui/icons/ouro.png");
    if (imgOuroL) ctx.drawImage(imgOuroL, 78, 242, 24, 24);
    ctx.fillStyle = "#f2c14e"; ctx.textAlign = "left"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`Ouro: ${progresso.ouro || 0}g`, imgOuroL ? 110 : 84, 254);
    ctx.fillStyle = "#e6cfa3"; ctx.textAlign = "right"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(`Refino: ${progresso.pedrasRefino || 0} · Encantos: ${progresso.pergEncanto || 0} · Chaves: ${progresso.chavesTesouro || 0}`, 638, 254);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 282, 608, 404); ctx.clip();
    ITENS_LOJA.forEach((it, i) => {
      const y = 288 + i * 70 - scrollBau;
      if (y + 62 < 282 || y > 690) return;
      const pode = (progresso.ouro || 0) >= it.preco;
      caixa(66, y, 588, 62, 12, "#e3c58e", it.cor, 3);
      const imgIt = MAPA_ICONE_LOJA[it.id]
        ? imgDe(MAPA_ICONE_LOJA[it.id])
        : (it.tipo === "material" && obterImgMaterial ? obterImgMaterial(it.item) : null);
      if (imgIt) {
        desenharImgCover(imgIt, 76, y + 8, 46, 46, 8);
      }
      ctx.textAlign = "left";
      ctx.fillStyle = "#41220f"; ctx.font = "bold 16px sans-serif";
      ctx.fillText(it.nome, imgIt ? 132 : 84, y + 21);
      ctx.fillStyle = "#5e493b"; ctx.font = "12px sans-serif";
      ctx.fillText(it.desc, imgIt ? 132 : 84, y + 43);
      caixa(516, y + 12, 124, 38, 10, pode ? "#2d6a22" : "#705740", "#2b190e", 2);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${it.preco}g`, 578, y + 31);
    });
    ctx.restore();
    return;
  }

  if (aba === "conquistas") {
    const feitas = (progresso.conquistas || []).length;
    caixa(66, 232, 588, 38, 10, "#e3c58e", "#6e4726", 2);
    ctx.fillStyle = "#41220f"; ctx.textAlign = "center"; ctx.font = "bold 15px sans-serif";
    ctx.fillText(`Conquistas Desbloqueadas: ${feitas} / ${CONQUISTAS.length}`, 360, 251);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 276, 608, 410); ctx.clip();
    CONQUISTAS.forEach((c, i) => {
      const y = 282 + i * 62 - scrollBau;
      if (y + 54 < 276 || y > 690) return;
      const ok = (progresso.conquistas || []).includes(c.id);
      caixa(66, y, 588, 54, 12, ok ? "#d4edc2" : "#cbb38a", ok ? "#f2c14e" : "#7a6855", 2);
      const trofeuNome = c.ouro >= 500 ? "trofeu_ouro" : (c.ouro >= 75 ? "trofeu_prata" : "trofeu_bronze");
      const imgTrofeu = imgDe(`assets/ui/icons/${trofeuNome}.png`);
      if (imgTrofeu) {
        ctx.save();
        if (!ok) ctx.filter = "grayscale(0.85) brightness(0.65)";
        ctx.drawImage(imgTrofeu, 76, y + 7, 40, 40);
        ctx.restore();
      }
      ctx.textAlign = "left";
      ctx.fillStyle = ok ? "#2d6a22" : "#41220f"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${ok ? "★" : "☆"} ${c.nome}`, imgTrofeu ? 124 : 84, y + 18);
      ctx.fillStyle = "#5e493b"; ctx.font = "11px sans-serif";
      ctx.fillText(c.desc, imgTrofeu ? 124 : 84, y + 38);
      ctx.textAlign = "right"; ctx.fillStyle = ok ? "#2d6a22" : "#6e4726"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(`+${c.ouro}g${c.pts ? ` +${c.pts}pt` : ""}${c.xp ? ` +${c.xp}XP` : ""}`, 638, y + 27);
    });
    ctx.restore();
    return;
  }

  if (aba === "altar") {
    const libAltar = Boolean(helpers.eff?.liberaAltar);
    const ganho = calcularCristaisGanhoAsc();
    const podeAsc = libAltar && ((progresso.nivel || 1) >= 15 || (progresso.bossesDerrotados || 0) >= 1);
    const multAsc = 1 + (progresso.cristaisAsc || 0) * 0.25;

    caixa(66, 234, 588, 174, 16, "#3b234d", "#d182e0", 4);
    const imgCristal = imgDe("assets/items/consumables/cristal_ascensao.png");
    if (imgCristal) {
      ctx.drawImage(imgCristal, 84, 250, 56, 56);
      ctx.drawImage(imgCristal, 580, 250, 56, 56);
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#f2c14e"; ctx.font = "bold 22px sans-serif";
    ctx.fillText("Altar da Ascensão Ouroboros", 360, 264);
    ctx.fillStyle = "#f3d1ff"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(`Ascensões: ${progresso.ascensoes || 0} · Cristais: ${progresso.cristaisAsc || 0} (Bônus global: ×${multAsc.toFixed(2)})`, 360, 294);
    ctx.fillStyle = "#e6cfa3"; ctx.font = "12px sans-serif";
    if (!libAltar) {
      ctx.fillText("Ascensão Ouroboros requer o nó 'Altar da Ascensão' na Árvore (Anel 4 - Relíquias).", 360, 324);
      ctx.fillText("Você ainda pode equipar Títulos desbloqueados abaixo.", 360, 342);
    } else {
      ctx.fillText("Requer Nv.15+ ou derrotar o Boss. Reinicia Nv/XP/Ouro mantendo Árvore, Pets,", 360, 322);
      ctx.fillText("Habilidades Roubadas, Itens, Bestiário e Conquistas — e multiplica tudo!", 360, 340);
    }
    caixa(200, 356, 320, 40, 12, podeAsc ? "#9c3fd9" : "#6e5a78", "#f2c14e", 3);
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(!libAltar ? "Bloqueado na Árvore (Anel 4)" : (podeAsc ? `Ascender (+${ganho} Cristais)` : "Alcance Nv.15 ou vença o Boss"), 360, 376);

    ctx.textAlign = "left"; ctx.fillStyle = "#41220f"; ctx.font = "bold 16px sans-serif";
    ctx.fillText("Títulos (clique para equipar):", 68, 430);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 444, 608, 240); ctx.clip();
    TITULOS.forEach((t, i) => {
      const y = 450 + i * 54 - scrollBau;
      if (y + 46 < 444 || y > 688) return;
      const lib = t.check(progresso);
      const eq = progresso.tituloEquipado === t.id;
      caixa(66, y, 588, 46, 10, eq ? "#4a2e1a" : (lib ? "#e3c58e" : "#cbb38a"), eq ? "#f2c14e" : (lib ? t.cor : "#7a6855"), 2);
      const imgMed = imgDe(i >= 5 ? "assets/ui/icons/medalha_titulo_lenda.png" : "assets/ui/icons/medalha_titulo_cacador.png");
      if (imgMed) {
        ctx.save();
        if (!lib) ctx.filter = "grayscale(0.9) brightness(0.6)";
        ctx.drawImage(imgMed, 76, y + 6, 34, 34);
        ctx.restore();
      }
      ctx.textAlign = "left"; ctx.fillStyle = eq ? "#f2c14e" : (lib ? "#41220f" : "#6b5a49");
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${t.nome} (${t.req})`, imgMed ? 118 : 84, y + 23);
      ctx.textAlign = "right"; ctx.fillStyle = eq ? "#a6f08c" : (lib ? "#2d6a22" : "#7a6855");
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(eq ? "EQUIPADO" : (lib ? "EQUIPAR" : "BLOQUEADO"), 638, y + 23);
    });
    ctx.restore();
    return;
  }

  if (aba === "abismo") {
    const qd = Boolean(progresso.quebraDimensional);
    const frags = progresso.fragmentosProibidos || 0;
    const descobertas = new Set(progresso.reliquiasDescobertas || []);

    caixa(66, 230, 588, 62, 14, qd ? "#2c0d14" : "#3a251c", qd ? "#ff3b4e" : "#806b79", 3);
    ctx.textAlign = "left";
    ctx.fillStyle = qd ? "#ff6b7a" : "#f2c14e"; ctx.font = "900 15px sans-serif";
    ctx.fillText(qd ? "QUEBRA DIMENSIONAL · BÊNÇÃOS PROIBIDAS" : "RECORDES DE RUN & CÓDICE DE RELÍQUIAS", 82, 248);
    ctx.fillStyle = "#f6e6c4"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(
      `Recorde: ${progresso.melhorRunAbates || 0} abates · ${progresso.melhorRunDist || 0}m · Códice: ${descobertas.size}/${RELIQUIAS_RUN.length}`,
      82, 272
    );
    ctx.textAlign = "right";
    const imgFrag = imgDe("assets/ui/icons/fragmento_proibido.png");
    if (qd && imgFrag) ctx.drawImage(imgFrag, 474, 236, 26, 26);
    ctx.fillStyle = qd ? "#ff99a8" : "#cbbdc6"; ctx.font = "bold 13px sans-serif";
    ctx.fillText(qd ? `${frags} Frag. Proibidos` : "Exclusivo Benedict R.", 638, 250);

    BENCAOS_PROIBIDAS.forEach((b, i) => {
      const y = 302 + i * 56;
      const nv = progresso.bencaosProibidas?.[b.id] || 0;
      const maxed = nv >= b.maxNivel;
      const custo = custoBencaoProibida(b, nv);
      const pode = qd && !maxed && frags >= custo;
      caixa(66, y, 588, 50, 12, qd ? "#29121a" : "#cbb38a", qd ? b.cor : "#7a6855", 2);
      const imgB = MAPA_ICONE_ABISMO[b.id] ? imgDe(MAPA_ICONE_ABISMO[b.id]) : null;
      if (imgB) {
        desenharImgCover(imgB, 74, y + 5, 40, 40, 8);
      }
      ctx.textAlign = "left";
      ctx.fillStyle = qd ? b.cor : "#41220f"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${b.nome} · Nv.${nv}/${b.maxNivel}`, imgB ? 122 : 82, y + 17);
      ctx.fillStyle = qd ? "#e6cfa3" : "#5e493b"; ctx.font = "11px sans-serif";
      ctx.fillText(b.desc.slice(0, 56), imgB ? 122 : 82, y + 36);

      caixa(498, y + 3, 146, 44, 10, !qd ? "#5a4654" : (maxed ? "#2d6a22" : (pode ? "#a61b2b" : "#5a4654")), "#2b190e", 2);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(!qd ? "SÓ QUEBRA" : (maxed ? "MÁXIMO" : `${custo} Frag.`), 571, y + 25);
    });

    ctx.textAlign = "left";
    ctx.fillStyle = qd ? "#a31524" : "#41220f"; ctx.font = "bold 13px sans-serif";
    ctx.fillText("Códice de Relíquias (desbloqueadas ao escolher em runs):", 68, 480);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 492, 608, 196); ctx.clip();
    RELIQUIAS_RUN.forEach((r, i) => {
      const y = 496 + i * 58 - scrollBau;
      if (y + 52 < 492 || y > 690) return;
      const achou = descobertas.has(r.id);
      const fundo = r.proibida ? (achou ? "#331018" : "#220c12") : (achou ? "#e3c58e" : "#cbb38a");
      caixa(66, y, 588, 52, 10, fundo, r.proibida ? "#ff2438" : (achou ? r.cor : "#7a6855"), 2);
      const imgRel = imgDe(`assets/ui/reliquias/${r.id}.png`);
      if (imgRel) {
        ctx.save();
        ctx.beginPath(); ctx.roundRect(74, y + 5, 42, 42, 8); ctx.clip();
        if (!achou) ctx.filter = "grayscale(0.9) brightness(0.45)";
        ctx.drawImage(imgRel, 74, y + 5, 42, 42);
        ctx.restore();
      }
      ctx.textAlign = "left";
      ctx.fillStyle = r.proibida ? "#ff8090" : "#41220f"; ctx.font = "bold 13px sans-serif";
      ctx.fillText(`${achou ? "★ " : "• "}${r.nome} · ${r.categoria}`, imgRel ? 124 : 82, y + 17);
      ctx.fillStyle = r.proibida ? "#e6cfa3" : "#5e493b"; ctx.font = "11px sans-serif";
      ctx.fillText(achou ? r.resumo : (r.proibida ? "Descoberta apenas na Quebra Dimensional." : "Obtenha em drafts de Relíquia durante a corrida."), imgRel ? 124 : 82, y + 37);
      ctx.textAlign = "right";
      ctx.fillStyle = achou ? "#a6f08c" : (r.proibida ? "#ff5c77" : "#6e4726"); ctx.font = "bold 11px sans-serif";
      ctx.fillText(achou ? "DESCOBERTA" : (r.proibida ? "PROIBIDA" : "NÃO OBTIDA"), 638, y + 26);
    });
    ctx.restore();
    return;
  }

  if (aba === "fusao") {
    const modo = helpers.fusaoModo === "habilidades" ? "habilidades" : "itens";
    const eff = helpers.eff || {};
    const fmtChance = formatarChanceHab || ((p) => `${(p * 100).toFixed(2).replace(".", ",")}%`);

    // Sub-abas: Fusão de Itens | Fusão de Habilidades
    caixa(66, 228, 288, 36, 10, modo === "itens" ? "#4a2e1a" : "#cbb38a", modo === "itens" ? "#f2c14e" : "#6e4726", 3);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = modo === "itens" ? "#f2c14e" : "#41220f"; ctx.font = "bold 14px sans-serif";
    ctx.fillText("Fusão de Itens", 210, 246);

    caixa(366, 228, 288, 36, 10, modo === "habilidades" ? "#3b234d" : "#cbb38a", modo === "habilidades" ? "#d182e0" : "#6e4726", 3);
    ctx.fillStyle = modo === "habilidades" ? "#f3d1ff" : "#41220f"; ctx.font = "bold 14px sans-serif";
    ctx.fillText("Fusão de Habilidades", 510, 246);

    if (modo === "itens") {
      const lib = Boolean(eff.liberaFusaoItens);
      const ch = chanceFusaoItem(eff);
      const equips = (helpers.itensEquipamentos || []).filter(it => it.tipo !== "consumivel" && it.slot);
      const item1 = equips.find(it => it.uid === helpers.fusaoItem1Uid) || null;
      const item2 = equips.find(it => it.uid === helpers.fusaoItem2Uid && it.uid !== item1?.uid) || null;
      const pronto = lib && item1 && item2 && item1.slot === item2.slot;
      const custo = pronto ? custoFusaoItem(item1, item2) : 0;
      const temOuro = pronto && (progresso.ouro || 0) >= custo;

      caixa(66, 270, 588, 50, 12, lib ? "#2f2116" : "#3b234d", lib ? "#f2c14e" : "#d182e0", 3);
      ctx.textAlign = "left";
      ctx.fillStyle = lib ? "#f2c14e" : "#ffd166"; ctx.font = "bold 13px sans-serif";
      ctx.fillText(
        lib
          ? `Chance de Fusão: ${fmtChance(ch)} · Bônus Status: +${Math.round((eff.bonusFusaoItem || 0) * 100)}%`
          : "Bloqueado · Desbloqueie 'Forja da Fusão' (Árvore: Anel 7 - Forja)",
        82, 286
      );
      ctx.fillStyle = "#e6cfa3"; ctx.font = "11px sans-serif";
      ctx.fillText(
        lib
          ? `Sucessos: ${progresso.fusoesItensSucesso || 0}/${progresso.fusoesItensTentativas || 0} · Treine Forja & Marcenaria na Árvore até 100%!`
          : "Começa com chance baixíssima (0,10%) — treine Forja/Marcenaria até chegar em 100%!",
        82, 306
      );

      // Slot 1: Base
      const q1 = item1 ? (QUALIDADES[item1.qualidade] || QUALIDADES.meia_boca) : null;
      caixa(66, 328, 214, 96, 12, item1 ? "#4a2e1a" : "#d9be8c", item1 ? q1.cor : "#6e4726", 3);
      ctx.textAlign = "center";
      ctx.fillStyle = item1 ? "#f2c14e" : "#6e4726"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("1. ITEM BASE (mantido)", 173, 344);
      if (item1) {
        const rec1 = RECEITA_POR_ID[item1.receitaId];
        if (rec1 && obterImgReceita) desenharIconeReceita(ctx, rec1, 96, 384, 38, item1.qualidade, obterImgReceita(rec1, item1.qualidade));
        ctx.textAlign = "left";
        ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif";
        ctx.fillText(`${item1.nome}${item1.refino ? ` +${item1.refino}` : ""}`.slice(0, 19), 120, 369);
        ctx.fillStyle = q1.cor; ctx.font = "bold 11px sans-serif";
        ctx.fillText(`${q1.nome}${item1.fusao ? ` · ★F${item1.fusao}` : ""}`, 120, 387);
        ctx.fillStyle = "#a6f08c"; ctx.font = "10px sans-serif";
        ctx.fillText(formatarStatsCurto(item1.stats).slice(0, 26), 120, 405);
      } else {
        ctx.fillStyle = "#5e493b"; ctx.font = "bold 12px sans-serif";
        ctx.fillText("Escolha na lista abaixo", 173, 382);
      }

      ctx.fillStyle = "#41220f"; ctx.textAlign = "center"; ctx.font = "900 22px sans-serif";
      ctx.fillText("+", 290, 376);

      // Slot 2: Catalisador
      const q2 = item2 ? (QUALIDADES[item2.qualidade] || QUALIDADES.meia_boca) : null;
      caixa(300, 328, 214, 96, 12, item2 ? "#4a2323" : "#d9be8c", item2 ? "#ff7b6b" : "#6e4726", 3);
      ctx.textAlign = "center";
      ctx.fillStyle = item2 ? "#ff998c" : "#6e4726"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("2. CATALISADOR (consumido)", 407, 344);
      if (item2) {
        const rec2 = RECEITA_POR_ID[item2.receitaId];
        if (rec2 && obterImgReceita) desenharIconeReceita(ctx, rec2, 330, 384, 38, item2.qualidade, obterImgReceita(rec2, item2.qualidade));
        ctx.textAlign = "left";
        ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif";
        ctx.fillText(`${item2.nome}${item2.refino ? ` +${item2.refino}` : ""}`.slice(0, 19), 354, 369);
        ctx.fillStyle = q2.cor; ctx.font = "bold 11px sans-serif";
        ctx.fillText(`${q2.nome}${item2.fusao ? ` · ★F${item2.fusao}` : ""}`, 354, 387);
        ctx.fillStyle = "#ffb8a6"; ctx.font = "10px sans-serif";
        ctx.fillText(formatarStatsCurto(item2.stats).slice(0, 26), 354, 405);
      } else {
        ctx.fillStyle = "#5e493b"; ctx.font = "bold 12px sans-serif";
        ctx.fillText(item1 ? `Mesmo slot (${item1.slot})` : "Selecione 2º item", 407, 382);
      }

      // Botão FUNDIR
      caixa(522, 328, 132, 96, 12, !lib ? "#5a4654" : (pronto && temOuro ? "#c93a32" : "#705740"), "#f2c14e", 3);
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff"; ctx.font = "900 16px sans-serif";
      ctx.fillText("FUNDIR", 588, 355);
      ctx.font = "bold 13px sans-serif";
      ctx.fillStyle = pronto && !temOuro ? "#ff998c" : "#ffe066";
      ctx.fillText(pronto ? `${custo}g` : "---", 588, 381);
      ctx.fillStyle = "#e6cfa3"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(lib ? fmtChance(ch) : "Bloqueado", 588, 404);

      // Cabeçalho da lista
      ctx.textAlign = "left"; ctx.fillStyle = "#41220f"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(
        item1 && !item2
          ? `Escolha Catalisador (${item1.slot} · consumido!):`
          : "Toque nos itens para escolher Base e Catal.:",
        68, 445
      );
      caixa(422, 432, 134, 26, 8, lib ? "#2d6a22" : "#6e5a47", "#41220f", 2);
      ctx.fillStyle = "#f6fff0"; ctx.textAlign = "center"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("⚡ Auto-Fundir", 489, 445);
      caixa(564, 432, 90, 26, 8, "#8a5a2b", "#41220f", 2);
      ctx.fillStyle = "#f6e6c4"; ctx.textAlign = "center"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("Limpar", 609, 445);

      ctx.save(); ctx.beginPath(); ctx.rect(56, 464, 608, 222); ctx.clip();
      if (equips.length === 0) {
        ctx.textAlign = "center"; ctx.fillStyle = "#6e4726"; ctx.font = "bold 14px sans-serif";
        ctx.fillText("Crafte equipamentos na Vila para poder fundi-los.", 360, 560);
      } else {
        equips.forEach((it, i) => {
          const y = 468 + i * 56 - scrollBau;
          if (y + 50 < 464 || y > 688) return;
          const q = QUALIDADES[it.qualidade] || QUALIDADES.meia_boca;
          const eh1 = it.uid === item1?.uid;
          const eh2 = it.uid === item2?.uid;
          const compativel = !item1 || eh1 || it.slot === item1.slot;
          const fundo = eh1 ? "#4a2e1a" : (eh2 ? "#4a2323" : (compativel ? "#e3c58e" : "#cbb38a"));
          caixa(66, y, 588, 50, 10, fundo, eh1 ? "#f2c14e" : (eh2 ? "#ff7b6b" : q.borda), 2);
          const rec = RECEITA_POR_ID[it.receitaId];
          if (rec && obterImgReceita) desenharIconeReceita(ctx, rec, 94, y + 25, 34, it.qualidade, obterImgReceita(rec, it.qualidade));
          ctx.textAlign = "left";
          ctx.fillStyle = eh1 || eh2 ? "#fff" : "#41220f"; ctx.font = "bold 13px sans-serif";
          ctx.fillText(`${it.nome}${it.refino ? ` +${it.refino}` : ""}${it.fusao ? ` ★F${it.fusao}` : ""}`, 120, y + 17);
          ctx.fillStyle = eh1 || eh2 ? "#d9ffca" : "#5e493b"; ctx.font = "11px sans-serif";
          ctx.fillText(`${it.slot.toUpperCase()} · ${formatarStatsCurto(it.stats).slice(0, 44)}`, 120, y + 36);
          ctx.textAlign = "right"; ctx.font = "bold 11px sans-serif";
          if (eh1) { ctx.fillStyle = "#f2c14e"; ctx.fillText("BASE ✓", 640, y + 25); }
          else if (eh2) { ctx.fillStyle = "#ff998c"; ctx.fillText("CATAL. ✓", 640, y + 25); }
          else if (!compativel) { ctx.fillStyle = "#7a6855"; ctx.fillText("Outro slot", 640, y + 25); }
          else { ctx.fillStyle = "#2d6a22"; ctx.fillText(item1 ? "USAR CATAL." : "USAR BASE", 640, y + 25); }
        });
      }
      ctx.restore();
    } else {
      const lib = Boolean(eff.liberaFusaoHabilidades);
      const ch = chanceFusaoHabilidade(eff);
      const listaIds = progresso.habilidadesMonstros || [];
      const hab1 = helpers.fusaoHab1Id && listaIds.includes(helpers.fusaoHab1Id) ? HABILIDADES_MONSTROS[helpers.fusaoHab1Id] : null;
      const hab2 = helpers.fusaoHab2Id && listaIds.includes(helpers.fusaoHab2Id) && helpers.fusaoHab2Id !== hab1?.id
        ? HABILIDADES_MONSTROS[helpers.fusaoHab2Id] : null;
      const pronto = lib && hab1 && hab2;
      let existente = null;
      if (hab1 && hab2) {
        const [a, b] = [hab1.id, hab2.id].sort();
        existente = (progresso.habilidadesFundidas || []).find(f => f.id === `fusao_${a}__${b}`) || null;
      }
      const custo = custoFusaoHabilidade(existente);
      const temOuro = pronto && (progresso.ouro || 0) >= custo;

      caixa(66, 270, 588, 50, 12, lib ? "#281838" : "#3b234d", "#d182e0", 3);
      ctx.textAlign = "left";
      ctx.fillStyle = lib ? "#f3d1ff" : "#ffd166"; ctx.font = "bold 13px sans-serif";
      ctx.fillText(
        lib
          ? `Chance de Fusão: ${fmtChance(ch)} · Skills Fundidas: ${(progresso.habilidadesFundidas || []).length}`
          : "Bloqueado · Desbloqueie 'Fusão de Habilidades' (Árvore: Anel 12 - Absorção)",
        82, 286
      );
      ctx.fillStyle = "#e6cfa3"; ctx.font = "11px sans-serif";
      ctx.fillText(
        lib
          ? `Tentativas: ${progresso.fusoesHabilidadesTentativas || 0} (não perde skills roubadas) · Treine Absorção/Alquimia até 100%!`
          : "Começa com chance baixíssima (0,05%) — treine Absorção/Alquimia até 100%!",
        82, 306
      );

      // Slot A
      caixa(66, 328, 214, 96, 12, hab1 ? "#331e47" : "#d9be8c", hab1 ? (hab1.cor || "#d182e0") : "#6e4726", 3);
      ctx.textAlign = "center";
      ctx.fillStyle = hab1 ? "#f3d1ff" : "#6e4726"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("1. HABILIDADE A", 173, 344);
      if (hab1) {
        const img1 = imgDe(`assets/skills/icons/${hab1.id}.png`);
        if (img1) desenharImgCover(img1, 78, 362, 42, 42, 8);
        ctx.textAlign = "left";
        ctx.fillStyle = hab1.cor || "#fff"; ctx.font = "bold 12px sans-serif";
        ctx.fillText(hab1.nome.slice(0, 19), img1 ? 126 : 80, 374);
        ctx.fillStyle = "#e6cfa3"; ctx.font = "10px sans-serif";
        ctx.fillText(hab1.origemNome, img1 ? 126 : 80, 393);
      } else {
        ctx.fillStyle = "#5e493b"; ctx.font = "bold 12px sans-serif";
        ctx.fillText("Escolha abaixo", 173, 382);
      }

      ctx.fillStyle = "#41220f"; ctx.textAlign = "center"; ctx.font = "900 22px sans-serif";
      ctx.fillText("×", 290, 376);

      // Slot B
      caixa(300, 328, 214, 96, 12, hab2 ? "#331e47" : "#d9be8c", hab2 ? (hab2.cor || "#d182e0") : "#6e4726", 3);
      ctx.textAlign = "center";
      ctx.fillStyle = hab2 ? "#f3d1ff" : "#6e4726"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("2. HABILIDADE B", 407, 344);
      if (hab2) {
        const img2 = imgDe(`assets/skills/icons/${hab2.id}.png`);
        if (img2) desenharImgCover(img2, 312, 362, 42, 42, 8);
        ctx.textAlign = "left";
        ctx.fillStyle = hab2.cor || "#fff"; ctx.font = "bold 12px sans-serif";
        ctx.fillText(hab2.nome.slice(0, 19), img2 ? 360 : 314, 374);
        ctx.fillStyle = "#e6cfa3"; ctx.font = "10px sans-serif";
        ctx.fillText(hab2.origemNome, img2 ? 360 : 314, 393);
      } else {
        ctx.fillStyle = "#5e493b"; ctx.font = "bold 12px sans-serif";
        ctx.fillText("Escolha outra skill", 407, 382);
      }

      // Botão FUNDIR
      caixa(522, 328, 132, 96, 12, !lib ? "#5a4654" : (pronto && temOuro ? "#8b2fc9" : "#705740"), "#f2c14e", 3);
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff"; ctx.font = "900 15px sans-serif";
      ctx.fillText(existente ? `EVOLUIR Nv.${existente.nivel + 1}` : "FUNDIR", 588, 355);
      ctx.font = "bold 13px sans-serif";
      ctx.fillStyle = pronto && !temOuro ? "#ff998c" : "#ffe066";
      ctx.fillText(hab1 && hab2 ? `${custo}g` : "---", 588, 381);
      ctx.fillStyle = "#f3d1ff"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(lib ? fmtChance(ch) : "Bloqueado", 588, 404);

      // Cabeçalho da lista
      ctx.textAlign = "left"; ctx.fillStyle = "#41220f"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(
        existente
          ? `Fusão Nv.${existente.nivel}: ${existente.nome.slice(0, 24)}`
          : "Skills Roubadas (combine 2 no [4]):",
        68, 445
      );
      caixa(422, 432, 134, 26, 8, lib ? "#6f229c" : "#6e5a47", "#41220f", 2);
      ctx.fillStyle = "#f8e8ff"; ctx.textAlign = "center"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("⚡ Auto-Fundir", 489, 445);
      caixa(564, 432, 90, 26, 8, "#8a5a2b", "#41220f", 2);
      ctx.fillStyle = "#f6e6c4"; ctx.textAlign = "center"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("Limpar", 609, 445);

      ctx.save(); ctx.beginPath(); ctx.rect(56, 464, 608, 222); ctx.clip();
      if (listaIds.length < 2) {
        ctx.textAlign = "center"; ctx.fillStyle = "#6e4726"; ctx.font = "bold 14px sans-serif";
        ctx.fillText(`Roube pelo menos 2 habilidades de monstros (você tem ${listaIds.length}).`, 360, 560);
      } else {
        listaIds.forEach((hId, i) => {
          const h = HABILIDADES_MONSTROS[hId];
          if (!h) return;
          const y = 468 + i * 52 - scrollBau;
          if (y + 46 < 464 || y > 688) return;
          const eh1 = h.id === hab1?.id;
          const eh2 = h.id === hab2?.id;
          caixa(66, y, 588, 46, 10, eh1 || eh2 ? "#3b234d" : "#e3c58e", eh1 ? "#f2c14e" : (eh2 ? "#d182e0" : h.cor), 2);
          const imgH = imgDe(`assets/skills/icons/${h.id}.png`);
          if (imgH) desenharImgCover(imgH, 74, y + 5, 36, 36, 6);
          ctx.textAlign = "left";
          ctx.fillStyle = eh1 || eh2 ? "#fff" : "#41220f"; ctx.font = "bold 13px sans-serif";
          ctx.fillText(`${h.nome} (${h.origemNome})`, imgH ? 118 : 82, y + 16);
          ctx.fillStyle = eh1 || eh2 ? "#e6cfa3" : "#5e493b"; ctx.font = "11px sans-serif";
          ctx.fillText(h.desc.slice(0, 56), imgH ? 118 : 82, y + 34);
          ctx.textAlign = "right"; ctx.font = "bold 11px sans-serif";
          if (eh1) { ctx.fillStyle = "#f2c14e"; ctx.fillText("SKILL A ✓", 640, y + 23); }
          else if (eh2) { ctx.fillStyle = "#f3d1ff"; ctx.fillText("SKILL B ✓", 640, y + 23); }
          else { ctx.fillStyle = "#2d6a22"; ctx.fillText(hab1 ? "USAR B" : "USAR A", 640, y + 23); }
        });
      }
      ctx.restore();
    }
    return;
  }
}

export function descreverEncanto(item) {
  if (!item) return "";
  const partes = [];
  if (item.fusao) partes.push(`★F${item.fusao}`);
  const e1 = item.encanto ? ENCANTAMENTO_POR_ID[item.encanto] : null;
  const e2 = item.encanto2 ? ENCANTAMENTO_POR_ID[item.encanto2] : null;
  if (e1) partes.push(e1.nome);
  if (e2) partes.push(e2.nome);
  return partes.length ? ` [${partes.join(" · ")}]` : "";
}
