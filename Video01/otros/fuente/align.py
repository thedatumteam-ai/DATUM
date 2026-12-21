# Alinea una narración de una sola toma con los 36 segmentos usando silencios + DP sobre duraciones esperadas
import json, sys, numpy as np, soundfile as sf
a, sr = sf.read(sys.argv[1]); a = a.mean(1) if a.ndim > 1 else a
ref = json.load(open('timeline_alex.json'))
n = len(ref)
win = int(0.01 * sr); e = np.array([np.sqrt(np.mean(a[i:i+win]**2)) for i in range(0, len(a)-win, win)])
thr = max(0.008, np.percentile(e, 20) * 1.8)
sil = e < thr
# silent runs >= 0.12 s -> candidate cut points (midpoints), with run length
cands = []; i = 0
while i < len(sil):
    if sil[i]:
        j = i
        while j < len(sil) and sil[j]: j += 1
        if (j - i) >= 12: cands.append(((i + j) / 2 * 0.01, (j - i) * 0.01, i * 0.01, j * 0.01))
        i = j
    else: i += 1
speech = [k for k in range(len(e)) if not sil[k]]
st, en = speech[0] * 0.01, speech[-1] * 0.01 + 0.01
cands = [c for c in cands if st + 0.2 < c[0] < en - 0.2]
exp = np.array([r['t1'] - r['t0'] for r in ref]); exp = exp / exp.sum()
# DP: choose n-1 cuts from cands in order, cost = deviation of segment proportions, reward longer silences
total = en - st; m = len(cands); INF = 1e18
pos = [st] + [c[0] for c in cands] + [en]
dp = np.full((n + 1, m + 2), INF); bk = np.zeros((n + 1, m + 2), int); dp[0][0] = 0
for k in range(1, n + 1):
    for j in range(1, m + 2):
        if k == n and j != m + 1: continue
        if k < n and j == m + 1: continue
        for i in range(j):
            if dp[k-1][i] >= INF: continue
            d = (pos[j] - pos[i]) / total
            c = dp[k-1][i] + ((d - exp[k-1]) / (exp[k-1] + 0.01)) ** 2 - (0.3 * cands[j-1][1] if j <= m else 0)
            if c < dp[k][j]: dp[k][j] = c; bk[k][j] = i
cuts = []; j = m + 1
for k in range(n, 0, -1): i = bk[k][j]; cuts.append(i); j = i
cuts = cuts[::-1]
segs = json.load(open('segments.json'))
for k in range(n):
    i0 = cuts[k]; i1 = cuts[k+1] if k + 1 < n else m + 1
    t0 = st if i0 == 0 else cands[i0-1][3] - 0.03
    t1 = en if i1 == m + 1 else cands[i1-1][2] + 0.03
    segs[k]['t0'] = round(t0, 3); segs[k]['t1'] = round(t1, 3)
    segs[k]['d'] = segs[k]['d'].replace('*90 *%', '*90%')
    print(f"{k:2d} {t0:6.2f} {t1:6.2f} {t1-t0:5.2f} exp {exp[k]*total:5.2f}  {segs[k]['s'][:45]}")
json.dump(segs, open('timeline.json', 'w'), ensure_ascii=False)
open('timeline.js', 'w').write('window.TL=' + json.dumps(segs, ensure_ascii=False) + ';')
print('total', round(en, 2), 'cands', m)
