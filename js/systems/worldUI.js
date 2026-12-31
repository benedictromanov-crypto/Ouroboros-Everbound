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
  { id: "abismo",     nome: "Abismo" }
];

export function maxScrollAbaExtra(aba, progresso) {
  if (aba === "rank") return Math.max(0, RANKS.length * 44 - 165);
  if (aba === "pets") return Math.max(0, PETS.length * 88 - 370);
  if (aba === "bestiario") return Math.max(0, LISTA_INIMIGOS.length * 76 - 410);
  if (aba === "missoes") return Math.max(0, (progresso.contratos?.length || 0) * 102 - 220);
  if (aba === "loja") return Math.max(0, ITENS_LOJA.length * 72 - 400);
  if (aba === "conquistas") return Math.max(0, CONQUISTAS.length * 64 - 410);
  if (aba === "altar") return Math.max(0, TITULOS.length * 56 - 200);
  if (aba === "abismo") return Math.max(0, RELIQUIAS_RUN.length * 58 - 188);
  return 0;
}

export function desenharAbaExtra(ctx, aba, scrollBau, progresso, helpers) {
  const {
    caixa, circulo, formatarNum, calcularCristaisGanhoAsc, obterImgInimigo,
    desenharEmblemaRank, desenharHeroiPreview, obterArmaSubtipoEquipada, confirmandoRankUp,
    obterImgCaminho, obterImgMaterial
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
    const imgGuilda = imgDe("assets/characters/npcs/guild_receptionist/portrait.png");
    const gx = imgGuilda ? 162 : 84;
    if (imgGuilda) {
      desenharImgCover(imgGuilda, 78, 240, 72, 72, 12);
      ctx.strokeStyle = "#f2c14e"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(78, 240, 72, 72, 12); ctx.stroke();
    }
    ctx.textAlign = "left";
    ctx.fillStyle = "#f2c14e"; ctx.font = "900 16px sans-serif";
    ctx.fillText(`MISSÃO DA GUILDA — FASE ${mg?.fase || 1}`, gx, 250);
    ctx.fillStyle = "#f6e6c4"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(
      mg ? `Elimine ${mg.meta}× ${mg.alvoNome} (${Math.min(mg.progresso, mg.meta)}/${mg.meta})` : "Sem missão ativa",
      gx, 274
    );
    ctx.fillStyle = "#e6cfa3"; ctx.font = "12px sans-serif";
    const multRecomp = qd ? 3 : 1;
    ctx.fillText(
      mg ? `Bioma: ${biomaInfo?.nome || "Floresta"} · +${mg.ouro * multRecomp}g · +${mg.xp * multRecomp} XP · +${mg.pts * multRecomp} pt${qd ? " (3× QD!)" : ""}` : "",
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
    ctx.fillText(mgDone ? "COMPLETAR!" : "SELEC. BIOMA", 560, 325);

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
    const imgMerc = imgDe("assets/characters/npcs/merchant/portrait.png");
    const imgOuroL = imgDe("assets/ui/icons/ouro.png");
    if (imgMerc) {
      desenharImgCover(imgMerc, 74, 236, 36, 36, 8);
    } else if (imgOuroL) {
      ctx.drawImage(imgOuroL, 78, 242, 24, 24);
    }
    ctx.fillStyle = "#f2c14e"; ctx.textAlign = "left"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`Ouro: ${progresso.ouro || 0}g`, (imgMerc || imgOuroL) ? 118 : 84, 254);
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
  }
}

export function descreverEncanto(item) {
  if (!item?.encanto) return "";
  const e = ENCANTAMENTO_POR_ID[item.encanto];
  return e ? ` [${e.nome}]` : "";
}
