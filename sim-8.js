const Sim8 = (() => {
  const state = { offer: 50, minAcc: 30, running: false };

  function calc() {
    const accepted = state.offer >= state.minAcc;
    const proposer = accepted ? 100 - state.offer : 0;
    const responder = accepted ? state.offer : 0;
    return { accepted, proposer, responder };
  }

  function getControls(t) {
    return new Array(
      { key: "offer", label: t.offerAmt, min: 0, max: 100, step: 5, unit: "$", val: state.offer },
      { key: "minAcc", label: t.minAccept, min: 0, max: 80, step: 5, unit: "$", val: state.minAcc }
    );
  }

  function setParam(key, val) {
    state[key] = parseFloat(val);
    if (calc().accepted) SoundFX.chime();
    else SoundFX.thud();
  }

  function reset(playSound = true) {
    state.offer = 50;
    state.minAcc = 30;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const c = calc();
    return new Array(
      { label: t.offerStatus, value: c.accepted ? t.acceptedLabel : t.rejectedLabel },
      { label: t.proposerGain, value: `$${c.proposer}` },
      { label: t.responderGain, value: `$${c.responder}` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const c = calc();
    const left = 90;
    const barW = w - 180;
    const barY = 175;
    const barH = 68;

    const keepW = ((100 - state.offer) / 100) * barW;
    const offerW = (state.offer / 100) * barW;

    ctx.fillStyle = c.accepted ? "#0073ea" : "#cbd5e1";
    ctx.fillRect(left, barY, keepW, barH);
    ctx.fillStyle = c.accepted ? "#00ca72" : "#e2445c";
    ctx.fillRect(left + keepW, barY, offerW, barH);

    ctx.strokeStyle = "#323338";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(left, barY, barW, barH);

    // Threshold marker from right side
    const threshX = left + ((100 - state.minAcc) / 100) * barW;
    ctx.strokeStyle = "#323338";
    ctx.setLineDash(new Array(6, 5));
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(threshX, barY - 35);
    ctx.lineTo(threshX, barY + barH + 35);
    ctx.stroke();
    ctx.setLineDash(new Array());

    ctx.fillStyle = "#323338";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Min Accept: $${state.minAcc}`, threshX, barY - 44);
    ctx.fillText(`Proposer keeps $${100 - state.offer}  |  Offer: $${state.offer}`, w / 2, barY + barH + 62);
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
