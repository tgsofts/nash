const SIM_PRESETS = {
  sim1: new Array(
    { en: "Tit-for-Tat vs Defect", he: "מידה כנגד מידה מול בגידה", params: { p1: "tft", p2: "defect" } },
    { en: "Mutual Cooperation", he: "שיתוף פעולה הדדי", params: { p1: "tft", p2: "coop" } },
    { en: "Grudger vs Tit-for-Tat", he: "נוטר טינה מול מידה כנגד מידה", params: { p1: "grudge", p2: "tft" } }
  ),
  sim2: new Array(
    { en: "Social Optimum (25 / 75)", he: "אופטימום חברתי (25 / 75)", params: { posA: 25, posB: 75 } },
    { en: "Nash Cluster (49 / 51)", he: "התכנסות נאש במרכז", params: { posA: 49, posB: 51 } }
  ),
  sim3: new Array(
    { en: "Collusion ($45 / $45)", he: "תיאום מחירים ($45)", params: { pA: 45, pB: 45 } },
    { en: "Undercut ($29 / $30)", he: "שבירת מחיר ($29 מול $30)", params: { pA: 29, pB: 30 } },
    { en: "Nash Equilibrium ($10)", he: "שיווי משקל נאש ($10)", params: { pA: 10, pB: 10 } }
  ),
  sim4: new Array(
    { en: "Balanced Harvest (8)", he: "ניצול מאוזן (8)", params: { harvest: 8, regen: 35 } },
    { en: "Overfishing Collapse (18)", he: "ניצול יתר וקריסה (18)", params: { harvest: 18, regen: 30 } }
  ),
  sim5: new Array(
    { en: "Mixed Nash (50 / 50)", he: "שיווי משקל (50 / 50)", params: { p: 50, q: 50 } },
    { en: "Exploiting Bias (80 / 20)", he: "ניצול הטיה (80 / 20)", params: { p: 80, q: 20 } }
  ),
  sim6: new Array(
    { en: "High Injury Cost (V=40, C=100)", he: "עלות פציעה גבוהה", params: { v: 40, c: 100, hawks: 40 } },
    { en: "High Prize (V=90, C=60)", he: "פרס גבוה (רוב נצים)", params: { v: 90, c: 60, hawks: 85 } }
  ),
  sim7: new Array(
    { en: "Truthful Bid ($70)", he: "הצעת אמת ($70)", params: { val: 70, bid: 70, rival: 55 } },
    { en: "Overbidding Risk ($95)", he: "סיכון הצעת יתר ($95)", params: { val: 70, bid: 95, rival: 85 } }
  ),
  sim8: new Array(
    { en: "Fair Split (50 / 50)", he: "חלוקה הוגנת (50 / 50)", params: { offer: 50, minAcc: 30 } },
    { en: "Low Offer Rejected (15)", he: "הצעה נמוכה שנדחית", params: { offer: 15, minAcc: 30 } }
  ),
  sim9: new Array(
    { en: "Nash Equilibrium (30 / 30)", he: "שיווי משקל נאש (30 / 30)", params: { q1: 30, q2: 30 } },
    { en: "Cartel Output (22 / 22)", he: "תפוקת קרטל (22 / 22)", params: { q1: 22, q2: 22 } }
  ),
  sim10: new Array(
    { en: "High Trust (80%)", he: "אמון גבוה (80%)", params: { trust: 80, choice: "stag" } },
    { en: "Low Trust (30%)", he: "אמון נמוך (30%)", params: { trust: 30, choice: "hare" } }
  )
};
