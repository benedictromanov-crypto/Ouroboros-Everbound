(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const { WIDTH, HEIGHT, WORLD_HEIGHT, HUD_Y, HUD_HEIGHT, WORLD, LAYERS, PLAYER, CAMERA, JOYSTICK } =
    window.CONFIG;

  const state = {
    cameraX: 0,
    time: 0,
    walkTime: 0,
    lastTimestamp: 0,
    player: {
      x: PLAYER.START_X,
      facing: 1, // 1 = direita, -1 = esquerda
      moving: false,
      vx: 0
    },
    joystick: {
      active: false,
      pointerId: null,
      knobX: JOYSTICK.X,
      knobY: JOYSTICK.Y,
      valueX: 0 // -1 até 1
    },
    keys: {
      left: false,
      right: false
    }
  };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function toCanvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * WIDTH,
      y: ((clientY - rect.top) / rect.height) * HEIGHT
    };
  }

  // ===== Controles: Joystick (touch e mouse) =====
  function updateJoystickKnob(px, py) {
    const dx = px - JOYSTICK.X;
    const dy = py - JOYSTICK.Y;
    const dist = Math.hypot(dx, dy);
    const maxDist = JOYSTICK.OUTER_RADIUS - JOYSTICK.INNER_RADIUS * 0.45;

    if (dist > 0) {
      const clampedDist = Math.min(dist, maxDist);
      state.joystick.knobX = JOYSTICK.X + (dx / dist) * clampedDist;
      state.joystick.knobY = JOYSTICK.Y + (dy / dist) * clampedDist;
    } else {
      state.joystick.knobX = JOYSTICK.X;
      state.joystick.knobY = JOYSTICK.Y;
    }

    const rawX = clamp(dx / maxDist, -1, 1);
    state.joystick.valueX = Math.abs(rawX) < JOYSTICK.DEAD_ZONE ? 0 : rawX;
  }

  function resetJoystick() {
    state.joystick.active = false;
    state.joystick.pointerId = null;
    state.joystick.knobX = JOYSTICK.X;
    state.joystick.knobY = JOYSTICK.Y;
    state.joystick.valueX = 0;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (state.joystick.active) return;
    const p = toCanvasPoint(e.clientX, e.clientY);
    const dist = Math.hypot(p.x - JOYSTICK.X, p.y - JOYSTICK.Y);

    if (dist <= JOYSTICK.OUTER_RADIUS * 1.45) {
      state.joystick.active = true;
      state.joystick.pointerId = e.pointerId;
      updateJoystickKnob(p.x, p.y);
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (!state.joystick.active || e.pointerId !== state.joystick.pointerId) return;
    const p = toCanvasPoint(e.clientX, e.clientY);
    updateJoystickKnob(p.x, p.y);
  });

  window.addEventListener("pointerup", (e) => {
    if (e.pointerId === state.joystick.pointerId) resetJoystick();
  });

  window.addEventListener("pointercancel", (e) => {
    if (e.pointerId === state.joystick.pointerId) resetJoystick();
  });

  // ===== Controles: Teclado (A/D ou Setas para testar no PC) =====
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") state.keys.left = true;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") state.keys.right = true;
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") state.keys.left = false;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") state.keys.right = false;
  });

  // ===== Atualização =====
  function getMoveInput() {
    if (Math.abs(state.joystick.valueX) > 0) {
      return state.joystick.valueX;
    }
    let dir = 0;
    if (state.keys.left) dir -= 1;
    if (state.keys.right) dir += 1;
    return dir;
  }

  function update(dt) {
    state.time += dt;

    const inputX = getMoveInput();
    state.player.vx = inputX * PLAYER.SPEED;
    state.player.moving = Math.abs(inputX) > 0.01;

    if (state.player.moving) {
      state.player.facing = inputX > 0 ? 1 : -1;
      state.walkTime += dt;
    }

    const minPlayerX = WORLD.MIN_X + PLAYER.EDGE_PADDING;
    const maxPlayerX = WORLD.MAX_X - PLAYER.EDGE_PADDING;
    state.player.x = clamp(state.player.x + state.player.vx * dt, minPlayerX, maxPlayerX);

    // Câmera segue suavemente o jogador
    const maxCamX = Math.max(0, WORLD.MAX_X - WIDTH);
    const targetCamX = clamp(state.player.x - WIDTH * 0.5, WORLD.MIN_X, maxCamX);
    const lerpFactor = 1 - Math.exp(-CAMERA.SMOOTH * dt);
    state.cameraX += (targetCamX - state.cameraX) * lerpFactor;
  }

  // ===== Renderização das Camadas Parallax =====
  function drawLayerFallback(key) {
    if (key === "sky") {
      const grad = ctx.createLinearGradient(0, 0, 0, WORLD_HEIGHT);
      grad.addColorStop(0, "#9be0fb");
      grad.addColorStop(1, "#eaf8d9");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WIDTH, WORLD_HEIGHT);
    } else if (key === "far") {
      ctx.fillStyle = "#c9d89c";
      ctx.fillRect(0, 420, WIDTH, 280);
    } else if (key === "mid") {
      ctx.fillStyle = "#5aa443";
      ctx.fillRect(0, 0, WIDTH, 90);
      ctx.fillStyle = "#7a5b3b";
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(90 + i * 190, 60, 65, 580);
      }
    } else if (key === "ground") {
      ctx.fillStyle = "#62b545";
      ctx.fillRect(0, 600, WIDTH, 24);
      ctx.fillStyle = "#efd47e";
      ctx.fillRect(0, 624, WIDTH, 96);
      ctx.fillStyle = "#5cb041";
      ctx.fillRect(0, 720, WIDTH, 18);
      ctx.fillStyle = "#6b472a";
      ctx.fillRect(0, 738, WIDTH, 42);
    }
  }

  function drawParallaxLayer(layer) {
    const img = window.Assets.get(layer.key);
    if (!window.Assets.isReady(layer.key)) {
      drawLayerFallback(layer.key);
      return;
    }

    const drawH = layer.drawHeight;
    const scale = drawH / img.naturalHeight;
    const tileW = img.naturalWidth * scale;
    const drawY = layer.anchorBottomY - drawH;

    const rawOffset = -(state.cameraX * layer.parallax);
    const startX = (((rawOffset % tileW) + tileW) % tileW) - tileW;

    for (let x = startX; x < WIDTH + tileW; x += tileW) {
      ctx.drawImage(img, Math.round(x), Math.round(drawY), Math.ceil(tileW), Math.round(drawH));
    }
  }

  // ===== Renderização do Jogador =====
  function drawPlayer() {
    const screenX = state.player.x - state.cameraX;
    const bob = state.player.moving ? Math.abs(Math.sin(state.walkTime * 11)) * 8 : 0;
    const breathScaleY = state.player.moving ? 1 : 1 + Math.sin(state.time * 3) * 0.018;
    const footY = PLAYER.FOOT_Y;

    // Sombra suave no chão
    ctx.save();
    ctx.fillStyle = "rgba(62, 42, 20, 0.28)";
    ctx.beginPath();
    ctx.ellipse(screenX, footY + 4, 38 - bob * 0.7, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const spriteKey = state.player.moving ? "playerWalk" : "playerIdle";
    const fallbackKey = "playerIdle";
    const useKey = window.Assets.isReady(spriteKey) ? spriteKey : fallbackKey;

    ctx.save();
    ctx.translate(screenX, footY + PLAYER.FOOT_OFFSET_Y - bob);
    ctx.scale(state.player.facing, breathScaleY);

    if (window.Assets.isReady(useKey)) {
      const img = window.Assets.get(useKey);
      const drawH = PLAYER.HEIGHT;
      const drawW = (img.naturalWidth / img.naturalHeight) * drawH;
      ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
    } else {
      // Placeholder simples caso falte o sprite
      ctx.fillStyle = "#5c3b28";
      ctx.fillRect(-28, -110, 56, 110);
      ctx.fillStyle = "#f2c6b6";
      ctx.beginPath();
      ctx.arc(0, -100, 34, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ===== Renderização do HUD Pergaminho =====
  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawHud() {
    if (window.Assets.isReady("parchmentBg")) {
      const img = window.Assets.get("parchmentBg");
      ctx.drawImage(img, 0, HUD_Y, WIDTH, HUD_HEIGHT);
    } else {
      ctx.fillStyle = "#efe5cc";
      ctx.fillRect(0, HUD_Y, WIDTH, HUD_HEIGHT);
      ctx.fillStyle = "#6e4b2e";
      ctx.fillRect(0, HUD_Y, WIDTH, 26);
      ctx.fillRect(0, HEIGHT - 26, WIDTH, 26);
    }

    // Selo LV
    drawRoundedRect(64, HUD_Y + 78, 128, 44, 8);
    ctx.fillStyle = "#2c241d";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#5a3c20";
    ctx.stroke();

    drawRoundedRect(68, HUD_Y + 82, 58, 36, 5);
    ctx.fillStyle = "#f2c037";
    ctx.fill();

    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#2c241d";
    ctx.fillText("LV", 97, HUD_Y + 101);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(String(PLAYER.LEVEL), 159, HUD_Y + 101);

    // Nome
    ctx.textAlign = "left";
    ctx.font = "bold 30px sans-serif";
    ctx.fillStyle = "#3a2a1c";
    ctx.fillText(PLAYER.NAME, 214, HUD_Y + 102);

    // Barra de HP
    const hpX = 64;
    const hpY = HUD_Y + 140;
    const hpW = 592;
    const hpH = 38;
    const hpRatio = clamp(PLAYER.HP / PLAYER.MAX_HP, 0, 1);

    drawRoundedRect(hpX, hpY, hpW, hpH, 8);
    ctx.fillStyle = "#2c241d";
    ctx.fill();

    if (hpRatio > 0) {
      drawRoundedRect(hpX + 4, hpY + 4, (hpW - 8) * hpRatio, hpH - 8, 5);
      ctx.fillStyle = "#e52d27";
      ctx.fill();
    }

    drawRoundedRect(hpX, hpY, hpW, hpH, 8);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#5a3c20";
    ctx.stroke();

    ctx.textAlign = "right";
    ctx.font = "bold 22px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(`${PLAYER.HP}/${PLAYER.MAX_HP}`, hpX + hpW - 14, hpY + hpH / 2 + 1);

    drawJoystick();
  }

  function drawJoystick() {
    const { X, Y, OUTER_RADIUS, INNER_RADIUS } = JOYSTICK;

    // Base do joystick
    ctx.save();
    ctx.beginPath();
    ctx.arc(X, Y, OUTER_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(90, 60, 32, 0.2)";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(90, 60, 32, 0.65)";
    ctx.stroke();

    // Setinhas sutis indicando esquerda / direita
    ctx.fillStyle = "rgba(90, 60, 32, 0.55)";
    ctx.beginPath();
    ctx.moveTo(X - OUTER_RADIUS + 14, Y);
    ctx.lineTo(X - OUTER_RADIUS + 26, Y - 10);
    ctx.lineTo(X - OUTER_RADIUS + 26, Y + 10);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(X + OUTER_RADIUS - 14, Y);
    ctx.lineTo(X + OUTER_RADIUS - 26, Y - 10);
    ctx.lineTo(X + OUTER_RADIUS - 26, Y + 10);
    ctx.closePath();
    ctx.fill();

    // Bolinha do joystick
    ctx.beginPath();
    ctx.arc(state.joystick.knobX, state.joystick.knobY, INNER_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = state.joystick.active ? "#b78349" : "#966838";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#4d3218";
    ctx.stroke();

    // Texto sutil abaixo
    ctx.textAlign = "center";
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = "rgba(77, 50, 24, 0.7)";
    ctx.fillText("MOVER", X, Y + OUTER_RADIUS + 24);
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Área do mundo 2D
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, WIDTH, WORLD_HEIGHT);
    ctx.clip();

    for (const layer of LAYERS) {
      drawParallaxLayer(layer);
    }

    drawPlayer();
    ctx.restore();

    // Área do pergaminho inferior
    drawHud();
  }

  function loop(timestamp) {
    if (!state.lastTimestamp) state.lastTimestamp = timestamp;
    const dt = Math.min((timestamp - state.lastTimestamp) / 1000, 0.05);
    state.lastTimestamp = timestamp;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  window.Assets.loadAll(window.CONFIG.ASSETS, () => {
    requestAnimationFrame(loop);
  });
})();
