#!/usr/bin/env python3
"""EP013 — muzik & SFX (masa ikut kata[].mula dalam adegan.json; suara = suara/narasi.wav)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]; KK = D["kata_kunci"]; SH = {s["id"]: s for s in D["scene"]}; OV = D["overlay"]
C, Am, F, G, Dm, E7, Em = (60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62), (62, 65, 69), (56, 59, 64), (52, 55, 59)
LOFI = [76, 74, 72, 74, 76, 79, 76, 74, 72, 69, 72, 74, 72, 69, 67, 69]
TEGANG = [69, 70, 69, 67, 69, 70, 72, 70]

mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
mz.add(0, B.dram(KK["b3"] - .1, 84, .1)); mz.lagu(0, KK["b3"] - .1, LOFI, .36, [F, C, Am, G], voice="pluck", amp=.085, pad_amp=.045)
mz.lagu(KK["b3"], KK["b4"] - .1, TEGANG, .55, [Dm, Am, E7, Am], amp=.07, pad_amp=.06, bass=False)
mz.add(KK["b3"], B.drone(KK["hitam"] - KK["b3"], .045))
for i, t in enumerate([x / 1.0 for x in range(int(KK["b4"] * 10), int(KK["hitam"] * 10), 9)]):
    fx.add(t / 10, B.heartbeat(.12 + .25 * i / 20))
fx.add(.02, B.whoosh(.4, .18))
for o in OV:
    if o["jenis"] == "tajuk":
        for t in o["masa"]: fx.add(t, B.pop(.2))
    if o["jenis"] == "babak": fx.add(o["mula"], B.whoosh(.45, .16))
fx.add(KK["insecure"] - .12, B.whoosh(.3, .2)); fx.add(KK["insecure"], B.hit(.4))
fx.add(KK["ting"], B.ting(.45)); fx.add(KK["ting"] + .12, B.ting(.3))
fx.add(KK["senyum"] + .4, B.stinger(.25))
fx.add(KK["hitam"], B.braam(.45)); fx.add(KK["malam"], B.hit(.5)); fx.add(KK["malam"], B.stinger(.35)); fx.add(KK["bersambung"], B.whoosh(.5, .16))
fx.add(KK["logo"], B.hit(.35)); fx.add(KK["logo"] + .2, B.glissando(.12)); fx.add(KK["logo"] + .6, B.ting(.25))
B.campur(str(HERE / "suara/narasi.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")
