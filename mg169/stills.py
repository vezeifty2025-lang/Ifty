import json,sys,asyncio
from playwright.async_api import async_playwright
spec=json.load(open(sys.argv[1]));ts=[float(x) for x in sys.argv[3].split(',')];out=sys.argv[2]
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=await b.new_page(viewport={'width':1920,'height':1080})
    await pg.goto('file:///home/claude/mg169/mg169.html');await pg.wait_for_function('window.ready')
    await pg.evaluate('s=>{build(s);setCaps(s.caps)}',spec)
    for i,t in enumerate(ts):
      await pg.evaluate(f'renderAt({t})');await pg.screenshot(path=f'{out}_{i}.jpg',type='jpeg',quality=80)
    await b.close()
asyncio.run(m())
