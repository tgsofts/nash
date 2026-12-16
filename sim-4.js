const Sim4 = (() => {
  const K = 100;
  const state = { harvest: 8, regen: 35, stock: 80, total: 0, history: new Array(), timer: 0, running: true };

  function resetSim() {
    state.stock = 80;
    state.total = 0;
    state.history = new Array();
    state.history.push(80);
    state.timer = 0;
  }
  resetSim();

  function getControls(t) {
    return new Array(
      { key: "harvest", label: t.harvestRate, min: 2, max: 22, step: 1, unit: "", val: state.harvest },
      { key: "regen", label: t.regenRate, min: 10, max: 60, step: 5, unit: "%", val: state.regen }
    );
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
    resetSim();
    state.running = true;
  }

  function reset(playSound = true) {
    state.harvest = 8;
    state.regen = 35;
    resetSim();
    state.running = true;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() {
    if (state.history.length >= 40 || state.stock <= 0) resetSim();
    state.running = !state.running;
    SoundFX.pop(state.running ? 620 : 480);
    return state.running;
  }

  function getMetrics(t) {
    let status = t.ecoOk;
    if (state.stock <= 0.5) status = t.ecoGone;
    else if (state.stock < 35) status = t.ecoRisk;
    return new Array(
      { label: t.fishStock, value: `${Math.round(state.stock)} / ${K}` },
      { label: t.totalHarvest, value: `${Math.round(state.total)}` },
      { label: t.ecoState, value: status }
    );
  }

  function update(dt) {
    if (!state.running) return false;
    state.timer += dt;
    if (state.timer < 0.2) return false;
    state.timer = 0;

    if (state.history.length >= 40) {
      state.running = false;
      SoundFX.chime();
      return true;
    }

    const r = state.regen / 100;
    const growth = state.stock * r * (1 - state.stock / K);
    const available = Math.max(0, state.stock + growth);
    const taken = Math.min(available, state.harvest);
    state.stock = Math.max(0, available - taken);
    state.total += taken;
    state.history.push(state.stock);

    if (state.stock <= 0) {
      state.running = false;
      SoundFX.thud();
      return true;
    }
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padX = 65;
    const gTop = 55;
    const gBot = h - 55;
    const gW = w - padX * 2;
    const gH = gBot - gTop;

    ctx.strokeStyle = "#676879";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, gTop);
    ctx.lineTo(padX, gBot);
    ctx.lineTo(w - padX, gBot);
    ctx.stroke();

    if (state.history.length > 1) {
      ctx.fillStyle = state.stock > 35 ? "rgba(0, 202, 114, 0.16)" : "rgba(226, 68, 92, 0.16)";
      ctx.beginPath();
      ctx.moveTo(padX, gBot);
      state.history.forEach((val, idx) => {
        const px = padX + (idx / 39) * gW;
        const py = gBot - (Math.min(K, val) / K) * gH;
        ctx.lineTo(px, py);
      });
      const lastX = padX + ((state.history.length - 1) / 39) * gW;
      ctx.lineTo(lastX, gBot);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = state.stock > 35 ? "#00ca72" : "#e2445c";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      state.history.forEach((val, idx) => {
        const px = padX + (idx / 39) * gW;
        const py = gBot - (Math.min(K, val) / K) * gH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    const lastIdx = state.history.length - 1;
    const dotX = padX + (lastIdx / 39) * gW;
    const dotY = gBot - (Math.min(K, state.history[lastIdx]) / K) * gH;
    ctx.fillStyle = state.stock > 35 ? "#00ca72" : "#e2445c";
    ctx.beginPath();
    ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#323338";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(`K = ${K}`, padX - 44, gTop + 8);
    ctx.fillText("0", padX - 20, gBot + 4);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
