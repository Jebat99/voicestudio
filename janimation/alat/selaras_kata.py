#!/usr/bin/env python3
"""Selaraskan sari kata dengan suara: masa SETIAP perkataan diukur daripada audio (penjajaran paksa CTC).

Teks dan susunan baris dalam `sari_kata` (adegan.json) dianggap betul; alat ini mencari bila setiap
perkataan benar-benar disebut dalam `episod.audio`, lalu menulis semula `mula`, `tamat` dan `kata[]`
setiap baris, serta `cakap` (julat lip-sync setiap watak; baris berwatak "A+B" = kedua-dua bercakap).
Seluruh skrip dijajarkan sekali gus pada seluruh audio, jadi baris tidak boleh "teranjak" ke ayat lain.

Model: Omnilingual ASR 300M CTC (Meta, 1600+ bahasa termasuk Melayu), ONNX int8 dari keluaran sherpa-onnx:
  mkdir -p ~/.cache/janimation && cd ~/.cache/janimation && curl -LO \\
    https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12.tar.bz2
  tar xjf sherpa-onnx-omnilingual-asr-*.tar.bz2 && pip install onnxruntime numpy

Guna:  python3 janimation/alat/selaras_kata.py janimation/03_episod/EPxxx_* [--model DIR] [--semak]
       --semak: cetak transkripsi model bagi setiap baris (untuk menyemak teks skrip) tanpa menulis fail.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np

SR = 16000
LALAI = os.path.expanduser("~/.cache/janimation/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-*")


def _model_dir(arg: str | None) -> Path:
    found = [arg] if arg else sorted(glob.glob(LALAI))
    if not found or not Path(found[-1], "model.int8.onnx").exists():
        sys.exit("RALAT: model tiada. Lihat arahan muat turun di bahagian atas fail ini (atau beri --model DIR).")
    return Path(found[-1])


NOMBOR = {"0": "kosong", "1": "satu", "2": "dua", "3": "tiga", "4": "empat", "5": "lima", "6": "enam", "7": "tujuh", "8": "lapan", "9": "sembilan", "10": "sepuluh"}


def _norm(w: str) -> str:
    """Perkataan paparan → huruf yang disebut (huruf kecil a-z, nombor → perkataan BM, ulangan >2 diringkaskan)."""
    w = unicodedata.normalize("NFKD", w).encode("ascii", "ignore").decode().lower()
    w = re.sub(r"[^a-z0-9]", "", w)
    w = NOMBOR.get(w, w)
    return re.sub(r"(.)\1{2,}", r"\1\1", w)


def _logprobs(model: Path, wav: Path) -> tuple[np.ndarray, float]:
    import onnxruntime as ort
    pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(wav), "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
                                       capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
    # Model merosot pada input panjang (>~30 s keluar hampir semua 'blank'), jadi jalankan dalam tetingkap
    # 16 s dengan konteks 2 s di kiri/kanan dan cantum hanya bingkai teras setiap tetingkap.
    sess = ort.InferenceSession(str(model / "model.int8.onnx"))
    DT, CORE, CTX = 0.02, 16.0, 2.0
    dur = len(pcm) / SR; n = int(round(dur / DT)); out = None; t0 = 0.0
    while t0 < dur:
        a, b = max(0.0, t0 - CTX), min(dur, t0 + CORE + CTX)
        x = pcm[int(a * SR):int(b * SR)]; x = (x - x.mean()) / (x.std() + 1e-7)
        lg = sess.run(None, {"x": x[None]})[0][0].astype(np.float64)
        if out is None: out = np.zeros((n, lg.shape[1]))
        dt = (b - a) / lg.shape[0]
        for f in range(int(round(t0 / DT)), min(n, int(round(min(dur, t0 + CORE) / DT)))):
            out[f] = lg[min(lg.shape[0] - 1, int((f * DT + DT / 2 - a) / dt))]
        t0 += CORE
    out -= out.max(-1, keepdims=True)
    return out - np.log(np.exp(out).sum(-1, keepdims=True)), DT


def _align(lp: np.ndarray, words: list[list[int]], space: int, blank: int = 0) -> list[tuple[int, int]]:
    """Viterbi CTC: perkataan mesti ikut susunan; ruang antara perkataan pilihan. Pulang (bingkai mula, akhir) setiap perkataan."""
    lab, owner = [], []
    for i, w in enumerate(words):
        if i:
            lab.append(space); owner.append(-1)
        for c in w:
            lab.append(c); owner.append(i)
    S = 2 * len(lab) + 1
    tok = np.full(S, blank); tok[1::2] = lab
    preds = [[s] + ([s - 1] if s else []) for s in range(S)]
    for s in range(3, S, 2):
        j = (s - 1) // 2
        if tok[s] != tok[s - 2]:
            preds[s].append(s - 2)
        if j >= 2 and lab[j - 1] == space and owner[j - 1] == -1:  # langkau ruang pilihan
            preds[s] += [s - 3, s - 4] if tok[s] != tok[s - 4] else [s - 3]
    T = lp.shape[0]
    NEG = -1e18
    dp = np.full(S, NEG); dp[0] = lp[0, blank]; dp[1] = lp[0, tok[1]]
    back = np.zeros((T, S), np.int32)
    P = max(len(p) for p in preds)
    pm = np.array([p + [p[0]] * (P - len(p)) for p in preds])
    for t in range(1, T):
        cand = dp[pm]
        k = cand.argmax(1)
        back[t] = pm[np.arange(S), k]
        dp = cand[np.arange(S), k] + lp[t, tok]
    s = S - 1 if dp[S - 1] >= dp[S - 2] else S - 2
    path = np.zeros(T, np.int32)
    for t in range(T - 1, -1, -1):
        path[t] = s; s = back[t, s]
    span: dict[int, list[int]] = {}
    for t, s in enumerate(path):
        if s % 2 and owner[(s - 1) // 2] >= 0:
            span.setdefault(owner[(s - 1) // 2], [t, t])[1] = t
    return [tuple(span.get(i, (-1, -1))) for i in range(len(words))]


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ep"); ap.add_argument("--model"); ap.add_argument("--semak", action="store_true")
    a = ap.parse_args()
    ep = Path(a.ep).resolve(); model = _model_dir(a.model)
    data = json.loads((ep / "adegan.json").read_text(encoding="utf-8"))
    vocab = {l.rstrip("\n").rsplit(" ", 1)[0]: i for i, l in enumerate((model / "tokens.txt").read_text(encoding="utf-8").splitlines(True))}
    space = vocab[" "]
    lp, dt = _logprobs(model, ep / data["episod"]["audio"])
    subs = data["sari_kata"]
    disp = [s["teks"].split() for s in subs]
    flat = [(li, wi, [vocab[c] for c in _norm(w) if c in vocab]) for li, ws in enumerate(disp) for wi, w in enumerate(ws)]
    spoken = [f for f in flat if f[2]]
    spans = _align(lp, [f[2] for f in spoken], space)
    times: dict[tuple[int, int], tuple[float, float]] = {}
    for (li, wi, _), (b, e) in zip(spoken, spans):
        if b >= 0:
            times[(li, wi)] = (round(b * dt, 3), round((e + 1) * dt, 3))
    if a.semak:
        id2 = {i: t for t, i in vocab.items()}
        for li, s in enumerate(subs):
            ts = [times[(li, wi)] for wi in range(len(disp[li])) if (li, wi) in times]
            if not ts: continue
            b, e = int(ts[0][0] / dt), int(ts[-1][1] / dt)
            am = lp[b:e].argmax(-1); heard = "".join(id2[t] for i, t in enumerate(am) if t and (i == 0 or t != am[i - 1]))
            print(f"{ts[0][0]:6.2f}-{ts[-1][1]:6.2f} {s.get('watak', ''):3} {s['teks']}\n{'':17}dengar: {heard}")
        return
    for li, s in enumerate(subs):
        ws, kata = disp[li], []
        for wi, w in enumerate(ws):
            t = times.get((li, wi))
            if t is None:  # tanda/emoji tanpa bunyi: lekat pada perkataan sebelah
                prev = kata[-1]["tamat"] if kata else None
                nxt = next((times[(li, j)][0] for j in range(wi + 1, len(ws)) if (li, j) in times), prev)
                t = (prev if prev is not None else nxt, nxt if nxt is not None else prev)
            kata.append({"w": w, "mula": t[0], "tamat": t[1]})
        for i in range(len(kata) - 1):  # perkataan kekal menyala sehingga perkataan berikutnya bermula (jeda < 0.35 s)
            gap = kata[i + 1]["mula"] - kata[i]["tamat"]
            if 0 < gap < 0.35: kata[i]["tamat"] = kata[i + 1]["mula"]
        s["kata"] = kata; s["mula"] = kata[0]["mula"]; s["tamat"] = round(kata[-1]["tamat"] + 0.06, 3)
    cakap = []
    for s in subs:
        for who in [w for w in str(s.get("watak", "")).split("+") if w and w != "N"]:
            last = next((c for c in reversed(cakap) if c["watak"] == who), None)
            if last and last is cakap[-1] and s["mula"] - last["tamat"] < 0.45:
                last["tamat"] = s["tamat"]
            else:
                cakap.append({"watak": who, "mula": s["mula"], "tamat": s["tamat"]})
    data["cakap"] = cakap
    (ep / "adegan.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    miss = len(flat) - len(times)
    print(f"OK: {len(subs)} baris, {len(times)}/{len(flat)} perkataan dijajarkan ({miss} tanda tanpa bunyi) → sari_kata, cakap")


if __name__ == "__main__":
    main()
