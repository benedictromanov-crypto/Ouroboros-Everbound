// ===== UI MODULAR DO MENU EXPANDIDO (Pets, Bestiário, Missões, Loja, Conquistas, Altar) =====
import { INIMIGOS_DATA, LISTA_INIMIGOS } from "../data/enemies.js";
import {
  PETS, TITULOS, ITENS_LOJA, CONQUISTAS,
  maestriaInimigo, ENCANTAMENTO_POR_ID
} from "../data/worldData.js";

export const ABAS_BAU = [
  { id: "status",     nome: "Status" },
  { id: "equipamentos", nome: "Itens" },
  { id: "materiais",  nome: "Mat." },
  { id: "habilidades",nome: "Hab." },
  { id: "pets",       nome: "Pets" },
  { id: "bestiario",  nome: "Best." },
  { id: "missoes",    nome: "Missões" },
  { id: "loja",       nome: "Loja" },
  { id: "conquistas", nome: "Troféus" },
  { id: "altar",      nome: "Altar" }
];

export function maxScrollAbaExtra(aba, progresso) {
  if (aba === "pets") return Math.max(0, PETS.length * 88 - 370);
  if (aba === "bestiario") return Math.max(0, LISTA_INIMIGOS.length * 76 - 410);
  if (aba === "missoes") return Math.max(0, (progresso.contratos?.length || 0) * 110 - 300);
  if (aba === "loja") return Math.max(0, ITENS_LOJA.length * 72 - 400);
  if (aba === "conquistas") return Math.max(0, CONQUISTAS.length * 64 - 410);
  if (aba === "altar") return Math.max(0, TITULOS.length * 56 - 200);
  return 0;
}

