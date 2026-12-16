const Sim5 = (() => {
  const state = { p: 50, q: 50, running: false };

  function calc() {
    const p = state.p / 100;
    const q = state.q / 100;
    const evA = (2 * p - 1) * (2 * q - 1);
    return { evA, evB: -evA };
  }

  function getControls(t) {
    return new Array(
      { key: "p", label: t.probA, min: 0, max: 100, step: 5, unit: "%", val: state.p },
      { key: "q", label: t.probB, min: 0, max: 100, step: 5, unit: "%", val: state.q }
    );
  }

  function setParam(key, val) { state[key] = parseFloat(val); }
  function reset(playSound = true) {
    state.p = 50;
    state.q = 50;
    if (playSound) SoundFX.pop(460);
  }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    const balanced = Math.abs(c.evA) < 0.01 ? "Nash (EV = 0)" : (c.evA > 0 ? "A Advantage" : "B Advantage");
    return new Array(
      { label: t.evA, value: c.evA.toFixed(2) },
      { label: t.evB, value: c.evB.toFixed(2) },
      { label: t.mixStatus, value: balanced }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const size = 270;
    const left = (w - size) / 2;
    const top = (h - size) / 2;

    const p = state.p / 100;
    const q = state.q / 100;
    const cells = new Array(
      { x: 0, y: 0, prob: p * q, label: "H,H (+1,-1)", col: "0, 115, 234" },
      { x: 1, y: 0, prob: p * (1 - q), label: "H,T (-1,+1)", col: "255, 100, 46" },
      { x: 0, y: 1, prob: (1 - p) * q, label: "T,H (-1,+1)", col: "255, 100, 46" },
      { x: 1, y: 1, prob: (1 - p) * (1 - q), label: "T,T (+1,-1)", col: "0, 115, 234" }
    );

    const half = size / 2;
    cells.forEach((cell) => {
      const cx = left + cell.x * half;
      const cy = top + cell.y * half;
      ctx.fillStyle = `rgba(${cell.col}, ${(0.1 + cell.prob * 0.65).toFixed(2)})`;
      ctx.fillRect(cx, cy, half, half);
      ctx.strokeStyle = "#323338";
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, half, half);

      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(cell.label, cx + half / 2, cy + half / 2 - 4);
      ctx.fillText(`${(cell.prob * 100).toFixed(1)}%`, cx + half / 2, cy + half / 2 + 16);
    });
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
