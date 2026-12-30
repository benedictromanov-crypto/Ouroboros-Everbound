// ===== ÍCONES DE MATERIAIS E RECEITAS (PNG REAL + FALLBACK PROCEDURAL) =====
import { MATERIAIS } from "../data/materials.js";

export function desenharIconeMaterial(ctx, id, cx, cy, tam, spriteImg = null) {
  if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.drawImage(spriteImg, -tam * 0.58, -tam * 0.58, tam * 1.16, tam * 1.16);
    ctx.restore();
    return;
  }

  const info = MATERIAIS[id] || { cor: "#b8b0a0", brilho: "#ffffff", categoria: "drops" };
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = Math.max(2, tam * 0.13);
  ctx.strokeStyle = "#41220f";

  if (id === "gosma_verde" || id === "nucleo_gelatinoso") {
    ctx.beginPath();
    ctx.arc(0, 0, tam * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = info.cor;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-tam * 0.14, -tam * 0.14, tam * 0.13, 0, Math.PI * 2);
    ctx.fillStyle = info.brilho;
    ctx.fill();
  } else if (info.categoria === "herbs") {
    ctx.fillStyle = info.cor;
    ctx.beginPath();
    ctx.ellipse(-tam * 0.16, 0, tam * 0.2, tam * 0.4, -0.48, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = info.brilho;
    ctx.beginPath();
    ctx.ellipse(tam * 0.16, 0, tam * 0.18, tam * 0.36, 0.48, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (info.categoria === "woods") {
    ctx.rotate(-0.42);
    ctx.beginPath();
    ctx.roundRect(-tam * 0.46, -tam * 0.15, tam * 0.92, tam * 0.3, tam * 0.09);
    ctx.fillStyle = info.cor;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = info.brilho;
    ctx.fillRect(-tam * 0.14, -tam * 0.08, tam * 0.28, tam * 0.07);
  } else if (info.categoria === "ores") {
    ctx.beginPath();
    ctx.moveTo(0, -tam * 0.44);
    ctx.lineTo(tam * 0.42, -tam * 0.08);
    ctx.lineTo(tam * 0.28, tam * 0.4);
    ctx.lineTo(-tam * 0.28, tam * 0.4);
    ctx.lineTo(-tam * 0.42, -tam * 0.08);
    ctx.closePath();
    ctx.fillStyle = info.cor;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = info.brilho;
    ctx.beginPath();
    ctx.arc(-tam * 0.12, -tam * 0.12, tam * 0.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (info.categoria === "arcane") {
    ctx.beginPath();
    ctx.moveTo(0, -tam * 0.48);
    ctx.lineTo(tam * 0.36, 0);
    ctx.lineTo(0, tam * 0.48);
    ctx.lineTo(-tam * 0.36, 0);
    ctx.closePath();
    ctx.fillStyle = info.cor;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = info.brilho;
    ctx.beginPath();
    ctx.arc(0, -tam * 0.08, tam * 0.1, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(-tam * 0.36, -tam * 0.32, tam * 0.72, tam * 0.64, tam * 0.16);
    ctx.fillStyle = info.cor;
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export function desenharIconeReceita(ctx, receita, cx, cy, tam, qualidade = "meia_boca", spriteImg = null) {
  // Se você já subiu o PNG específico dessa qualidade e ativou a receita (ativo: true), usa a imagem real!
  if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
    ctx.save();
    ctx.translate(cx, cy);
    if (qualidade === "perfeito") {
      const grad = ctx.createRadialGradient(0, 0, tam * 0.1, 0, 0, tam * 0.65);
      grad.addColorStop(0, "rgba(242, 193, 78, 0.55)");
      grad.addColorStop(1, "rgba(242, 193, 78, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(0, 0, tam * 0.65, 0, Math.PI * 2); ctx.fill();
    }
    ctx.drawImage(spriteImg, -tam * 0.52, -tam * 0.52, tam * 1.04, tam * 1.04);
    ctx.restore();
    return;
  }

  const ehHorrivel = qualidade === "horrivel";
  const ehPerfeito = qualidade === "perfeito";

  ctx.save();
  ctx.translate(cx, cy);

  // Aura dourada atrás de itens Perfeitos
  if (ehPerfeito) {
    const grad = ctx.createRadialGradient(0, 0, tam * 0.08, 0, 0, tam * 0.62);
    grad.addColorStop(0, "rgba(242, 193, 78, 0.60)");
    grad.addColorStop(1, "rgba(242, 193, 78, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(0, 0, tam * 0.62, 0, Math.PI * 2); ctx.fill();
  }

  // Itens Horríveis ficam tortos e com visual opaco/enferrujado
  if (ehHorrivel) {
    ctx.rotate(0.18);
    ctx.filter = "saturate(0.45) brightness(0.84)";
  } else if (ehPerfeito) {
    ctx.filter = "brightness(1.12) saturate(1.18)";
  }

  ctx.lineWidth = Math.max(2, tam * 0.11);
  ctx.strokeStyle = ehPerfeito ? "#6e4608" : (ehHorrivel ? "#2e241f" : "#41220f");
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const st = receita.subtipo;
  if (st === "sword" || st === "dagger") {
    ctx.rotate(-0.65);
    ctx.fillStyle = ehPerfeito ? "#eef7ff" : (ehHorrivel ? "#9b8e84" : "#cfd8e3");
    ctx.beginPath();
    ctx.moveTo(-tam * 0.08, tam * 0.12);
    if (ehHorrivel) {
      // Lâmina lascada/dentada
      ctx.lineTo(-tam * 0.08, -tam * 0.08);
      ctx.lineTo(-tam * 0.01, -tam * 0.13);
      ctx.lineTo(-tam * 0.09, -tam * 0.22);
      ctx.lineTo(-tam * 0.07, -tam * 0.36);
      ctx.lineTo(tam * 0.03, -tam * 0.42);
      ctx.lineTo(tam * 0.08, -tam * 0.28);
      ctx.lineTo(tam * 0.02, -tam * 0.20);
      ctx.lineTo(tam * 0.08, -tam * 0.11);
    } else {
      ctx.lineTo(-tam * 0.08, -tam * 0.42);
      ctx.lineTo(0, -tam * 0.54);
      ctx.lineTo(tam * 0.08, -tam * 0.42);
    }
    ctx.lineTo(tam * 0.08, tam * 0.12);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = ehPerfeito ? "#f7cb52" : (ehHorrivel ? "#785a3a" : "#d9a230");
    ctx.fillRect(-tam * 0.24, tam * 0.1, tam * 0.48, tam * 0.1);
    ctx.strokeRect(-tam * 0.24, tam * 0.1, tam * 0.48, tam * 0.1);
  } else if (st === "axe") {
    ctx.fillStyle = ehHorrivel ? "#5e432e" : "#8a5a2b";
    ctx.fillRect(-tam * 0.07, -tam * 0.44, tam * 0.14, tam * 0.88);
    ctx.strokeRect(-tam * 0.07, -tam * 0.44, tam * 0.14, tam * 0.88);
    ctx.fillStyle = ehPerfeito ? "#dcebf7" : (ehHorrivel ? "#80756e" : "#9aa7b8");
    ctx.beginPath();
    ctx.arc(tam * 0.12, -tam * 0.24, tam * 0.24, -1.2, 1.2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (st === "bow") {
    ctx.beginPath();
    ctx.arc(-tam * 0.1, 0, tam * 0.42, -1.1, 1.1);
    ctx.strokeStyle = ehPerfeito ? "#b87a38" : (ehHorrivel ? "#57402f" : "#8a5a2b");
    ctx.lineWidth = Math.max(3, tam * 0.12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tam * 0.08, -tam * 0.37);
    if (ehHorrivel) ctx.lineTo(tam * 0.01, 0); // corda frouxa
    ctx.lineTo(tam * 0.08, tam * 0.37);
    ctx.strokeStyle = ehPerfeito ? "#fff4c2" : "#f6e6c4";
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (st === "staff") {
    ctx.strokeStyle = ehPerfeito ? "#a86c32" : (ehHorrivel ? "#57402f" : "#8a5a2b");
    ctx.lineWidth = Math.max(3, tam * 0.12);
    ctx.beginPath();
    ctx.moveTo(-tam * 0.25, tam * 0.42);
    ctx.lineTo(tam * 0.2, -tam * 0.32);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(tam * 0.22, -tam * 0.34, ehHorrivel ? tam * 0.11 : tam * 0.15, 0, Math.PI * 2);
    ctx.fillStyle = ehPerfeito ? "#8ce8ff" : (ehHorrivel ? "#6d7d87" : "#5cb8e6");
    ctx.fill(); ctx.stroke();
  } else if (st === "shield") {
    ctx.fillStyle = ehPerfeito ? "#b8c7d9" : (ehHorrivel ? "#6e655e" : "#7a8694");
    ctx.beginPath();
    ctx.moveTo(0, -tam * 0.42);
    ctx.lineTo(tam * 0.36, -tam * 0.28);
    ctx.lineTo(tam * 0.28, tam * 0.16);
    ctx.lineTo(0, tam * 0.46);
    ctx.lineTo(-tam * 0.28, tam * 0.16);
    ctx.lineTo(-tam * 0.36, -tam * 0.28);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (st === "light" || st === "medium" || st === "heavy") {
    ctx.fillStyle = st === "heavy" ? "#5d6775" : (st === "medium" ? "#8c5c3e" : "#4b8558");
    ctx.beginPath();
    ctx.roundRect(-tam * 0.32, -tam * 0.34, tam * 0.64, tam * 0.72, tam * 0.12);
    ctx.fill(); ctx.stroke();
  } else if (st === "potion") {
    ctx.fillStyle = ehPerfeito ? "#ff5247" : (ehHorrivel ? "#7a4a45" : "#c93a32");
    ctx.beginPath();
    ctx.arc(0, tam * 0.12, tam * 0.32, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f0d8a8";
    ctx.fillRect(-tam * 0.12, -tam * 0.36, tam * 0.24, tam * 0.2);
    ctx.strokeRect(-tam * 0.12, -tam * 0.36, tam * 0.24, tam * 0.2);
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, tam * 0.28, 0, Math.PI * 2);
    ctx.strokeStyle = ehPerfeito ? "#ffe066" : (ehHorrivel ? "#8a7a60" : "#f2c14e");
    ctx.lineWidth = Math.max(3, tam * 0.12);
    ctx.stroke();
  }

  ctx.filter = "none";

  // Rachaduras visíveis sobre itens Horríveis
  if (ehHorrivel) {
    ctx.strokeStyle = "#1f1510";
    ctx.lineWidth = Math.max(1.5, tam * 0.05);
    ctx.beginPath();
    ctx.moveTo(-tam * 0.18, -tam * 0.14);
    ctx.lineTo(0, -tam * 0.02);
    ctx.lineTo(-tam * 0.08, tam * 0.12);
    ctx.lineTo(tam * 0.14, tam * 0.24);
    ctx.stroke();
  }

  // Brilho estelar em itens Perfeitos
  if (ehPerfeito) {
    ctx.fillStyle = "#fff8c4";
    const sx = tam * 0.28, sy = -tam * 0.28, sr = tam * 0.14;
    ctx.beginPath();
    ctx.moveTo(sx, sy - sr);
    ctx.lineTo(sx + sr * 0.32, sy - sr * 0.32);
    ctx.lineTo(sx + sr, sy);
    ctx.lineTo(sx + sr * 0.32, sy + sr * 0.32);
    ctx.lineTo(sx, sy + sr);
    ctx.lineTo(sx - sr * 0.32, sy + sr * 0.32);
    ctx.lineTo(sx - sr, sy);
    ctx.lineTo(sx - sr * 0.32, sy - sr * 0.32);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}
