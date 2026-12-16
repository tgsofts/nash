const Sim2 = (() => {
  const state = { posA: 25, posB: 75, running: false };

  function calc() {
    const a = state.posA;
    const b = state.posB;
    if (a === b) return { shareA: 50, shareB: 50, avgWalk: 25 };
    let totalA = 0;
    let totalWalk = 0;
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * 100;
      const dA = Math.abs(x - a);
      const dB = Math.abs(x - b);
      if (dA < dB) totalA += 1;
      else if (dA === dB) totalA += 0.5;
      totalWalk += Math.min(dA, dB);
    }
    const shareA = (totalA / (steps + 1)) * 100;
    return { shareA, shareB: 100 - shareA, avgWalk: totalWalk / (steps + 1) };
  }

  function getControls(t) {
    return new Array(
      { key: "posA", label: t.shopAPos, min: 0, max: 100, step: 1, unit: "%", val: state.posA },
      { key: "posB", label: t.shopBPos, min: 0, max: 100, step: 1, unit: "%", val: state.posB }
    );
  }

  function setParam(key, val) { state[key] = parseFloat(val); }
  function reset(playSound = true) {
    state.posA = 25;
    state.posB = 75;
    if (playSound) SoundFX.pop(460);
  }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    return new Array(
      { label: t.shareA, value: `${c.shareA.toFixed(1)}%` },
      { label: t.shareB, value: `${c.shareB.toFixed(1)}%` },
      { label: t.avgWalk, value: `${c.avgWalk.toFixed(1)}` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const left = 70;
    const width = w - 140;
    const barY = 205;
    const barH = 44;

    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(left, barY, width, barH);

    const segs = 100;
    const segW = width / segs;
    for (let i = 0; i < segs; i++) {
      const x = i + 0.5;
      const dA = Math.abs(x - state.posA);
      const dB = Math.abs(x - state.posB);
      ctx.fillStyle = dA < dB ? "rgba(0, 115, 234, 0.35)" : (dB < dA ? "rgba(255, 100, 46, 0.35)" : "#cbd5e1");
      ctx.fillRect(left + i * segW, barY, segW + 0.5, barH);
    }

    ctx.strokeStyle = "#323338";
    ctx.lineWidth = 2;
    ctx.strokeRect(left, barY, width, barH);

    const ax = left + (state.posA / 100) * width;
    const bx = left + (state.posB / 100) * width;

    ctx.fillStyle = "#0073ea";
    ctx.beginPath();
    ctx.arc(ax, barY - 26, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("A", ax, barY - 21);

    ctx.fillStyle = "#ff642e";
    ctx.beginPath();
    ctx.arc(bx, barY + barH + 26, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText("B", bx, barY + barH + 31);
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
