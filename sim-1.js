const Sim1 = (() => {
  const state = {
    p1: "tft",
    p2: "defect",
    rounds: 0,
    scoreA: 0,
    scoreB: 0,
    history: new Array(),
    grudgeA: false,
    grudgeB: false,
    timer: 0,
    running: true
  };

  function resetSim() {
    state.rounds = 0;
    state.scoreA = 0;
    state.scoreB = 0;
    state.history = new Array();
    state.grudgeA = false;
    state.grudgeB = false;
    state.timer = 0;
  }

  function pickMove(strat, oppLast, hasGrudge) {
    if (strat === "coop") return "C";
    if (strat === "defect") return "D";
    if (strat === "grudge") return hasGrudge ? "D" : "C";
    return oppLast ? oppLast : "C";
  }

  function stepRound() {
    if (state.rounds >= 20) {
      state.running = false;
      SoundFX.chime();
      return true;
    }
    const last = state.history.length ? state.history[state.history.length - 1] : null;
    const mA = pickMove(state.p1, last ? last.b : null, state.grudgeA);
    const mB = pickMove(state.p2, last ? last.a : null, state.grudgeB);
    if (mB === "D") state.grudgeA = true;
    if (mA === "D") state.grudgeB = true;

    let payA = 1;
    let payB = 1;
    if (mA === "C" && mB === "C") { payA = 3; payB = 3; }
    else if (mA === "C" && mB === "D") { payA = 0; payB = 5; }
    else if (mA === "D" && mB === "C") { payA = 5; payB = 0; }

    state.scoreA += payA;
    state.scoreB += payB;
    state.rounds += 1;
    state.history.push({ a: mA, b: mB, sA: state.scoreA, sB: state.scoreB });
    return false;
  }

  function getControls(t) {
    const opts = new Array(
      { value: "tft", label: t.stratTft },
      { value: "coop", label: t.stratCoop },
      { value: "defect", label: t.stratDefect },
      { value: "grudge", label: t.stratGrudge }
    );
    return new Array(
      { key: "p1", label: t.p1Strat, type: "toggle", val: state.p1, options: opts },
      { key: "p2", label: t.p2Strat, type: "toggle", val: state.p2, options: opts }
    );
  }

  function setParam(key, val) {
    state[key] = val;
    resetSim();
    state.running = true;
  }

  function reset(playSound = true) {
    resetSim();
    state.running = true;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() {
    if (state.rounds >= 20) resetSim();
    state.running = !state.running;
    SoundFX.pop(state.running ? 620 : 480);
    return state.running;
  }

  function getMetrics(t) {
    return new Array(
      { label: t.scoreA, value: `${state.scoreA}` },
      { label: t.scoreB, value: `${state.scoreB}` },
      { label: t.roundsLabel, value: `${state.rounds} / 20` }
    );
  }

  function update(dt) {
    if (!state.running) return false;
    state.timer += dt;
    if (state.timer >= 0.25) {
      state.timer = 0;
      return stepRound();
    }
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padX = 55;
    const cellW = (w - padX * 2) / 20;

    ctx.fillStyle = "#323338";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("A", 28, 86);
    ctx.fillText("B", 28, 128);

    for (let i = 0; i < 20; i++) {
      const x = padX + i * cellW;
      const item = state.history[i];
      ctx.fillStyle = item ? (item.a === "C" ? "#00ca72" : "#e2445c") : "#eef2f8";
      ctx.fillRect(x + 2, 64, cellW - 4, 30);
      ctx.fillStyle = item ? (item.b === "C" ? "#00ca72" : "#e2445c") : "#eef2f8";
      ctx.fillRect(x + 2, 106, cellW - 4, 30);
    }

    const gTop = 180;
    const gBot = h - 45;
    const gH = gBot - gTop;
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, gTop);
    ctx.lineTo(padX, gBot);
    ctx.lineTo(w - padX, gBot);
    ctx.stroke();

    if (state.history.length > 0) {
      const maxScore = 100;
      ctx.strokeStyle = "#0073ea";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      state.history.forEach((pt, idx) => {
        const px = padX + ((idx + 1) / 20) * (w - padX * 2);
        const py = gBot - (Math.min(maxScore, pt.sA) / maxScore) * gH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.strokeStyle = "#ff642e";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      state.history.forEach((pt, idx) => {
        const px = padX + ((idx + 1) / 20) * (w - padX * 2);
        const py = gBot - (Math.min(maxScore, pt.sB) / maxScore) * gH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    ctx.font = "bold 12px sans-serif";
    ctx.fillStyle = "#0073ea";
    ctx.fillText(`Player A: ${state.scoreA}`, padX + 10, gTop + 18);
    ctx.fillStyle = "#ff642e";
    ctx.fillText(`Player B: ${state.scoreB}`, padX + 125, gTop + 18);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