export function desenharAbaExtra(ctx, aba, scrollBau, progresso, helpers) {
  const { caixa, circulo, formatarNum, calcularCristaisGanhoAsc, obterImgInimigo } = helpers;

  if (aba === "pets") {
    caixa(66, 232, 588, 48, 12, "#e3c58e", "#6e4726", 3);
    ctx.fillStyle = "#41220f"; ctx.textAlign = "left"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`Ouro: ${progresso.ouro || 0}g · Pets: ${(progresso.petsDesbloqueados || []).length}/${PETS.length}`, 84, 256);
    ctx.fillStyle = "#6e4726"; ctx.textAlign = "right"; ctx.font = "bold 13px sans-serif";
    ctx.fillText("Toque: Adotar / Equipar / +Nv", 638, 256);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 286, 608, 400); ctx.clip();
    PETS.forEach((pet, i) => {
      const y = 294 + i * 86 - scrollBau;
      if (y + 76 < 286 || y > 690) return;
      const tem = (progresso.petsDesbloqueados || []).includes(pet.id);
      const eq = progresso.petEquipado === pet.id;
      const nv = progresso.petNiveis?.[pet.id] || 1;
      const custoUp = Math.round(90 * Math.pow(1.42, nv - 1));
      caixa(66, y, 588, 76, 14, eq ? "#4a2e1a" : (tem ? "#e3c58e" : "#cbb38a"), eq ? "#f2c14e" : pet.cor, 3);
      circulo(102, y + 38, 22, pet.cor, "#2b190e", 3);
      ctx.fillStyle = "#2b190e"; ctx.textAlign = "center"; ctx.font = "bold 18px sans-serif";
      ctx.fillText(pet.nome[0], 102, y + 39);

      ctx.textAlign = "left";
      ctx.fillStyle = eq ? "#f2c14e" : "#41220f"; ctx.font = "bold 16px sans-serif";
      ctx.fillText(`${pet.nome} · ${pet.papel}${tem ? ` (Nv.${nv})` : ""}`, 136, y + 23);
      ctx.fillStyle = eq ? "#e6cfa3" : "#5e493b"; ctx.font = "12px sans-serif";
      ctx.fillText(pet.desc.slice(0, 62), 136, y + 50);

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
    caixa(66, 232, 588, 48, 12, "#e3c58e", "#6e4726", 3);
    ctx.fillStyle = "#41220f"; ctx.textAlign = "left"; ctx.font = "bold 15px sans-serif";
    ctx.fillText(`Contratos da Guilda · Feitos: ${progresso.contratosCompletos || 0}`, 84, 256);
    caixa(492, 238, 150, 36, 10, "#8a5a2b", "#2b190e", 2);
    ctx.fillStyle = "#f6e6c4"; ctx.textAlign = "center"; ctx.font = "bold 12px sans-serif";
    ctx.fillText("Novos (80g)", 567, 256);

    (progresso.contratos || []).forEach((q, i) => {
      const y = 294 + i * 124;
      const done = q.progresso >= q.meta;
      caixa(66, y, 588, 108, 14, q.resgatada ? "#cbb38a" : (done ? "#d4edc2" : "#e3c58e"), done ? "#2d6a22" : "#6e4726", 3);
      ctx.textAlign = "left";
      ctx.fillStyle = "#41220f"; ctx.font = "bold 18px sans-serif";
      ctx.fillText(`${q.nome} (${Math.min(q.progresso, q.meta)}/${q.meta})`, 84, y + 26);
      ctx.fillStyle = "#5e493b"; ctx.font = "13px sans-serif";
      ctx.fillText(`${q.desc} · Recomp: ${q.ouro}g, ${q.xp} XP${q.pts ? `, +${q.pts} pt` : ""}`, 84, y + 54);

      const frac = Math.max(0, Math.min(1, q.progresso / Math.max(1, q.meta)));
      caixa(84, y + 72, 390, 18, 8, "#4a2518", "#2b190e", 2);
      if (frac > 0) {
        ctx.save(); ctx.beginPath(); ctx.roundRect(84, y + 72, 390, 18, 8); ctx.clip();
        ctx.fillStyle = done ? "#6ec94b" : "#f2c14e";
        ctx.fillRect(84, y + 72, 390 * frac, 18); ctx.restore();
      }

      caixa(494, y + 56, 144, 38, 10, q.resgatada ? "#7a6855" : (done ? "#2d6a22" : "#8a5a2b"), "#2b190e", 2);
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "bold 13px sans-serif";
      ctx.fillText(q.resgatada ? "RESGATADO" : (done ? "RESGATAR!" : "EM CURSO"), 566, y + 75);
    });
    return;
  }

  if (aba === "loja") {
    caixa(66, 232, 588, 44, 12, "#4a2e1a", "#f2c14e", 3);
    ctx.fillStyle = "#f2c14e"; ctx.textAlign = "left"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`Ouro: ${progresso.ouro || 0}g`, 84, 254);
    ctx.fillStyle = "#e6cfa3"; ctx.textAlign = "right"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(`Refino: ${progresso.pedrasRefino || 0} · Encantos: ${progresso.pergEncanto || 0} · Chaves: ${progresso.chavesTesouro || 0}`, 638, 254);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 282, 608, 404); ctx.clip();
    ITENS_LOJA.forEach((it, i) => {
      const y = 288 + i * 70 - scrollBau;
      if (y + 62 < 282 || y > 690) return;
      const pode = (progresso.ouro || 0) >= it.preco;
      caixa(66, y, 588, 62, 12, "#e3c58e", it.cor, 3);
      ctx.textAlign = "left";
      ctx.fillStyle = "#41220f"; ctx.font = "bold 16px sans-serif";
      ctx.fillText(it.nome, 84, y + 21);
      ctx.fillStyle = "#5e493b"; ctx.font = "12px sans-serif";
      ctx.fillText(it.desc, 84, y + 43);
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
      ctx.textAlign = "left";
      ctx.fillStyle = ok ? "#2d6a22" : "#41220f"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${ok ? "★" : "☆"} ${c.nome}`, 84, y + 18);
      ctx.fillStyle = "#5e493b"; ctx.font = "11px sans-serif";
      ctx.fillText(c.desc, 84, y + 38);
      ctx.textAlign = "right"; ctx.fillStyle = ok ? "#2d6a22" : "#6e4726"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(`+${c.ouro}g${c.pts ? ` +${c.pts}pt` : ""}${c.xp ? ` +${c.xp}XP` : ""}`, 638, y + 27);
    });
    ctx.restore();
    return;
  }

  if (aba === "altar") {
    const ganho = calcularCristaisGanhoAsc();
    const podeAsc = (progresso.nivel || 1) >= 15 || (progresso.bossesDerrotados || 0) >= 1;
    const multAsc = 1 + (progresso.cristaisAsc || 0) * 0.25;

    caixa(66, 234, 588, 174, 16, "#3b234d", "#d182e0", 4);
    ctx.textAlign = "center";
    ctx.fillStyle = "#f2c14e"; ctx.font = "bold 22px sans-serif";
    ctx.fillText("Altar da Ascensão Ouroboros", 360, 264);
    ctx.fillStyle = "#f3d1ff"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(`Ascensões: ${progresso.ascensoes || 0} · Cristais: ${progresso.cristaisAsc || 0} (Bônus global: ×${multAsc.toFixed(2)})`, 360, 294);
    ctx.fillStyle = "#e6cfa3"; ctx.font = "12px sans-serif";
    ctx.fillText("Requer Nv.15+ ou derrotar o Boss. Reinicia Nv/XP/Ouro mantendo Árvore, Pets,", 360, 322);
    ctx.fillText("Habilidades Roubadas, Itens, Bestiário e Conquistas — e multiplica tudo!", 360, 340);
    caixa(200, 356, 320, 40, 12, podeAsc ? "#9c3fd9" : "#6e5a78", "#f2c14e", 3);
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif";
    ctx.fillText(podeAsc ? `Ascender (+${ganho} Cristais)` : "Alcance Nv.15 ou vença o Boss", 360, 376);

    ctx.textAlign = "left"; ctx.fillStyle = "#41220f"; ctx.font = "bold 16px sans-serif";
    ctx.fillText("Títulos (clique para equipar):", 68, 430);

    ctx.save(); ctx.beginPath(); ctx.rect(56, 444, 608, 240); ctx.clip();
    TITULOS.forEach((t, i) => {
      const y = 450 + i * 54 - scrollBau;
      if (y + 46 < 444 || y > 688) return;
      const lib = t.check(progresso);
      const eq = progresso.tituloEquipado === t.id;
      caixa(66, y, 588, 46, 10, eq ? "#4a2e1a" : (lib ? "#e3c58e" : "#cbb38a"), eq ? "#f2c14e" : (lib ? t.cor : "#7a6855"), 2);
      ctx.textAlign = "left"; ctx.fillStyle = eq ? "#f2c14e" : (lib ? "#41220f" : "#6b5a49");
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${t.nome} (${t.req})`, 84, y + 23);
      ctx.textAlign = "right"; ctx.fillStyle = eq ? "#a6f08c" : (lib ? "#2d6a22" : "#7a6855");
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(eq ? "EQUIPADO" : (lib ? "EQUIPAR" : "BLOQUEADO"), 638, y + 23);
    });
    ctx.restore();
  }
}

export function descreverEncanto(item) {
  if (!item?.encanto) return "";
  const e = ENCANTAMENTO_POR_ID[item.encanto];
  return e ? ` [${e.nome}]` : "";
}
