// EP008 — POV: Klang Jadi Ibu Negara Malaysia (parodi berita, gaya trailer aksi). Kanvas sahaja; grafik berita & sari kata di Remotion.
/* global W, H, INK, TAU, DATA, clamp, lerp, prog, easeOut, easeIn, easeInOut, easeBack, rng, noise, ell, rr, poly, line, star, heart,
   cam, shake, person, runPose, PRESET, murid, prop, speedLines, hLines, sparkles, confetti, puff, flash, vignette, skyGrad, burst, bolt, bigText, glow,
   blurred, grade, talkAmt, classroom, deskChair, shophouses, ground, road, palm, homeRoom, waterGun, helmet, boom, flare, teal, gtaSky, skylineDark,
   rays, klangSign, klangAerial, malaysiaMap, newsStudio, newsDesk, warStreet, kedaiRuncit, govBuilding, gangMap, motes */

function K(w, after = 0) { for (const s of DATA.sari_kata) for (const k of s.kata) if (k.mula >= after && k.w.replace(/[“”!,.?:]/g, "").toLowerCase().startsWith(w.toLowerCase())) return k.mula; return 1e9; }
function walkP(lt, k = .25, sp = 9) { const w = Math.sin(lt * sp) * k; return { la: [.15 - w, .1], ra: [.15 + w, .1], ll: [w * .6, 0], rl: [-w * .6, 0] }; }
function sunsetStreet(ctx, t) { gtaSky(ctx, t); skylineDark(ctx, 1150, "#3B1A55"); shophouses(ctx, -140, 1350, 5, 1, 17, true); ground(ctx, 1350, "#3A2A44"); road(ctx, 1480, 500, "#2E2638", true); }
function sparks(ctx, t, n = 40) { const r = rng(5); for (let i = 0; i < n; i++) { const x = r() * W, y = ((r() * H - t * (200 + r() * 300)) % H + H) % H; ell(ctx, x, y, 4, 4, ["#FFD23F", "#FF8A3D", "#FFFFFF"][i % 3]); } }
function mic(ctx, x, y, s = 1) { line(ctx, x, y, x + 40 * s, y + 180 * s, 18 * s, "#222"); ell(ctx, x, y, 34 * s, 34 * s, "#3A3A44", 5 * s); rr(ctx, x + 10 * s, y + 60 * s, 70 * s, 40 * s, 6 * s, "#C62828", 4 * s); }
function throne(ctx, x, y, s) { rr(ctx, x - 260 * s, y - 900 * s, 520 * s, 900 * s, 40 * s, "#C9962B", 8 * s); rr(ctx, x - 200 * s, y - 840 * s, 400 * s, 700 * s, 30 * s, "#8E1B1B", 6 * s); rr(ctx, x - 320 * s, y - 380 * s, 640 * s, 120 * s, 30 * s, "#C9962B", 8 * s); star(ctx, x, y - 950 * s, 70 * s, "#FFD23F", 6 * s); }
function kuali(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(0, 0, 110 * s, 60 * s, 0, 0, Math.PI); ctx.closePath(); ctx.fillStyle = "#2B2B30"; ctx.fill(); ctx.lineWidth = 6 * s; ctx.strokeStyle = INK; ctx.stroke(); line(ctx, 100 * s, 0, 200 * s, -30 * s, 16 * s, "#5A3E2B"); ctx.restore(); }
function hiya(ctx, x, y, k, txt = "HIYAA!") { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k * .7; bigText(ctx, txt, x, y - k * 40, 72, "#FFFFFF", .7 + .5 * easeOut(k), -.12, "#C62828"); ctx.restore(); }
function boomAt(ctx, T, times, pos) { times.forEach((t0, i) => boom(ctx, pos[i % pos.length][0], pos[i % pos.length][1], 380, prog(T, t0, t0 + .9))); }

