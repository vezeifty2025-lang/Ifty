# usage: python3 render.py spec.json out_video_noaudio.mp4
import json,sys,subprocess,asyncio
from playwright.async_api import async_playwright
spec=json.load(open(sys.argv[1]));out=sys.argv[2];fps=30;dur=spec['duration']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--disable-gpu','--force-color-profile=srgb'])
    pg=await b.new_page(viewport={'width':1920,'height':1080})
    await pg.goto('file:///home/claude/mg169/mg169.html');await pg.wait_for_function('window.ready')
    await pg.evaluate('s=>{build(s);setCaps(s.caps)}',spec)
    await pg.evaluate('document.fonts.ready')
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',out+'.tmp.mp4'],stdin=subprocess.PIPE)
    N=int(dur*fps)
    for i in range(N):
      await pg.evaluate(f'renderAt({i/fps})')
      ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
      if i%150==0:print(i,N,flush=True)
    ff.stdin.close();ff.wait();await b.close()
    import os;os.replace(out+'.tmp.mp4',out)
asyncio.run(main())
