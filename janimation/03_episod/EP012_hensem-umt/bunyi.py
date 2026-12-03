#!/usr/bin/env python3
"""EP012 — muzik & SFX (masa ikut kata[].mula dalam adegan.json; suara = suara/narasi.wav)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]; KK = D["kata_kunci"]; SH = {s["id"]: s for s in D["scene"]}; OV = D["overlay"]
C, Am, F, G = (60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)
PANTAI = [72, 76, 79, 81, 79, 76, 74, 76, 72, 74, 76, 79, 77, 76, 74, 72]

mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
mz.add(0, B.angin(PANJANG, .03))
mz.add(SH["SH02"]["mula"], B.dram(PANJANG - SH["SH02"]["mula"], 116, .16))
mz.lagu(SH["SH02"]["mula"], PANJANG - .1, PANTAI, .26, [C, Am, F, G], voice="pluck", amp=.1, pad_amp=.04)
mz.lagu(0, SH["SH02"]["mula"], [76, 79, 81, 84], .5, [F, G], amp=.07, pad_amp=.05, bass=False)
for o in OV:
    if o["jenis"] == "tajuk":
        for t in o["masa"]: fx.add(t, B.pop(.22))
    if o["jenis"] == "pop": fx.add(o["mula"], B.pop(.28))
    if o["jenis"] == "cop": fx.add(o["mula"], B.hit(.3)); fx.add(o["mula"], B.stamp_sfx(.4))
fx.add(SH["SH02"]["mula"] + .1, B.whoosh(.35, .2))
for k in ("mat", "minah"): fx.add(KK[k], B.pop(.25))
for i, t in enumerate(KK["nama"]):
    if i == 4: fx.add(SH["SH12"]["mula"], B.dram_roll(t - SH["SH12"]["mula"], .3)); fx.add(t, B.fanfare(.3))
    else: fx.add(t - .3, B.whoosh(.3, .16)); fx.add(t, B.ting(.28))
fx.add(KK["ahmad_kacamata"] - .35, B.slide_down(.35, .1)); fx.add(KK["ahmad_kacamata"], B.ting(.2))
fx.add(KK["dua"], B.wah_wah(.16)); fx.add(KK["tahniah"], B.fanfare(.26))
akhir = next(o for o in OV if o["jenis"] == "akhir"); fx.add(akhir["mula"], B.hit(.3))
B.campur(str(HERE / "suara/narasi.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")
