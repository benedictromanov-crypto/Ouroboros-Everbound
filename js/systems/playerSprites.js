// ===== CARREGADOR LAZY E RENDERIZADOR DINÂMICO DE ROUPAS/ARMAS POR RANK =====
import {
  candidatosSpriteHeroi,
  candidatosSpriteArma,
  candidatosEmblemaRank
} from "../data/rankSystem.js";

// Cache por lista-chave: { img: HTMLImageElement | null, loading: boolean }
const cacheCadeia = new Map();

function resolverPrimeiraImagem(chave, candidatos) {
  if (!candidatos || candidatos.length === 0) return null;
  const hit = cacheCadeia.get(chave);
  if (hit) return hit.img;

  const estado = { img: null, loading: true };
  cacheCadeia.set(chave, estado);

  const tentar = (idx) => {
    if (idx >= candidatos.length) {
      estado.loading = false;
      estado.img = null;
      return;
    }
    const img = new Image();
    img.onload = () => {
      estado.img = img;
      estado.loading = false;
    };
    img.onerror = () => {
      tentar(idx + 1);
    };
    img.src = candidatos[idx];
  };
  tentar(0);
  return null;
}

export function obterSpriteHeroiRank(rank, pose = "idle", fallbackImg = null) {
  const chave = `hero:${rank.subSlug}:${pose}`;
  const img = resolverPrimeiraImagem(chave, candidatosSpriteHeroi(rank, pose));
  return img || fallbackImg;
}

export function obterSpriteArmaRank(subtipo, rank, pose = "idle") {
  if (!subtipo) return null;
  const chave = `wpn:${subtipo}:${rank.subSlug}:${pose}`;
  return resolverPrimeiraImagem(chave, candidatosSpriteArma(subtipo, rank, pose));
}

export function obterEmblemaRank(rank) {
  const chave = `badge:${rank.subSlug}`;
  return resolverPrimeiraImagem(chave, candidatosEmblemaRank(rank));
}

export function desenharHeroiCompleto(ctx, opts) {
  const {
    x, y, dir = 1, escala = 0.28, ancoraX = 512, ancoraY = 920,
    pose = "idle", rank, armaSubtipo = null, fallbackImg = null,
    alpha = 1, mostrarAura = true
  } = opts;

  const imgCorpo = obterSpriteHeroiRank(rank, pose, fallbackImg);
  const imgArma = obterSpriteArmaRank(armaSubtipo, rank, pose);

  // Aura visual sutil nos ranks E+ até EX
  if (mostrarAura && rank?.aura && alpha >= 0.8) {
    const pulso = 0.72 + Math.sin(performance.now() * 0.0055) * 0.28;
    const raio = 72 + Math.min(48, (rank.index || 0) * 1.8);
    ctx.save();
    ctx.globalAlpha = alpha * pulso * (rank.tier === "EX" ? 0.95 : 0.75);
    const g = ctx.createRadialGradient(x, y - 92 * (escala / 0.28), 10, x, y - 92 * (escala / 0.28), raio);
    g.addColorStop(0, rank.aura);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 92 * (escala / 0.28), raio, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(dir * escala, escala);
  if (imgCorpo) ctx.drawImage(imgCorpo, -ancoraX, -ancoraY);
  if (imgArma) ctx.drawImage(imgArma, -ancoraX, -ancoraY);
  ctx.restore();
}

export function desenharEmblemaRank(ctx, rank, cx, cy, r = 24) {
  const img = obterEmblemaRank(rank);
  ctx.save();
  if (img) {
    ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
    // Se estiver usando o emblema base do tier (sem sub-rank), exibe "-" ou "+" discreto no canto
    if (rank.sub) {
      ctx.fillStyle = "#1b120c";
      ctx.beginPath(); ctx.arc(cx + r * 0.62, cy - r * 0.56, Math.max(8, r * 0.34), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = rank.cor; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = rank.cor;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `bold ${Math.max(11, Math.round(r * 0.52))}px sans-serif`;
      ctx.fillText(rank.sub, cx + r * 0.62, cy - r * 0.56);
    }
    ctx.restore();
    return;
  }

  // Emblema vetorial elegante (fallback até o usuário subir os PNGs de assets/ui/ranks/)
  const g = ctx.createRadialGradient(cx, cy - r * 0.28, r * 0.1, cx, cy, r);
  g.addColorStop(0, "#4a2e1a");
  g.addColorStop(1, "#1f130c");
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = Math.max(2.5, r * 0.12);
  ctx.strokeStyle = rank.cor;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f6e6c4";
  ctx.font = `bold ${Math.max(8, Math.round(r * 0.30))}px sans-serif`;
  ctx.fillText("RANK", cx, cy - r * 0.40);

  ctx.fillStyle = rank.cor;
  const tam = rank.label.length >= 4 ? 0.42 : (rank.label.length === 3 ? 0.52 : 0.68);
  ctx.font = `900 ${Math.max(11, Math.round(r * tam))}px sans-serif`;
  ctx.fillText(rank.label, cx, cy + r * 0.14);
  ctx.restore();
}
