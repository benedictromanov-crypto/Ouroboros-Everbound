// ===== MOTOR DE ÁUDIO & TRILHA SONORA (WEB AUDIO API + WAV BGM/SFX) =====

const BGM_ARQUIVOS = {
  vila:                "assets/audio/bgm/bgm_vila.wav",
  floresta:            "assets/audio/bgm/bgm_floresta.wav",
  caverna:             "assets/audio/bgm/bgm_caverna.wav",
  ruinas:              "assets/audio/bgm/bgm_ruinas.wav",
  boss:                "assets/audio/bgm/bgm_boss.wav",
  quebra_dimensional:  "assets/audio/bgm/bgm_quebra_dimensional.wav",
  arvore:              "assets/audio/bgm/bgm_arvore.wav",
  bancada:             "assets/audio/bgm/bgm_bancada.wav"
};

const SFX_ARQUIVOS = {
  vortex: "assets/audio/sfx/sfx_realidade_rachando_vortex.wav"
};

const BGM_VOLUME = {
  vila: 0.30,
  floresta: 0.28,
  caverna: 0.30,
  ruinas: 0.28,
  boss: 0.34,
  quebra_dimensional: 0.34,
  arvore: 0.30,
  bancada: 0.28
};

let audioCtx = null;
let mudo = false;
let desbloqueado = false;

const bufferCache = new Map();
const fetchPromises = new Map();

let bgmAtual = null;
let bgmDesejado = null;
let bgmSource = null;
let bgmGain = null;
let bgmLoadToken = 0;

function garantirCtx(forcar = false) {
  if (mudo && !forcar) return null;
  if (!audioCtx && typeof window !== "undefined") {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function desbloquearAudio() {
  const c = garantirCtx(true);
  if (!c) return;
  desbloqueado = true;
  if (c.state === "suspended") {
    c.resume().then(() => {
      if (!mudo && bgmDesejado && bgmAtual !== bgmDesejado) {
        iniciarFaixaBGM(bgmDesejado);
      }
    }).catch(() => {});
  } else if (!mudo && bgmDesejado && bgmAtual !== bgmDesejado) {
    iniciarFaixaBGM(bgmDesejado);
  }
}

async function carregarBuffer(caminho) {
  if (bufferCache.has(caminho)) return bufferCache.get(caminho);
  if (fetchPromises.has(caminho)) return fetchPromises.get(caminho);
  const c = garantirCtx(true);
  if (!c || typeof fetch !== "function") return null;

  const p = fetch(caminho)
    .then(res => (res.ok ? res.arrayBuffer() : null))
    .then(arr => (arr ? c.decodeAudioData(arr) : null))
    .then(decoded => {
      if (decoded) bufferCache.set(caminho, decoded);
      fetchPromises.delete(caminho);
      return decoded;
    })
    .catch(() => {
      fetchPromises.delete(caminho);
      return null;
    });

  fetchPromises.set(caminho, p);
  return p;
}

function pararFonteBGMImediato() {
  if (bgmSource) {
    try {
      if (bgmGain && audioCtx) {
        const t = audioCtx.currentTime;
        bgmGain.gain.cancelScheduledValues(t);
        bgmGain.gain.setValueAtTime(bgmGain.gain.value, t);
        bgmGain.gain.linearRampToValueAtTime(0.0001, t + 0.25);
      }
      const oldSrc = bgmSource;
      setTimeout(() => {
        try { oldSrc.stop(); oldSrc.disconnect(); } catch {}
      }, 280);
    } catch {}
  }
  bgmSource = null;
  bgmGain = null;
  bgmAtual = null;
}

async function iniciarFaixaBGM(tema) {
  const caminho = BGM_ARQUIVOS[tema];
  if (!caminho) {
    pararFonteBGMImediato();
    return;
  }
  const c = garantirCtx();
  if (!c || mudo) return;
  if (c.state === "suspended" && !desbloqueado) return;

  const token = ++bgmLoadToken;
  const decoded = await carregarBuffer(caminho);
  if (!decoded || token !== bgmLoadToken || mudo || bgmDesejado !== tema) return;

  pararFonteBGMImediato();

  try {
    const src = c.createBufferSource();
    src.buffer = decoded;
    src.loop = true;

    const gain = c.createGain();
    const volAlvo = BGM_VOLUME[tema] ?? 0.30;
    const t0 = c.currentTime;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volAlvo, t0 + 0.42);

    src.connect(gain);
    gain.connect(c.destination);
    src.start(0);

    bgmSource = src;
    bgmGain = gain;
    bgmAtual = tema;
  } catch {
    // ignora erro de autoplay
  }
}

export function atualizarMusica(tema) {
  if (bgmDesejado === tema && bgmAtual === tema) return;
  bgmDesejado = tema || null;
  if (!tema) {
    bgmLoadToken++;
    pararFonteBGMImediato();
    return;
  }
  if (mudo) return;
  iniciarFaixaBGM(tema);
}

export function pararMusica() {
  bgmDesejado = null;
  bgmLoadToken++;
  pararFonteBGMImediato();
}

export function somEstaMudo() {
  return mudo;
}

export function definirMudo(valor) {
  mudo = Boolean(valor);
  if (mudo) {
    bgmLoadToken++;
    pararFonteBGMImediato();
  } else if (bgmDesejado) {
    iniciarFaixaBGM(bgmDesejado);
  }
}

export function alternarMudo() {
  definirMudo(!mudo);
  if (!mudo) tocarSom("clique");
  return mudo;
}

async function tocarArquivoSFX(caminho, vol = 0.65) {
  const c = garantirCtx();
  if (!c || mudo) return;
  const decoded = await carregarBuffer(caminho);
  if (decoded && !mudo) {
    try {
      const src = c.createBufferSource();
      src.buffer = decoded;
      const gain = c.createGain();
      gain.gain.setValueAtTime(vol, c.currentTime);
      src.connect(gain);
      gain.connect(c.destination);
      src.start(0);
      return;
    } catch {}
  }
  // Fallback via HTMLAudioElement se o AudioContext ainda não decodificou
  try {
    const el = new Audio(caminho);
    el.volume = Math.min(1, vol);
    el.play().catch(() => {});
  } catch {}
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
  if (SFX_ARQUIVOS[id]) {
    tocarArquivoSFX(SFX_ARQUIVOS[id], 0.72);
    return;
  }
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
