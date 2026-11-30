# caps/<n>.py defines CAPS = [(start, end, level, "text with *key* words", graphic|None), ...]
import json, sys, runpy, subprocess
n = sys.argv[1]
caps = runpy.run_path(f'caps/{n}.py')['CAPS']
dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'src/v{n}.mp4'],capture_output=True,text=True).stdout)
phrases = []
for (st, en, lv, text, gr) in caps:
    words = text.split()
    # split long captions into pages of <= 6 words (2 lines x 3)
    pages = [words[i:i+6] for i in range(0, len(words), 6)]
    tot = sum(len(w) for w in words) or 1
    t = st; span = en - st; acc = 0
    for pi, pg in enumerate(pages):
        p0 = st + span * acc / tot
        ws = []
        for w in pg:
            ws.append({'w': w.strip('*'), 't': round(st + span * acc / tot, 2), **({'key': True} if w.startswith('*') else {})})
            acc += len(w)
        p1 = st + span * acc / tot if pi < len(pages) - 1 else en
        half = (len(ws) + 1) // 2 if len(ws) > 3 else len(ws)
        lines = [ws[:half], ws[half:]] if half < len(ws) else [ws]
        phrases.append({'start': round(p0, 2), 'end': round(p1 + 0.15, 2), 'level': lv, 'lines': lines, **({'graphic': gr} if gr and pi == 0 else {})})
spec = {'src': f'face/b{n}.mp4', 'dur': round(dur, 2), 'cropTop': 0, 'glow': {'x': 0.6, 'y': 0.4, 'r': 300}, 'faceY': 0.45, 'phrases': phrases}
json.dump(spec, open(f'spec_{n}.json', 'w'), ensure_ascii=False)
print(n, len(phrases), 'phrases', dur)
