#!/usr/bin/env python3
"""EP010 — muzik & SFX (masa ikut kata[].mula dalam adegan.json; suara = suara/narasi.wav)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]; KK = D["kata_kunci"]; SH = {s["id"]: s for s in D["scene"]}
OV = D["overlay"]
C, Am, F, G, Dm, E7 = (60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62), (62, 65, 69), (56, 59, 64)
KAMPUNG = [72, 74, 76, 79, 76, 74, 72, 74, 76, 76, 74, 72, 74, 72, 69, 67]
SENJA = [76, 74, 72, 69, 72, 74, 72, 67]

mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
s23, s28 = SH["SH23"]["mula"], SH["SH28"]["mula"]
mz.add(0, B.dram(s23 - .1, 112, .14))
mz.lagu(.3, s23 - .1, KAMPUNG, .27, [C, Am, F, G], voice="pluck", amp=.1, pad_amp=.03)
mz.lagu(s23, s28 - .1, SENJA, .5, [Am, F, C, G], amp=.08, pad_amp=.06, bass=False)
mz.add(s23, B.angin(s28 - s23, .05))
mz.add(s28, B.dram(PANJANG - s28, 120, .16))
mz.lagu(s28, PANJANG - .1, KAMPUNG, .25, [C, F, G, C], voice="pluck", amp=.11, pad_amp=.04)

fx.add(.02, B.whoosh(.4, .2))
for o in OV:
    if o["jenis"] == "tajuk":
        for t in o["masa"]: fx.add(t, B.pop(.22))
    if o["jenis"] == "kamus": fx.add(o["mula"], B.boing(.22))
    if o["jenis"] == "babak": fx.add(o["mula"], B.whoosh(.45, .18))
for t in (KK["ketiaq"], KK["petak"], KK["kelih"], KK["hah2"]): fx.add(t - .05, B.scratch(.32)); fx.add(t, B.hit(.25))
fx.add(KK["kamera"], B.shutter(.4))
for sid in ("SH04", "SH11", "SH19", "SH24"): fx.add(SH[sid]["mula"] + .1, B.pop(.25))
for i in range(int((SH["SH13"]["mula"] - SH["SH12"]["mula"]) / .34)): fx.add(SH["SH12"]["mula"] + i * .34, B.langkah(.14))
fx.add(KK["nat_game"], B.ting(.2))
fx.add(KK["sakit"], B.hit(.4)); fx.add(KK["sakit"], B.slide_down(.5, .12))
fx.add(KK["jerkoh"] + .05, B.jeritan(1.0, .3))
fx.add(KK["gelap"], B.slide_down(.4, .14))
fx.add(SH["SH26"]["mula"], B.whoosh(.8, .14)); fx.add(SH["SH27"]["mula"] + .1, B.glissando(.12))
for i in range(7): fx.add(SH["SH29"]["mula"] + .25 + i * .4, B.pop(.2))
fx.add(SH["SH28"]["mula"] + .4, B.boing(.25)); fx.add(SH["SH30"]["mula"] + .15, B.hit(.35))
fx.add(SH["SH31"]["mula"], B.fanfare(.26))
akhir = next(o for o in OV if o["jenis"] == "akhir"); fx.add(akhir["mula"], B.hit(.3))

B.campur(str(HERE / "suara/narasi.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")
