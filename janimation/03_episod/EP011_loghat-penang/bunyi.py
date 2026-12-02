#!/usr/bin/env python3
"""EP011 — muzik & SFX (masa ikut kata[].mula dalam adegan.json; suara = suara/narasi.wav)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]; KK = D["kata_kunci"]; SH = {s["id"]: s for s in D["scene"]}; OV = D["overlay"]
C, Am, F, G, Dm, E7 = (60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62), (62, 65, 69), (56, 59, 64)
SAMSENG = [69, 72, 69, 67, 69, 72, 74, 72, 69, 67, 64, 67, 69, 69, 72, 76]
MAKAN = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 74, 71]

mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
s16, s27 = SH["SH16"]["mula"], SH["SH27"]["mula"]
mz.add(0, B.dram(s16 - .2, 104, .15)); mz.lagu(.3, KK["katmana"] - .2, SAMSENG, .3, [Am, Dm, E7, Am], voice="pluck", amp=.09, pad_amp=.04)
mz.add(KK["katmana"] - .3, B.braam(.4))
mz.add(s16, B.dram(PANJANG - s16, 118, .16)); mz.lagu(s16, PANJANG - .1, MAKAN, .26, [C, F, G, C], voice="pluck", amp=.1, pad_amp=.04)

fx.add(.02, B.whoosh(.4, .2))
for o in OV:
    if o["jenis"] == "tajuk":
        for t in o["masa"]: fx.add(t, B.pop(.22))
    if o["jenis"] in ("kamus", "pop"): fx.add(o["mula"], B.boing(.18) if o["jenis"] == "kamus" else B.pop(.25))
    if o["jenis"] == "babak": fx.add(o["mula"], B.whoosh(.45, .18))
for k in ("kanan", "kiri"): fx.add(KK[k], B.pop(.3))
fx.add(SH["SH05"]["mula"] + 1.4, B.braam(.3))
for k in ("pistol1", "pistol2"): fx.add(KK[k] - .25, B.whoosh(.25, .12)); fx.add(KK[k], B.hit(.6))
for k in ("tampar1", "tampar2"): fx.add(KK[k] - .15, B.whoosh(.2, .14)); fx.add(KK[k], B.tampar(.55)); fx.add(KK[k] + .15, B.ting(.12))
fx.add(KK["blah"], B.slide_down(.5, .1)); fx.add(KK["mari"] - .05, B.scratch(.3))
for k in ("katmana", "nibong"): fx.add(KK[k] - .05, B.scratch(.3)); fx.add(KK[k], B.hit(.35))
fx.add(SH["SH18"]["mula"], B.slide_down(.8, .12))
fx.add(KK["kuning"], B.glissando(.12)); fx.add(KK["syuntik"], B.ting(.25))
fx.add(KK["tong"], B.boing(.3, .7))
for i in range(int((SH["SH27"]["mula"] - KK["berjalan"]) / .3)): fx.add(KK["berjalan"] + i * .3, B.langkah(.14))
fx.add(s27, B.whoosh(.6, .16)); fx.add(SH["SH28"]["mula"], B.fanfare(.26))
akhir = next(o for o in OV if o["jenis"] == "akhir"); fx.add(akhir["mula"], B.hit(.3))

B.campur(str(HERE / "suara/narasi.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")
