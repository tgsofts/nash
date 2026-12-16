const Sim7 = (() => {
  const state = { val: 70, bid: 70, rival: 55, running: false };

  function calc() {
    const won = state.bid >= state.rival;
    const paid = won ? state.rival : 0;
    const surplus = won ? state.val - paid : 0;
    return { won, paid, surplus };
  }

  function getControls(t) {
    return new Array(
      { key: "val", label: t.trueVal, min: 10, max: 100, step: 5, unit: "$", val: state.val },
      { key: "bid", label: t.yourBid, min: 10, max: 100, step: 5, unit: "$", val: state.bid },
      { key: "rival", label: t.rivalBid, min: 10, max: 100, step: 5, unit: "$", val: state.rival }
    );
  }

  function setParam(key, val) { state[key] = parseFloat(val); }
  function reset(playSound = true) {
    state.val = 70;
    state.bid = 70;
    state.rival = 55;
    if (playSound) SoundFX.pop(460);
  }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    return new Array(
      { label: t.auctionOutcome, value: c.won ? t.winLabel : t.loseLabel },
      { label: t.pricePaid, value: `$${c.paid}` },
      { label: t.yourSurplus, value: `${c.surplus >= 0 ? "$" : "-$"}${Math.abs(c.surplus)}` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const bars = new Array(
      { label: `True Value ($${state.val})`, v: state.val, color: "#00ca72" },
      { label: `Your Bid ($${state.bid})`, v: state.bid, color: "#0073ea" },
      { label: `Rival Bid ($${state.rival})`, v: state.rival, color: "#ff642e" }
    );

    const startX = 110;
    const maxW = w - 220;
    bars.forEach((b, idx) => {
      const y = 95 + idx * 95;
      const bw = (b.v / 100) * maxW;
      ctx.fillStyle = "#eef2f8";
      ctx.fillRect(startX, y, maxW, 38);
      ctx.fillStyle = b.color;
      ctx.fillRect(startX, y, bw, 38);
      ctx.fillStyle = "#323338";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(b.label, startX, y - 10);
    });
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
