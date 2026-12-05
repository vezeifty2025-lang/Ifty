# Episode builder for Ash engine.
# usage: python3 epbuild.py ep.py voice    -> prints Zeo voice text
#        python3 epbuild.py ep.py spec ws.json vo_c.wav out.json -> aligned spec
import sys, json, re, runpy, difflib, subprocess
ep = runpy.run_path(sys.argv[1])
L = ep['LINES']  # list of (tag, deva, hing, scene_key or None, overrides dict or None)
mode = sys.argv[2]
if mode == 'voice':
    print('\n'.join((f'[{t}] ' if t else '') + d for t, d, h, *_ in L)); sys.exit()
ws_json, wav, out = sys.argv[3:6]
wd = [(w[0], w[2].strip()) for seg in json.load(open(ws_json)) for w in seg['w']]
norm = lambda x: re.sub(r'[^\wऀ-ॿ]', '', x).replace('़', '').replace('ं', 'ं')
S = []  # script words: (deva, hing, line_idx)
for li, (t, d, h, *_) in enumerate(L):
    dw, hw = d.split(), h.split()
    assert len(dw) == len(hw), (li, len(dw), len(hw), d, h)
    for a, b in zip(dw, hw): S.append((a, b, li))
n, m = len(S), len(wd)
sim = lambda a, b: difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()
INF = 1e9
D = [[0.0] * (m + 1) for _ in range(n + 1)]; Bk = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1): D[i][0] = i * 0.6; Bk[i][0] = 1
for j in range(1, m + 1): D[0][j] = j * 0.6; Bk[0][j] = 2
for i in range(1, n + 1):
    for j in range(1, m + 1):
        c = 1 - sim(S[i - 1][0], wd[j - 1][1])
        opts = [(D[i - 1][j - 1] + c, 0), (D[i - 1][j] + 0.6, 1), (D[i][j - 1] + 0.6, 2)]
        D[i][j], Bk[i][j] = min(opts)
T = [None] * n; i, j = n, m
while i > 0 and j > 0:
    b = Bk[i][j]
    if b == 0:
        if sim(S[i - 1][0], wd[j - 1][1]) > 0.25 or True: T[i - 1] = wd[j - 1][0]
        i -= 1; j -= 1
    elif b == 1: i -= 1
    else: j -= 1
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav], capture_output=True, text=True).stdout)
# fix monotonic + interpolate gaps by energy-free linear spacing
known = [(k, T[k]) for k in range(n) if T[k] is not None]
for k in range(n):
    if T[k] is None:
        prev = max([kk for kk, _ in known if kk < k], default=None); nxt = min([kk for kk, _ in known if kk > k], default=None)
        t0 = T[prev] if prev is not None else 0.0; t1 = T[nxt] if nxt is not None else dur - 0.4
        a = prev if prev is not None else -1; b = nxt if nxt is not None else n
        T[k] = t0 + (t1 - t0) * (k - a) / (b - a)
for k in range(1, n):
    if T[k] < T[k - 1] + 0.05: T[k] = T[k - 1] + 0.05
words = '|'.join(f'{T[k]:.2f} {S[k][1]}' for k in range(n))
line_t = {}
for k in range(n): line_t.setdefault(S[k][2], T[k])
breaks = [round(line_t[li], 2) for li in sorted(line_t)]
seq = []
for li, (t, d, h, key, *rest) in enumerate(L):
    if key: seq.append({'k': key, 't': 0.0 if not seq else round(line_t[li] - 0.05, 2), 'o': (rest[0] if rest and rest[0] else {}), **({'n': rest[1]} if len(rest) > 1 and rest[1] else {})})
like = [line_t[li] for li, l in enumerate(L) if l[0] == 'like-whisper' or 'LIKE' in l[2]]
spec = {'dur': round(dur + 0.6, 2), 'words': words, 'breaks': breaks, 'T': [x['t'] for x in seq], 'seq': seq,
        'likeAt': round(like[0], 2) if like else 40, 'likeEnd': round((like[0] + 3.2) if like else 43, 2), 'txt': ep['TXT'], 'num': ep['NUM']}
json.dump(spec, open(out, 'w'), ensure_ascii=False)
print('ok', n, 'words', m, 'whisper', len(seq), 'scenes', 'dur', spec['dur'])
for x in seq: print(x['t'], x['k'])
