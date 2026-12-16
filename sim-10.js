const Sim10 = (() => {
  const state = { trust: 75, choice: "stag", running: false };

  function calc() {
    const p = state.trust / 100;
    const evStag = 5 * p;
    const evHare = 3;
    const chosenEv = state.choice === "stag" ? evStag : evHare;
    const best = evStag >= evHare ? "Stag (Coop)" : "Hare (Safe)";
    return { evStag, evHare, chosenEv, best };
  }

  function getControls(t) {
    return new Array(
      { key: "trust", label: t.trustLevel, min: 0, max: 100, step: 5, unit: "%", val: state.trust },
      {
        key: "choice", label: t.yourChoice, type: "toggle", val: state.choice,
        options: new Array(
          { value: "stag", label: t.actStag },
          { value: "hare", label: t.actHare }
        )
      }
    );
  }

  function setParam(key, val) {
    state[key] = key === "choice" ? val : parseFloat(val);
  }

  function reset(playSound = true) {
    state.trust = 75;
    state.choice = "stag";
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    return new Array(
      { label: t.expPayoff, value: c.chosenEv.toFixed(2) },
      { label: t.bestReply, value: c.best },
      { label: "EV", value: t.riskNote }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const padX = 85;
    const gTop = 55;
    const gBot = h - 55;
    const gW = w - padX * 2;
    const gH = gBot - gTop;

    const mapY = (v) => gBot - (v / 5.5) * gH;

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, gTop);
    ctx.lineTo(padX, gBot);
    ctx.lineTo(w - padX, gBot);
    ctx.stroke();

    // Stag EV line: 0 -> 5
    ctx.strokeStyle = "#00ca72";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(padX, mapY(0));
    ctx.lineTo(w - padX, mapY(5));
    ctx.stroke();

    // Hare EV line: constant 3
    ctx.strokeStyle = "#ff642e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(padX, mapY(3));
    ctx.lineTo(w - padX, mapY(3));
    ctx.stroke();

    // Trust marker at current p
    const tx = padX + (state.trust / 100) * gW;
    ctx.strokeStyle = "#0073ea";
    ctx.setLineDash(new Array(5, 5));
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tx, gTop);
    ctx.lineTo(tx, gBot);
    ctx.stroke();
    ctx.setLineDash(new Array());

    const c = calc();
    ctx.fillStyle = "#00ca72";
    ctx.beginPath();
    ctx.arc(tx, mapY(c.evStag), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff642e";
    ctx.beginPath();
    ctx.arc(tx, mapY(c.evHare), 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "bold 13px sans-serif";
    ctx.fillStyle = "#00ca72";
    ctx.fillText(`Stag EV: ${c.evStag.toFixed(2)}`, padX + 12, gTop + 18);
    ctx.fillStyle = "#ff642e";
    ctx.fillText("Hare EV: 3.00", padX + 140, gTop + 18);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
