const Sim3 = (() => {
  const MC = 10;
  const state = { pA: 30, pB: 32, running: false };

  function calc() {
    const low = Math.min(state.pA, state.pB);
    const totalDemand = Math.max(0, 100 - low);
    let qA = 0;
    let qB = 0;
    if (state.pA < state.pB) qA = totalDemand;
    else if (state.pB < state.pA) qB = totalDemand;
    else { qA = totalDemand / 2; qB = totalDemand / 2; }
    const profA = Math.round((state.pA - MC) * qA);
    const profB = Math.round((state.pB - MC) * qB);
    return { profA, profB, low };
  }

  function getControls(t) {
    return new Array(
      { key: "pA", label: t.priceA, min: 10, max: 60, step: 1, unit: "$", val: state.pA },
      { key: "pB", label: t.priceB, min: 10, max: 60, step: 1, unit: "$", val: state.pB }
    );
  }

  function setParam(key, val) { state[key] = parseFloat(val); }
  function reset(playSound = true) {
    state.pA = 30;
    state.pB = 32;
    if (playSound) SoundFX.pop(460);
  }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    const winner = state.pA < state.pB ? `A ($${state.pA})` : (state.pB < state.pA ? `B ($${state.pB})` : `Tie ($${state.pA})`);
    return new Array(
      { label: t.profitA, value: `$${c.profA}` },
      { label: t.profitB, value: `$${c.profB}` },
      { label: t.marketWinner, value: winner }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const c = calc();
    const baseY = h - 65;
    const maxH = 250;
    const scaleMax = 2100;

    ctx.strokeStyle = "#676879";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(120, baseY);
    ctx.lineTo(w - 120, baseY);
    ctx.stroke();

    const hA = Math.max(0, (c.profA / scaleMax) * maxH);
    const hB = Math.max(0, (c.profB / scaleMax) * maxH);

    ctx.fillStyle = "#0073ea";
    ctx.fillRect(230, baseY - hA, 110, hA);
    ctx.fillStyle = "#ff642e";
    ctx.fillRect(460, baseY - hB, 110, hB);

    ctx.fillStyle = "#323338";
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Firm A ($${state.pA})`, 285, baseY + 26);
    ctx.fillText(`$${c.profA}`, 285, baseY - hA - 10);
    ctx.fillText(`Firm B ($${state.pB})`, 515, baseY + 26);
    ctx.fillText(`$${c.profB}`, 515, baseY - hB - 10);
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
