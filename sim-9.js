const Sim9 = (() => {
  const MC = 10;
  const state = { q1: 30, q2: 30, running: false };

  function calc() {
    const price = Math.max(0, 100 - (state.q1 + state.q2));
    const prof1 = Math.round((price - MC) * state.q1);
    const prof2 = Math.round((price - MC) * state.q2);
    return { price, prof1, prof2 };
  }

  function getControls(t) {
    return new Array(
      { key: "q1", label: t.qtyA, min: 0, max: 60, step: 2, unit: "", val: state.q1 },
      { key: "q2", label: t.qtyB, min: 0, max: 60, step: 2, unit: "", val: state.q2 }
    );
  }

  function setParam(key, val) { state[key] = parseFloat(val); }
  function reset(playSound = true) {
    state.q1 = 30;
    state.q2 = 30;
    if (playSound) SoundFX.pop(460);
  }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    return new Array(
      { label: t.mktPrice, value: `$${c.price}` },
      { label: "Profit A | B", value: `$${c.prof1} | $${c.prof2}` },
      { label: t.cournotEq, value: "30 | 30" }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const ox = 160;
    const oy = h - 55;
    const size = 320;
    const maxQ = 90;
    const mapX = (q) => ox + (q / maxQ) * size;
    const mapY = (q) => oy - (q / maxQ) * size;

    ctx.strokeStyle = "#676879";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, oy - size);
    ctx.lineTo(ox, oy);
    ctx.lineTo(ox + size, oy);
    ctx.stroke();

    // Best response Firm 1: q1 = (90 - q2) / 2
    ctx.strokeStyle = "#0073ea";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mapX(45), mapY(0));
    ctx.lineTo(mapX(0), mapY(90));
    ctx.stroke();

    // Best response Firm 2: q2 = (90 - q1) / 2
    ctx.strokeStyle = "#ff642e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(45));
    ctx.lineTo(mapX(90), mapY(0));
    ctx.stroke();

    // Nash point (30, 30)
    ctx.fillStyle = "#00ca72";
    ctx.beginPath();
    ctx.arc(mapX(30), mapY(30), 7, 0, Math.PI * 2);
    ctx.fill();

    // Current output point
    ctx.fillStyle = "#323338";
    ctx.beginPath();
    ctx.arc(mapX(state.q1), mapY(state.q2), 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "bold 13px sans-serif";
    ctx.fillStyle = "#00ca72";
    ctx.fillText("Nash (30, 30)", mapX(30) + 12, mapY(30) - 8);
    ctx.fillStyle = "#323338";
    ctx.fillText(`Current (${state.q1}, ${state.q2})`, mapX(state.q1) + 12, mapY(state.q2) + 16);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
