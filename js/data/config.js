window.CONFIG = {
  WIDTH: 720,
  HEIGHT: 1280,

  // Divisão vertical da tela (estilo Postknight)
  WORLD_HEIGHT: 760,
  HUD_Y: 760,
  HUD_HEIGHT: 520,

  // Limites do mapa em linha reta (ajuste quando quiser aumentar a região)
  WORLD: {
    MIN_X: 0,
    MAX_X: 2800
  },

  // Caminhos das suas imagens
  ASSETS: {
    sky: "assets/bg/forest/sky.png",
    far: "assets/bg/forest/far.png",
    mid: "assets/bg/forest/mid.png",
    ground: "assets/bg/forest/ground.png",
    playerIdle: "assets/characters/player/player_idle.png",
    playerWalk: "assets/characters/player/player_walk.png",
    parchmentBg: "assets/ui/panels/parchment_bg.png"
  },

  // Camadas de fundo (ordem: trás -> frente)
  LAYERS: [
    { key: "sky", parallax: 0.05, drawHeight: 760, anchorBottomY: 760 },
    { key: "far", parallax: 0.2, drawHeight: 620, anchorBottomY: 700 },
    { key: "mid", parallax: 0.5, drawHeight: 690, anchorBottomY: 690 },
    { key: "ground", parallax: 1.0, drawHeight: 520, anchorBottomY: 780 }
  ],

  // Jogador
  PLAYER: {
    NAME: "AVENTUREIRO",
    LEVEL: 1,
    HP: 100,
    MAX_HP: 100,
    START_X: 260,
    SPEED: 310,
    HEIGHT: 155,
    FOOT_Y: 685,
    FOOT_OFFSET_Y: 10, // positivo desce o sprite, negativo sobe
    EDGE_PADDING: 60
  },

  // Câmera
  CAMERA: {
    SMOOTH: 8 // quanto maior, mais rápido acompanha o jogador
  },

  // Joystick virtual dentro do painel de pergaminho
  JOYSTICK: {
    X: 165,
    Y: 1085,
    OUTER_RADIUS: 84,
    INNER_RADIUS: 36,
    DEAD_ZONE: 0.12
  }
};
