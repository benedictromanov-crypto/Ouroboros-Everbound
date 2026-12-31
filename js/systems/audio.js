// ===== MOTOR DE ÁUDIO PROCEDURAL (WEB AUDIO API) =====
// Funciona 100% offline sem arquivos externos. Respeita desbloqueio automático por gesto do usuário.

const AUDIO_KEY = "ouroboros_audio_config_v1";
let audioCtx = null;
let mudo = false;
let volume = 0.7;

try {
  if (typeof localStorage !== "undefined") {
    const salvo = JSON.parse(localStorage.getItem(AUDIO_KEY) || "null");
    if (salvo && typeof salvo === "object") {
      if (typeof salvo.mudo === "boolean") mudo = salvo.mudo;
      if (Number.isFinite(salvo.volume)) volume = Math.max(0, Math.min(1, salvo.volume));
    }
  }
} catch {
  // ignora indisponibilidade de storage
}

function salvarConfigAudio() {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(AUDIO_KEY, JSON.stringify({ mudo, volume }));
    }
  } catch {
    // ignora falhas de quota
  }
}

function garantirCtx() {
  if (mudo || volume <= 0.001) return null;
  if (!audioCtx && typeof window !== "undefined") {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function aplicarGanhoBGM() {
  if (!bgmGain || !audioCtx) return;
  try {
    const alvo = (mudo || volume <= 0.001 || !bgmModo) ? 0.0001 : Math.max(0.0001, volume * 0.24);
    bgmGain.gain.setTargetAtTime(alvo, audioCtx.currentTime, 0.12);
  } catch {
    // ignora
  }
}

export function somEstaMudo() {
  return mudo || volume <= 0.001;
}

export function obterVolume() {
  return volume;
}

export function definirVolume(valor, tocarPreview = false) {
  const v = Math.max(0, Math.min(1, Number(valor)));
  if (!Number.isFinite(v)) return volume;
  volume = Math.round(v * 100) / 100;
  if (volume > 0 && mudo) mudo = false;
  if (volume <= 0) mudo = true;
  salvarConfigAudio();
  aplicarGanhoBGM();
  if (tocarPreview && !mudo && volume > 0) tocarSom("clique");
  return volume;
}

export function ajustarVolume(delta, tocarPreview = true) {
  return definirVolume(volume + delta, tocarPreview);
}

export function definirMudo(valor) {
  mudo = Boolean(valor);
  if (!mudo && volume <= 0.001) volume = 0.5;
  salvarConfigAudio();
  aplicarGanhoBGM();
}

export function alternarMudo() {
  mudo = !mudo;
  if (!mudo && volume <= 0.001) volume = 0.5;
  salvarConfigAudio();
  aplicarGanhoBGM();
  if (!mudo) tocarSom("clique");
  return mudo;
}

// ===== TRILHA SONORA PROCEDURAL DINÂMICA (BGM) =====
let bgmGain = null;
let bgmFilter = null;
let bgmTimer = null;
let bgmModo = null;
let bgmStep = 0;

const TRILHAS = {
  vila: {
    bpm: 92,
    cutoff: 1100,
    waveMel: "triangle",
    waveBas: "sine",
    bass: [146.83, 146.83, 196.00, 196.00, 164.81, 164.81, 130.81, 146.83],
    mel:  [293.66, 0, 349.23, 440.00, 392.00, 0, 349.23, 329.63, 293.66, 329.63, 392.00, 0, 440.00, 392.00, 329.63, 293.66]
  },
  floresta: {
    bpm: 124,
    cutoff: 1450,
    waveMel: "triangle",
    waveBas: "sawtooth",
    bass: [110.00, 110.00, 130.81, 130.81, 146.83, 146.83, 130.81, 98.00],
    mel:  [220.00, 261.63, 329.63, 0, 392.00, 329.63, 293.66, 261.63, 293.66, 0, 349.23, 440.00, 392.00, 329.63, 261.63, 246.94]
  },
  miniboss: {
    bpm: 142,
    cutoff: 1850,
    waveMel: "sawtooth",
    waveBas: "square",
    bass: [98.00, 98.00, 116.54, 98.00, 130.81, 130.81, 110.00, 87.31],
    mel:  [196.00, 233.08, 293.66, 392.00, 349.23, 293.66, 261.63, 233.08, 261.63, 293.66, 349.23, 466.16, 440.00, 392.00, 293.66, 233.08]
  },
  boss: {
    bpm: 152,
    cutoff: 2100,
    waveMel: "sawtooth",
    waveBas: "sawtooth",
    bass: [82.41, 82.41, 98.00, 82.41, 110.00, 103.83, 98.00, 73.42],
    mel:  [164.81, 246.94, 329.63, 311.13, 293.66, 246.94, 220.00, 196.00, 246.94, 329.63, 392.00, 369.99, 329.63, 293.66, 246.94, 207.65]
  },
  quebra: {
    bpm: 138,
    cutoff: 1700,
    waveMel: "square",
    waveBas: "sawtooth",
    bass: [77.78, 77.78, 92.50, 116.54, 87.31, 77.78, 103.83, 69.30],
    mel:  [311.13, 0, 369.99, 466.16, 415.30, 369.99, 311.13, 277.18, 233.08, 277.18, 311.13, 415.30, 466.16, 0, 369.99, 311.13]
  }
};

function garantirNosBGM(c) {
  if (bgmGain && bgmFilter) return true;
  try {
    bgmFilter = c.createBiquadFilter();
    bgmFilter.type = "lowpass";
    bgmFilter.frequency.value = 1300;
    bgmFilter.Q.value = 1.2;
    bgmGain = c.createGain();
    bgmGain.gain.value = 0.0001;
    bgmFilter.connect(bgmGain);
    bgmGain.connect(c.destination);
    return true;
  } catch {
    return false;
  }
}

function notaBGM(freq, dur, tipo, vol, atraso = 0) {
  if (!freq || mudo || volume <= 0.001) return;
  const c = garantirCtx();
  if (!c || c.state !== "running" || !garantirNosBGM(c)) return;
  try {
    const t0 = c.currentTime + atraso;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(bgmFilter);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  } catch {
    // ignora
  }
}

function tickBGM() {
  const tr = bgmModo ? TRILHAS[bgmModo] : null;
  if (!tr || mudo || volume <= 0.001) return;
  const c = audioCtx;
  if (!c || c.state !== "running") return;
  garantirNosBGM(c);
  try { bgmFilter.frequency.setTargetAtTime(tr.cutoff, c.currentTime, 0.15); } catch {}
  aplicarGanhoBGM();

  const stepDur = (60 / tr.bpm) / 2;
  const idx = bgmStep;
  bgmStep = (bgmStep + 1) % tr.mel.length;

  const melF = tr.mel[idx];
  if (melF > 0) notaBGM(melF, stepDur * 0.88, tr.waveMel, bgmModo === "vila" ? 0.13 : 0.095);

  if (idx % 2 === 0) {
    const basF = tr.bass[(idx >> 1) % tr.bass.length];
    notaBGM(basF, stepDur * 1.75, tr.waveBas, bgmModo === "vila" ? 0.16 : 0.12);
    // Pulso rítmico sutil em combate
    if (bgmModo !== "vila" && (idx % 4 === 0 || bgmModo === "boss" || bgmModo === "miniboss")) {
      notaBGM(bgmModo === "boss" ? 58 : 66, 0.08, "sine", 0.18);
    }
  }
}

function reiniciarLoopBGM() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
  const tr = bgmModo ? TRILHAS[bgmModo] : null;
  if (!tr) return;
  const intervalMs = Math.round(((60 / tr.bpm) / 2) * 1000);
  bgmTimer = setInterval(tickBGM, intervalMs);
}

export function definirTrilha(modo) {
  const novo = modo && TRILHAS[modo] ? modo : null;
  if (novo === bgmModo) return;
  bgmModo = novo;
  bgmStep = 0;
  aplicarGanhoBGM();
  reiniciarLoopBGM();
}

function tom(freqIni, freqFim, dur, tipo = "sine", vol = 0.08, atraso = 0) {
  const c = garantirCtx();
  if (!c) return;
  try {
    const t0 = c.currentTime + atraso;
    const osc = c.createOscillator();
    const ganho = c.createGain();
    const pico = Math.max(0.0001, vol * volume);
    osc.type = tipo;
    osc.frequency.setValueAtTime(Math.max(40, freqIni), t0);
    if (freqFim !== freqIni) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqFim), t0 + dur);
    }
    ganho.gain.setValueAtTime(0.0001, t0);
    ganho.gain.linearRampToValueAtTime(pico, t0 + 0.012);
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
  if (mudo || volume <= 0.001) return;
  switch (id) {
    case "soco":           tom(180, 75, 0.09, "triangle", 0.09); break;
    case "corte":          tom(620, 180, 0.11, "sawtooth", 0.055); break;
    case "combo_sword":    tom(540, 190, 0.10, "sawtooth", 0.06); tom(780, 420, 0.06, "triangle", 0.035, 0.02); break;
    case "combo_dagger":   tom(1080, 420, 0.065, "triangle", 0.055); tom(1380, 620, 0.055, "sine", 0.04, 0.025); break;
    case "combo_axe":      tom(160, 58, 0.17, "sawtooth", 0.095); tom(240, 90, 0.12, "square", 0.04, 0.01); break;
    case "combo_bow":      tom(920, 340, 0.08, "triangle", 0.06); tom(1200, 620, 0.04, "sine", 0.03); break;
    case "combo_staff":    tom(400, 920, 0.15, "sine", 0.06); tom(620, 1180, 0.12, "triangle", 0.04, 0.02); break;
    case "parry_stance":   tom(420, 620, 0.08, "triangle", 0.055); break;
    case "parry_ok":
      tom(880, 1320, 0.14, "triangle", 0.12, 0);
      tom(1320, 1980, 0.22, "sine", 0.11, 0.02);
      tom(220, 82, 0.18, "sawtooth", 0.07, 0);
      break;
    case "charge_tick":    tom(580, 880, 0.09, "sine", 0.065); tom(880, 1180, 0.08, "triangle", 0.04, 0.03); break;
    case "charge_release":
      tom(240, 740, 0.16, "sawtooth", 0.08, 0);
      tom(140, 54, 0.22, "triangle", 0.10, 0.02);
      break;
    case "miniboss":
      tom(146, 110, 0.32, "sawtooth", 0.09, 0);
      tom(110, 73, 0.42, "triangle", 0.11, 0.16);
      tom(440, 293, 0.26, "square", 0.05, 0.04);
      break;
    case "sala_especial":
      tom(523, 659, 0.12, "triangle", 0.08, 0);
      tom(659, 784, 0.12, "triangle", 0.08, 0.08);
      tom(1046, 1318, 0.24, "sine", 0.09, 0.16);
      break;
    case "flecha":         tom(840, 320, 0.08, "triangle", 0.06); break;
    case "magia":          tom(360, 780, 0.16, "sine", 0.06); break;
    case "acerto":         tom(150, 60, 0.07, "square", 0.045); break;
    case "crit":           tom(520, 980, 0.12, "triangle", 0.09); tom(780, 1240, 0.14, "sine", 0.06, 0.03); break;
    case "dano":           tom(140, 52, 0.18, "sawtooth", 0.10); break;
    case "morte":          tom(280, 90, 0.18, "triangle", 0.08); tom(420, 120, 0.15, "sine", 0.05, 0.05); break;
    case "loot":           tom(660, 990, 0.08, "sine", 0.06); break;
    case "ouro":           tom(880, 1320, 0.07, "sine", 0.06); tom(1320, 1760, 0.09, "sine", 0.05, 0.05); break;
    case "dash":           tom(420, 150, 0.12, "triangle", 0.06); break;
    case "skill":          tom(330, 660, 0.16, "sawtooth", 0.05); tom(495, 990, 0.18, "sine", 0.06, 0.05); break;
    case "escudo":         tom(440, 880, 0.25, "sine", 0.07); tom(660, 1100, 0.22, "triangle", 0.04, 0.06); break;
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
    case "craft_ok":       tom(523, 784, 0.15, "triangle", 0.08); break;
    case "craft_perf":
      tom(523, 523, 0.09, "sine", 0.08, 0);
      tom(659, 659, 0.09, "sine", 0.08, 0.07);
      tom(1046, 1318, 0.28, "triangle", 0.10, 0.14);
      break;
    case "craft_fail":     tom(220, 110, 0.22, "sawtooth", 0.07); break;
    case "boss":
      tom(110, 82, 0.45, "sawtooth", 0.08, 0);
      tom(82, 55, 0.55, "triangle", 0.10, 0.25);
      break;
    case "roubo":
      tom(440, 1320, 0.22, "sine", 0.09, 0);
      tom(660, 1760, 0.32, "triangle", 0.10, 0.12);
      tom(880, 1760, 0.40, "sine", 0.08, 0.24);
      break;
    case "clique":         tom(540, 420, 0.045, "sine", 0.04); break;
    case "compra":         tom(720, 1080, 0.10, "triangle", 0.07); break;
    case "erro":           tom(180, 140, 0.12, "square", 0.04); break;
    default: break;
  }
}