const SCENES = {
  SC01(ctx, lt, d, T) {
    cam(ctx, { x: 540, y: 1100, z: 1 + lt * .05 }, () => {
      gtaSky(ctx, T); skylineDark(ctx, 1500); ell(ctx, 540, 1420, 900, 260, "#3B1A55");
      for (let i = 0; i < 5; i++) { const k = easeBack(prog(lt, .1 + i * .18, .4 + i * .18)); if (k <= 0) continue; ctx.save(); ctx.translate(0, (1 - k) * -400); klangSignLetter(ctx, i, 540, 1200, 1); ctx.restore(); }
      for (const x of [-170, 1250]) palm(ctx, x, 1700, 620); ground(ctx, 1500, "#1E0F33");
    });
    flare(ctx, 760, 820, 1.1); teal(ctx, .2); vignette(ctx, .4, "20,0,40");
    if (lt < .12) flash(ctx, 1 - lt * 8, "#FFFFFF");
  },
  SC02(ctx, lt, d, T, env) {
    const ta = talkAmt(T, env, "ANCHOR");
    cam(ctx, { x: 540, y: 1000, z: 1.05 + lt * .04 }, () => {
      newsStudio(ctx, T);
      person(ctx, 540, 2100, 1300, { p: "ANCHOR", pose: { la: [.3, 1.4], ra: [.45, 1.2 + Math.sin(lt * 6) * .2] }, face: { eyes: "sparkle", mouth: ta > .04 ? "talk" : "smile", talk: ta }, t: T });
      newsDesk(ctx, 1500);
    });
  },
  SC03(ctx, lt, d, T) {
    const beats = [.85, 1.95, 3.05];
    cam(ctx, { x: 540, y: 1050, z: 1.02 }, () => {
      sunsetStreet(ctx, T);
      const kicks = beats.map(b => prog(lt, b, b + .5));
      person(ctx, 210, 2100, 1080, { p: "MAKCIK-KAMPUNG", pose: kicks[0] > 0 ? { la: [1.3, .2], ra: [2.4, .3], ll: [.05, 0], rl: [1.6, 0] } : "stand", face: { eyes: kicks[0] > 0 ? "sus" : "normal", mouth: kicks[0] > 0 ? "open" : "smile", brow: "angry" }, t: T });
      if (kicks[0] > 0) kuali(ctx, 90, 1060, .9, -.6);
      person(ctx, 540, 2120, 1120, { p: "TOK-KAMPUNG", pose: kicks[1] > 0 ? { la: [2.0, .2], ra: [.9, 1.4], ll: [-.5, 0], rl: [.5, 0] } : "stand", face: { eyes: kicks[1] > 0 ? "sus" : "normal", mouth: kicks[1] > 0 ? "open" : "flat" }, t: T });
      person(ctx, 870, 2100, 1100, { p: "WARTAWAN", pose: kicks[2] > 0 ? { la: [.3, 1.4], ra: [1.5, -1.0], ll: [.3, 0], rl: [-.2, 0] } : "stand", face: { eyes: kicks[2] > 0 ? "sus" : "normal", mouth: kicks[2] > 0 ? "open" : "flat" }, t: T });
      beats.forEach((b, i) => hiya(ctx, [210, 540, 870][i], 820, prog(lt, b, b + .8), ["HIYAA!", "HAIT!", "CIAT!"][i]));
    });
    teal(ctx, .18);
  },
  SC04(ctx, lt, d, T) {
    const st = lt * .55;
    cam(ctx, { x: 540, y: 1050, z: 1.05 + lt * .03 }, () => {
      gtaSky(ctx, T); skylineDark(ctx, 1250, "#3B1A55"); ground(ctx, 1250, "#2E2638"); road(ctx, 1250, 900, "#2E2638", false);
      const crew = [[150, 2030, 1000, murid("L", 3)], [370, 2080, 1060, murid("P", 4)], [620, 2100, 1100, murid("L", 7)], [880, 2050, 1030, murid("P", 9)]];
      crew.forEach(([x, y, h, p], i) => person(ctx, x, y - Math.abs(Math.sin(st * 6 + i)) * 12, h, { p, pose: walkP(st + i * .3, .2, 6), face: { eyes: "normal", shades: true, mouth: "smirk" }, t: T }));
      sparks(ctx, T, 30);
    });
    flare(ctx, 540, 1000, 1); teal(ctx, .25); vignette(ctx, .45, "20,0,40");
  },
  SC05(ctx, lt, d, T) {
    const t1 = K("beg", 14), t2 = K("pembaris", 14), t3 = K("pistol", 14), cut = T < t1 ? 0 : T < t2 ? 1 : T < t3 ? 2 : 3;
    cam(ctx, { x: 540, y: 1000, z: cut ? 1.35 : 1.02, ...shake(T - [0, t1, t2, t3][cut], cut ? 6 * (1 - prog(T, [0, t1, t2, t3][cut], [0, t1, t2, t3][cut] + .3)) : 0) }, () => {
      if (cut === 0) { sunsetStreet(ctx, T); for (let i = 0; i < 4; i++) person(ctx, 160 + i * 250, 2100, 1000, { p: murid(i % 2 ? "P" : "L", 20 + i), pose: walkP(lt + i, .18), face: { eyes: "normal", mouth: "smirk", shades: i % 2 === 0 }, t: T }); return; }
      burst(ctx, 540, 900, ["", "#5A6270", "#2E3A7A", "#AD1457"][cut], ["", "#6E7783", "#3D4C99", "#D81B60"][cut], 22, T * .4);
      const p = murid(cut === 3 ? "P" : "L", 30 + cut);
      person(ctx, 540, 2200, 1450, { p, pose: cut === 1 ? "hug" : cut === 2 ? { la: [2.6, .2], ra: [2.6, .2] } : { la: [.12, .05], ra: [1.4, .1] }, face: { eyes: cut === 1 ? "half" : "sparkle", mouth: cut === 1 ? "flat" : "grin", shades: cut === 2 }, t: T });
      if (cut === 1) rr(ctx, 380, 1250, 320, 360, 40, "#3D7DD8", 8);
      if (cut === 2) { ctx.save(); ctx.translate(540, 620); ctx.rotate(-.1); rr(ctx, -40, -560, 80, 900, 10, "#F5D76E", 7); for (let i = 0; i < 14; i++) line(ctx, -40, -520 + i * 60, -10, -520 + i * 60, 4); ctx.restore(); star(ctx, 560, 160 + Math.sin(T * 6) * 20, 50, "#FFFFFF", 0, 4, .2); }
      if (cut === 3) { waterGun(ctx, 820, 1180, 1.2, "#FF5FA2"); for (let i = 0; i < 10; i++) ell(ctx, 1100 - i * 60 + (T * 600 % 60), 1150 - i * 8, 14, 10, "#7EC8F2"); }
    });
    teal(ctx, .15);
  },
  SC06(ctx, lt, d, T, env) {
    const tc = talkAmt(T, env, "CIKGU");
    cam(ctx, { x: 560, y: 1000, z: 1.04 }, () => {
      classroom(ctx, T, { desks: false, noRays: true });
      rr(ctx, 100, 300, 620, 380, 12, "#FFFFFF", 8); ctx.fillStyle = "#C62828"; ctx.font = "900 96px Inter"; ctx.fillText("BERGADUH", 140, 450); ctx.fillStyle = "#1E2A4A"; ctx.font = "900 130px Inter"; ctx.fillText("101", 300, 610);
      person(ctx, 780, 2150, 1400, { p: "CIKGU-KLANG", pose: { la: [.12, .05], ra: [1.4, .9] }, face: { eyes: "normal", shades: true, mouth: tc > .04 ? "talk" : "smirk", talk: tc }, hold: { r: "ruler" }, t: T });
      for (let i = 0; i < 2; i++) person(ctx, 180 + i * 300, 2500, 1300, { p: murid(i ? "P" : "L", 40 + i), face: { eyes: "normal", mouth: "o", look: 1 }, t: T });
    });
  },
  SC07(ctx, lt, d, T, env) {
    const tc = talkAmt(T, env, "CIKGU");
    cam(ctx, { x: 540, y: 900, z: 1.4 }, () => {
      blurred(ctx, 4, c => classroom(c, T, { desks: false, noRays: true }));
      person(ctx, 540, 2150, 1450, { p: "CIKGU-KLANG", pose: { la: [.12, .05], ra: [1.2, -.1] }, face: { eyes: "normal", shades: true, mouth: tc > .04 ? "talk" : "smirk", talk: tc }, t: T });
    });
    if (lt > 1.2) bigText(ctx, "KELAS TAMBAHAN 😱", 540, 380, 72, "#FFD23F", easeBack(prog(lt, 1.2, 1.5)), -.05, "#000");
  },
  SC08(ctx, lt, d, T) {
    const tb = K("Bukit", 27), tr = K("Rantau", 27), lightning = Math.sin(T * 9) > .97;
    cam(ctx, { x: 540, y: 960, z: 1 + lt * .02 }, () => {
      poly(ctx, [[0, 0], [W, 0], [0, H]], "#8E1B1B"); poly(ctx, [[W, 0], [W, H], [0, H]], "#0D2A5C");
      glow(ctx, 270, 900, 600, "255,120,90", .35); glow(ctx, 810, 900, 600, "90,160,255", .35);
      const a = easeBack(prog(T, tb, tb + .4)), b = easeBack(prog(T, tr, tr + .4));
      if (a > 0) { ctx.save(); ctx.translate(270, 2000); ctx.scale(a, a); person(ctx, 0, 0, 1100, { p: murid("L", 51), pose: { la: [.12, .05], ra: [1.4, .2] }, face: { eyes: "sus", mouth: "smirk", shades: true }, t: T }); waterGun(ctx, 140, -760, .9, "#FFD23F"); ctx.restore(); }
      if (b > 0) { ctx.save(); ctx.translate(810, 2000); ctx.scale(-b, b); person(ctx, 0, 0, 1100, { p: murid("L", 62), pose: { la: [.12, .05], ra: [1.4, .2] }, face: { eyes: "sus", mouth: "smirk" }, t: T }); waterGun(ctx, 140, -760, .9, "#7EC8F2"); ctx.restore(); }
      bigText(ctx, "PERLAWANAN PERSAHABATAN", 540, 300, 50, "#FFFFFF", easeBack(prog(lt, .1, .4)), 0, "#000");
      if (a > 0) bigText(ctx, "BUKIT TINGGI", 300, 520, 58, "#FFD23F", a, -.05, "#000");
      if (b > 0) bigText(ctx, "RANTAU PANJANG", 780, 520, 52, "#7EC8F2", b, .05, "#000");
      if (b > 0) bigText(ctx, "VS", 540, 860, 200, "#FFFFFF", easeBack(prog(T, tr + .3, tr + .7)), 0, "#C62828");
      bigText(ctx, "SENJATA: PISTOL AIR SAHAJA", 540, 1110, 40, "#FFFFFF", easeBack(prog(lt, 1.5, 1.8)), 0, "#000");
      if (lightning) { bolt(ctx, 540, 650, 140, "#FFFFFF"); }
    });
    if (lightning) flash(ctx, .25); teal(ctx, .12);
  },
  SC09(ctx, lt, d, T, env) {
    const tp = talkAmt(T, env, "PENGULAS");
    cam(ctx, { x: 540, y: 950, z: 1.2 + tp * .04, ...shake(lt, tp * 6) }, () => {
      skyGrad(ctx, [[0, "#12082A"], [1, "#3A0F4A"]]);
      for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalCompositeOperation = "screen"; const a = -1.9 + i * .4 + Math.sin(T * 1.5 + i) * .2; const g = ctx.createLinearGradient(540, 0, 540 + Math.cos(a) * 1600, Math.sin(a) * -1600); g.addColorStop(0, "rgba(255,255,220,.35)"); g.addColorStop(1, "rgba(255,255,220,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(100 + i * 300, 1500); ctx.lineTo(100 + i * 300 - 260, 0); ctx.lineTo(100 + i * 300 + 260, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
      for (let i = 0; i < 16; i++) { const x = i * 75, y = 1500 + Math.abs(Math.sin(T * 8 + i)) * -40; ell(ctx, x, y, 40, 46, "#1A0B24"); rr(ctx, x - 50, y + 30, 100, 300, 30, "#1A0B24"); }
      person(ctx, 540, 2150, 1450, { p: "PENGULAS", pose: { la: [.12, .05], ra: [2.5 + Math.sin(T * 10) * .2, .3] }, face: { eyes: "star", mouth: tp > .04 ? "talk" : "open", talk: Math.max(.3, tp) }, t: T });
      line(ctx, 420, 920, 660, 920, 10, "#111"); ell(ctx, 410, 1000, 30, 40, "#111", 4); mic(ctx, 650, 1100, .9);
      confetti(ctx, 40, 3, lt);
    });
  },
  SC10(ctx, lt, d, T) {
    cam(ctx, { x: 560, y: 1000, z: 1.05 + lt * .02 }, () => {
      homeRoom(ctx); ctx.save(); ctx.globalAlpha = .5 + .3 * Math.sin(T * 12); glow(ctx, 810, 470, 260, "255,90,40", .6); ctx.restore();
      person(ctx, 760, 2150, 1400, { p: "ABANG-MILO", pose: { la: [.6, 2.3], ra: [.6, 2.3] }, face: { eyes: "normal", mouth: "wavy", sweat: 1.1, look: 1, brow: "worried" }, t: T });
    });
    teal(ctx, .12);
  },
  SC11(ctx, lt, d, T) {
    const th = K("helmet", 40), tj = K("jaket", 40), tg = K("pistol", 42), tm = K("Milo", 44);
    const P = Object.assign({}, PRESET["ABANG-MILO"], T > tj ? { top: { t: "jacket", c: "#556B2F", inner: "#3E4E24" } } : {});
    cam(ctx, { x: 540, y: 950, z: 1.25 + lt * .03 }, () => {
      gtaSky(ctx, T); skylineDark(ctx, 1500, "#2A1240");
      rays(ctx, 540, 900, -Math.PI / 2, TAU, 14, 1500, T, "255,220,160", .2);
      const pr = person(ctx, 540, 2200, 1500, { p: P, pose: T > tg ? { la: [.6, 1.6], ra: [1.3, .3] } : "stand", face: { eyes: "sus", mouth: "flat", brow: "angry", shades: false }, t: T });
      const hy = lerp(-600, pr.headY - pr.hr * .45, easeIn(prog(T, th - .3, th)));
      if (T > th - .3) helmet(ctx, 540, hy, .95);
      if (T > tg) waterGun(ctx, 760, 1200, 1.1, "#FF5FA2", -.1);
      for (const sd of [-1, 1]) line(ctx, 540 + sd * pr.hr * .55, pr.headY + pr.hr * .3, 540 + sd * pr.hr * .85, pr.headY + pr.hr * .45, 14, "#3E4E24");
      if (T > tm) { rr(ctx, 160, 1150, 200, 280, 20, "#2E7D32", 7); ctx.fillStyle = "#FFFFFF"; ctx.font = "900 34px Inter"; ctx.fillText("COKLAT", 182, 1300); }
    });
    flare(ctx, 820, 700, .9); teal(ctx, .25);
  },
  SC12(ctx, lt, d, T) {
    cam(ctx, { x: 540, y: 1000, z: 1.06, ...shake(T, 14) }, () => {
      warStreet(ctx, T);
      person(ctx, 540, 2150, 1350, { p: Object.assign({}, PRESET["ABANG-MILO"], { top: { t: "jacket", c: "#556B2F", inner: "#3E4E24" } }), pose: "shock", face: { eyes: "shock", mouth: "jaw", sweat: 1.3 }, t: T, squash: Math.sin(T * 20) * .04 });
      helmet(ctx, 540, 2150 - 1350 * .885 - 1350 * .105 * .45, 1.0);
      boomAt(ctx, T, [49.1, 50.2], [[220, 900], [880, 760]]);
      for (const t0 of [48.2, 48.6, 49.6, 50.5]) { const k = prog(T, t0, t0 + .3); if (k > 0 && k < 1) bigText(ctx, "BANG!", 200 + (t0 * 300 % 600), 500 + (t0 * 170 % 300), 80, "#FFFFFF", 1 + k * .4, -.2, "#C62828"); }
    });
    puff(ctx, 540, 1900, 300, "#BBA", .35); teal(ctx, .15);
  },
  SC13(ctx, lt, d, T, env) {
    const tl = talkAmt(T, env, "LELAKI"), beep = T > 53.92 && T < 54.7;
    cam(ctx, { x: 540, y: 900, z: 1.4, ...shake(T, 8) }, () => {
      blurred(ctx, 3, c => warStreet(c, T)); boomAt(ctx, T, [51.6, 53.1], [[230, 700], [860, 600]]);
      const pr = person(ctx, 540, 2150, 1450, { p: Object.assign({}, PRESET["ABANG-MILO"], { top: { t: "jacket", c: "#556B2F", inner: "#3E4E24" } }), pose: { la: [.9, .7], ra: [1.0, .6] }, face: { eyes: "shock", mouth: tl > .04 ? "talk" : "open", talk: Math.max(.35, tl), sweat: 1.3, vein: true }, t: T });
      helmet(ctx, 540, pr.headY - pr.hr * .45, .95);
      if (beep) { rr(ctx, 540 - pr.hr * .7, pr.headY + pr.hr * .45, pr.hr * 1.4, pr.hr * .5, 10, "#000"); ctx.fillStyle = "#FFFFFF"; ctx.font = `900 ${pr.hr * .3}px Inter`; ctx.textAlign = "center"; ctx.fillText("BEEP", 540, pr.headY + pr.hr * .82); ctx.textAlign = "left"; }
    });
    teal(ctx, .15);
  },
  SC14(ctx, lt, d, T) {
    const dive = prog(lt, 1.6, 2.4), x = lerp(-200, 520, easeOut(prog(lt, 0, 1.6)));
    cam(ctx, { x: 540, y: 1000, z: 1.02 }, () => {
      kedaiRuncit(ctx, T);
      const P = Object.assign({}, PRESET["ABANG-MILO"], { top: { t: "jacket", c: "#556B2F", inner: "#3E4E24" } });
      if (dive < 1) { ctx.save(); ctx.translate(dive > 0 ? lerp(x, 760, dive) : x, 2150 - Math.sin(Math.PI * dive) * 400); ctx.rotate(dive * 1.3); person(ctx, 0, 0, 1250, { p: P, pose: dive > 0 ? { la: [2.8, 0], ra: [2.8, 0] } : runPose(lt, 1.5), face: { eyes: "shock", mouth: "open", sweat: 1.2 }, t: T, shadow: false }); helmet(ctx, 0, -1250 * .93, .85); ctx.restore(); }
      else { person(ctx, 640, 1900, 1150, { p: P, face: { eyes: "normal", mouth: "wavy", sweat: 1, look: -1 }, t: T }); helmet(ctx, 640, 1900 - 1150 * .93, .78); }
      rr(ctx, 420, 1460, 760, 480, 10, "#8C6440", 7); for (let c = 0; c < 6; c++) for (let r = 0; r < 2; r++) { rr(ctx, 440 + c * 122, 1490 + r * 220, 110, 190, 10, "#FFD23F", 4); ctx.fillStyle = "#C62828"; ctx.fillRect(452 + c * 122, 1530 + r * 220, 86, 24); }
      if (dive > 0 && dive < 1) for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(700 + i * 50, 1400 - dive * 500 + i * 30); ctx.rotate(dive * 6 + i); rr(ctx, -40, -60, 80, 120, 8, "#FFD23F", 4); ctx.restore(); }
    });
  },
  SC15(ctx, lt, d, T, env) {
    const ta = talkAmt(T, env, "ANCHOR2");
    cam(ctx, { x: 540, y: 1000, z: 1.05 + lt * .03 }, () => {
      newsStudio(ctx, T, 1);
      person(ctx, 540, 2100, 1320, { p: "ANCHOR2", pose: { la: [.3, 1.4], ra: [.3, 1.4] }, face: { eyes: "normal", mouth: ta > .04 ? "talk" : "flat", talk: ta, brow: "worried" }, t: T });
      newsDesk(ctx, 1500, 1);
    });
  },
  SC16(ctx, lt, d, T) {
    const ts = [K("Bukit", 60), K("Rantau", 60), K("Pandamaran", 60)], k = (ts.filter(t => T >= t).length + 0) / 3 + (T < ts[0] ? prog(lt, 0, 1) * .1 : 0);
    cam(ctx, { x: 540, y: 880, z: 1.0 }, () => {
      gangMap(ctx, T, Math.min(1, k + .001));
      const pos = [[360, 740, "#E53935"], [770, 760, "#1E88E5"], [556, 1180, "#43A047"]];
      pos.forEach(([x, y, c], i) => { const a = easeBack(prog(T, ts[i], ts[i] + .35)); if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(a, a); person(ctx, 0, 0, 520, { p: Object.assign({}, PRESET["KETUA-SAMSENG"], { top: { t: "jacket", c, inner: "#111" } }), face: { eyes: "normal", shades: true, mouth: "smirk" }, t: T, shadow: false }); ctx.restore(); });
    });
  },
  SC17(ctx, lt, d, T, env) {
    const tw = talkAmt(T, env, "WARTAWAN");
    cam(ctx, { x: 540, y: 950, z: 1.2 }, () => {
      blurred(ctx, 3, c => govBuilding(c, T));
      person(ctx, 540, 2150, 1450, { p: "WARTAWAN", pose: { la: [.12, .05], ra: [.9, 1.5] }, face: { eyes: "normal", mouth: tw > .04 ? "talk" : "flat", talk: tw }, t: T });
      mic(ctx, 720, 1080, 1);
    });
    teal(ctx, .12);
  },
  SC18(ctx, lt, d, T, env) {
    const tk = talkAmt(T, env, "KETUA"), up = T > K("turun", 70) - .1;
    cam(ctx, { x: 540, y: 1000, z: 1.12 + lt * .02 }, () => {
      govBuilding(ctx, T); throne(ctx, 540, 2000, 1.1);
      person(ctx, 540, up ? 2150 : 1980, up ? 1400 : 1150, { p: "KETUA-SAMSENG", pose: up ? { la: [.12, .05], ra: [1.4, .5] } : { la: [.4, 1.6], ra: [.4, 1.6] }, face: { eyes: "normal", shades: true, mouth: tk > .04 ? "talk" : "smirk", talk: tk }, t: T });
      mic(ctx, 900, 1300, .9);
    });
    teal(ctx, .18);
  },
  SC19(ctx, lt, d, T, env) {
    const tw = talkAmt(T, env, "WARTAWAN");
    cam(ctx, { x: 540, y: 950, z: 1.3 }, () => {
      blurred(ctx, 4, c => govBuilding(c, T));
      person(ctx, 540, 2150, 1450, { p: "WARTAWAN", pose: { la: [.12, .05], ra: [.9, 1.5] }, face: { eyes: "sparkle", mouth: tw > .04 ? "talk" : "smile", talk: tw }, t: T });
      mic(ctx, 720, 1080, 1);
    });
  },
  SC20(ctx, lt, d, T, env) {
    const tk = talkAmt(T, env, "KETUA"), zp = easeOut(prog(lt, 0, .2));
    cam(ctx, { x: 540, y: lerp(1000, 900, zp), z: lerp(1.2, 1.5, zp), ...shake(lt, 16 * (1 - prog(lt, .2, 2.5)) + tk * 6) }, () => {
      burst(ctx, 540, 800, "#7A0E0E", "#B71C1C", 24, lt * .8); for (const [x, y] of [[150, 380], [930, 330], [900, 900], [170, 930]]) bolt(ctx, x, y, 110);
      person(ctx, 540, 2150, 1500, { p: "KETUA-SAMSENG", pose: "flex", face: { eyes: "normal", shades: true, mouth: tk > .04 ? "talk" : "open", talk: Math.max(.35, tk), vein: true }, t: T });
    });
    flash(ctx, 1 - prog(lt, 0, .15));
  },
  SC21(ctx, lt, d, T) {
    cam(ctx, { x: 540, y: 900, z: 1 + lt * .06 }, () => {
      gtaSky(ctx, T); malaysiaMap(ctx, 600, 860, 1.6, "#2E8B57", T);
      bigText(ctx, "IBU NEGARA", 330, 700, 70, "#FFD23F", easeBack(prog(lt, .3, .6)), -.06, "#000");
      for (let i = 0; i < 5; i++) { const t0 = .5 + i * .55, k = prog(lt, t0, t0 + .9); if (k <= 0 || k >= 1) continue; const x = 160 + i * 190, y = 300 + (i % 2) * 120; for (let j = 0; j < 14; j++) { const a = j / 14 * TAU; ell(ctx, x + Math.cos(a) * 160 * easeOut(k), y + Math.sin(a) * 160 * easeOut(k), 8, 8, ["#FFD23F", "#FF5FA2", "#7EC8F2"][j % 3]); } }
    });
    flare(ctx, 300, 900, .9); teal(ctx, .15);
  },
  SC22(ctx, lt, d, T) {
    const tk = K("Klang", 85);
    cam(ctx, { x: 540, y: 960, z: 1.0 }, () => {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); skyGrad(ctx, [[0, "#3E4E24"], [1, "#6B7B3A"]]);
      for (let i = 0; i < 3; i++) { person(ctx, 120 + i * 140, 1500 + i * 30, 640, { p: { skin: "tan", hair: "buzz", hairCol: "#222", eye: "#333", top: { t: "shirtL", c: "#556B2F" }, bot: { t: "pants", c: "#4A5E28" }, shoe: "#111" }, pose: { la: [.12, .05], ra: [.5, 2.75] }, face: { eyes: "normal", mouth: "flat" }, t: T }); helmet(ctx, 120 + i * 140, 1500 + i * 30 - 640 * .93, .45); }
      bigText(ctx, "NEGARA LAIN", 270, 330, 60, "#FFFFFF", 1, 0, "#000"); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); gtaSky(ctx, T);
      if (T > tk - .1) { ["#E53935", "#1E88E5", "#43A047"].forEach((c, i) => { const a = easeBack(prog(T, tk + i * .15, tk + i * .15 + .35)); if (a <= 0) return; ctx.save(); ctx.translate(640 + i * 150, 1500 + i * 30); ctx.scale(a, a); person(ctx, 0, 0, 640, { p: Object.assign({}, PRESET["KETUA-SAMSENG"], { top: { t: "jacket", c, inner: "#111" } }), pose: { la: [.12, .05], ra: [1.3, .3] }, face: { eyes: "normal", shades: true, mouth: "smirk" }, t: T, shadow: false }); waterGun(ctx, 110, -420, .4, ["#FFD23F", "#7EC8F2", "#FF5FA2"][i]); ctx.restore(); }); }
      bigText(ctx, "KLANG", 810, 330, 80, "#FFD23F", 1, 0, "#000"); ctx.restore();
      line(ctx, W / 2, 0, W / 2, H, 14, "#FFFFFF"); bolt(ctx, W / 2, 900, 120);
    });
    teal(ctx, .15);
  },
  SC23(ctx, lt, d, T) {
    cam(ctx, { x: 540, y: 1100, z: 1.05 }, () => { klangAerial(ctx, T); });
    ctx.fillStyle = "rgba(10,0,25,.6)"; ctx.fillRect(0, 0, W, H); teal(ctx, .15);
  },
};
function klangSignLetter(ctx, i, x, y, s) { const L = "KLANG", lx = x + (i - 2) * 140 * s; line(ctx, lx, y + 60 * s, lx, y + 160 * s, 6 * s, "#3A2A4A"); ctx.save(); ctx.translate(lx, y); ctx.rotate((i - 2) * .02); ctx.font = `900 ${150 * s}px Inter`; ctx.textAlign = "center"; ctx.lineWidth = 12 * s; ctx.strokeStyle = INK; ctx.strokeText(L[i], 0, 50 * s); ctx.fillStyle = "#FFFFFF"; ctx.fillText(L[i], 0, 50 * s); ctx.restore(); }
