#!/usr/bin/env python3
"""EP014 — muzik & SFX (masa ikut kata[].mula dalam adegan.json; suara = suara/narasi.wav)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]; KK = D["kata_kunci"]; SH = {s["id"]: s for s in D["scene"]}; OV = D["overlay"]
C, Am, F, G, Dm, E7 = (60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62), (62, 65, 69), (56, 59, 64)
LICIK = [69, 72, 71, 69, 68, 69, 71, 72, 74, 72, 71, 69, 68, 64, 68, 69]
mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
mz.lagu(0, KK["b3"] - .1, LICIK, .42, [Am, Dm, E7, Am], voice="pluck", amp=.075, pad_amp=.05, bass=False)
mz.add(0, B.drone(KK["b3"], .035))
mz.add(KK["b3"], B.dram(KK["b4"] - KK["b3"], 96, .12)); mz.lagu(KK["b3"], KK["b4"] - .1, [64, 65, 64, 62, 64, 65, 67, 65], .45, [Am, Dm, Am, E7], amp=.07, pad_amp=.06, bass=False)
mz.lagu(KK["b4"], KK["amir"] - .1, [76, 74, 72, 74, 76, 79, 76, 74], .5, [F, C, G, Am], amp=.07, pad_amp=.05, bass=False)
mz.add(KK["amir"], B.drone(KK["hitam"] - KK["amir"], .06))
n = int((KK["hitam"] - KK["amir"]) / .8)
for i in range(n): fx.add(KK["amir"] + i * .8 * (1 - i / (n * 2.2)), B.heartbeat(.1 + .3 * i / max(1, n)))
for o in OV:
    if o["jenis"] == "tajuk":
        for t in o["masa"]: fx.add(t, B.pop(.2))
    if o["jenis"] == "babak": fx.add(o["mula"], B.whoosh(.45, .16))
fx.add(KK["fb"], B.whoosh(.6, .2)); fx.add(KK["fb"], B.glissando(.08)); fx.add(KK["fb_tamat"], B.whoosh(.4, .16))
fx.add(KK["apa"] - .1, B.whoosh(.3, .2)); fx.add(KK["apa"], B.hit(.45))
fx.add(KK["smirk"], B.stinger(.22))
fx.add(KK["video"] + .1, B.ting(.3)); fx.add(KK["habis"], B.braam(.45))
fx.add(KK["freeze"], B.hit(.5)); fx.add(KK["freeze"], B.stinger(.3)); fx.add(KK["hitam"], B.braam(.35))
fx.add(KK["logo"], B.hit(.3)); fx.add(KK["logo"] + .15, B.ting(.25))
B.campur(str(HERE / "suara/narasi.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")
