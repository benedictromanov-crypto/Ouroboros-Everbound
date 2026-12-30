// ===== MOTOR DE ÁUDIO PROCEDURAL (WEB AUDIO API) =====
// Funciona 100% offline sem arquivos externos. Respeita desbloqueio automático por gesto do usuário.

let audioCtx = null;
let mudo = false;

function garantirCtx() {
  if (mudo) return null;
  if (!audioCtx && typeof window !== "undefined") {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function somEstaMudo() {
  return mudo;
}

export function definirMudo(valor) {
  mudo = Boolean(valor);
}

export function alternarMudo() {
  mudo = !mudo;
  if (!mudo) tocarSom("clique");
  return mudo;
}

function tom(freqIni, freqFim, dur, tipo = "sine", vol = 0.08, atraso = 0) {
  const c = garantirCtx();
  if (!c) return;
  try {
    const t0 = c.currentTime + atraso;
    const osc = c.createOscillator();
    const ganho = c.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(Math.max(40, freqIni), t0);
    if (freqFim !== freqIni) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqFim), t0 + dur);
    }
    ganho.gain.setValueAtTime(0.0001, t0);
    ganho.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(ganho);
    ganho.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch {
    // ignora falhas de áudio no iframe
  }
}

export function tocarSom(id) {
  if (mudo) return;
  switch (id) {
    case "soco":      tom(180, 75, 0.09, "triangle", 0.09); break;
    case "corte":     tom(620, 180, 0.11, "sawtooth", 0.055); break;
    case "flecha":    tom(840, 320, 0.08, "triangle", 0.06); break;
    case "magia":     tom(360, 780, 0.16, "sine", 0.06); break;
    case "acerto":    tom(150, 60, 0.07, "square", 0.045); break;
    case "crit":      tom(520, 980, 0.12, "triangle", 0.09); tom(780, 1240, 0.14, "sine", 0.06, 0.03); break;
    case "dano":      tom(140, 52, 0.18, "sawtooth", 0.10); break;
    case "morte":     tom(280, 90, 0.18, "triangle", 0.08); tom(420, 120, 0.15, "sine", 0.05, 0.05); break;
    case "loot":      tom(660, 990, 0.08, "sine", 0.06); break;
    case "ouro":      tom(880, 1320, 0.07, "sine", 0.06); tom(1320, 1760, 0.09, "sine", 0.05, 0.05); break;
    case "dash":      tom(420, 150, 0.12, "triangle", 0.06); break;
    case "skill":     tom(330, 660, 0.16, "sawtooth", 0.05); tom(495, 990, 0.18, "sine", 0.06, 0.05); break;
    case "escudo":    tom(440, 880, 0.25, "sine", 0.07); tom(660, 1100, 0.22, "triangle", 0.04, 0.06); break;
    case "levelup":
      tom(523, 523, 0.12, "triangle", 0.08, 0);
      tom(659, 659, 0.12, "triangle", 0.08, 0.10);
      tom(784, 784, 0.14, "triangle", 0.08, 0.20);
      tom(1046, 1046, 0.30, "sine", 0.10, 0.30);
      break;
    case "conquista":
      tom(587, 587, 0.10, "sine", 0.08, 0);
      tom(880, 880, 0.10, "sine", 0.08, 0.09);
      tom(1174, 1174, 0.24, "triangle", 0.09, 0.18);
      break;
    case "bau":
      tom(392, 587, 0.12, "triangle", 0.08, 0);
      tom(587, 880, 0.18, "sine", 0.09, 0.09);
      break;
    case "craft_ok":  tom(523, 784, 0.15, "triangle", 0.08); break;
    case "craft_perf":
      tom(523, 523, 0.09, "sine", 0.08, 0);
      tom(659, 659, 0.09, "sine", 0.08, 0.07);
      tom(1046, 1318, 0.28, "triangle", 0.10, 0.14);
      break;
    case "craft_fail": tom(220, 110, 0.22, "sawtooth", 0.07); break;
    case "boss":
      tom(110, 82, 0.45, "sawtooth", 0.08, 0);
      tom(82, 55, 0.55, "triangle", 0.10, 0.25);
      break;
    case "roubo":
      tom(440, 1320, 0.22, "sine", 0.09, 0);
      tom(660, 1760, 0.32, "triangle", 0.10, 0.12);
      tom(880, 1760, 0.40, "sine", 0.08, 0.24);
      break;
    case "clique":    tom(540, 420, 0.045, "sine", 0.04); break;
    case "compra":    tom(720, 1080, 0.10, "triangle", 0.07); break;
    case "erro":      tom(180, 140, 0.12, "square", 0.04); break;
    default: break;
  }
}
