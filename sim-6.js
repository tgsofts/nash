const Sim6 = (() => {
  const state = { v: 40, c: 100, hawks: 40, running: false };

  function calc() {
    const p = state.hawks / 100;
    const v = state.v;
    const c = state.c;
    const payH = p * ((v - c) / 2) + (1 - p) * v;
    const payD = p * 0 + (1 - p) * (v / 2);
    const stableP = Math.min(1, v / c) * 100;
    const avg = p * payH + (1 - p) * payD;
    return { payH, payD, stableP, avg };
  }

  function getControls(t) {
    return new Array(
      { key: "v", label: t.resValue, min: 10, max: 120, step: 5, unit: "", val: state.v },
      { key: "c", label: t.fightCost, min: 20, max: 160, step: 10, unit: "", val: state.c },
      { key: "hawks", label: t.hawkShare, min: 0, max: 100, step: 5, unit: "%", val: state.hawks }
    );
  }

  function setParam(key, val) { state[key] = parseFloat(val); }
  function reset(playSound = true) {
    state.v = 40;
    state.c = 100;
    state.hawks = 40;
    if (playSound) SoundFX.pop(460);
  }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const res = calc();
    return new Array(
      { label: t.essTarget, value: `${res.stableP.toFixed(0)}%` },
      { label: "Hawk | Dove", value: `${res.payH.toFixed(1)} | ${res.payD.toFixed(1)}` },
      { label: t.avgPayoff, value: res.avg.toFixed(1) }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padX = 75;
    const gTop = 55;
    const gBot = h - 55;
    const gW = w - padX * 2;
    const gH = gBot - gTop;

    const mapY = (val) => gBot - ((val + 60) / 180) * gH;

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX, mapY(0));
    ctx.lineTo(w - padX, mapY(0));
    ctx.stroke();

    // Hawk payoff line
    ctx.strokeStyle = "#e2445c";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(padX, mapY(state.v));
    ctx.lineTo(w - padX, mapY((state.v - state.c) / 2));
    ctx.stroke();

    // Dove payoff line
    ctx.strokeStyle = "#0073ea";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(padX, mapY(state.v / 2));
    ctx.lineTo(w - padX, mapY(0));
    ctx.stroke();

    // Current hawk share marker
    const curX = padX + (state.hawks / 100) * gW;
    ctx.strokeStyle = "#323338";
    ctx.setLineDash(new Array(5, 5));
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(curX, gTop);
    ctx.lineTo(curX, gBot);
    ctx.stroke();
    ctx.setLineDash(new Array());

    ctx.font = "bold 13px sans-serif";
    ctx.fillStyle = "#e2445c";
    ctx.fillText("Hawk Payoff", padX + 12, gTop + 18);
    ctx.fillStyle = "#0073ea";
    ctx.fillText("Dove Payoff", padX + 120, gTop + 18);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
