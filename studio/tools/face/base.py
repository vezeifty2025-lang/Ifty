# Base layer for emotion-scale face edit: remove PiP (delogo), person mask (u2net_human_seg),
# orange sunset-lamp disc BEHIND the person, glow strength follows emotion level timeline.
import sys, json, subprocess, numpy as np, cv2, onnxruntime as ort
src, spec_p, out, model = sys.argv[1:5]
spec = json.load(open(spec_p))
pr = json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate','-of','json',src],capture_output=True,text=True).stdout)['streams'][0]
W,H = pr['width'],pr['height']; fps = eval(pr['r_frame_rate'])
OW,OH = 1080,1920
vf = f"scale={OW}:{OH}:force_original_aspect_ratio=increase,crop={OW}:{OH}"
if spec.get('delogo'):
    x,y,w,h = spec['delogo']  # fractions of source
    vf = f"delogo=x={int(x*W)}:y={int(y*H)}:w={int(w*W)}:h={int(h*H)}," + vf
dec = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',vf,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{OW}x{OH}','-r',str(fps),'-i','-','-i',src,'-map','0:v','-map','1:a?','-c:v','libx264','-preset','fast','-crf','14','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',out],stdin=subprocess.PIPE)
sess = ort.InferenceSession(model, providers=['CPUExecutionProvider'])
iname = sess.get_inputs()[0].name
gx,gy,gr = spec['glow']['x']*OW, spec['glow']['y']*OH, spec['glow']['r']
yy,xx = np.mgrid[0:OH,0:OW].astype(np.float32)
d = np.sqrt((xx-gx)**2+(yy-gy)**2)/gr
core = np.clip(1-d,0,1)
disc = np.clip((1.0-d)/0.12,0,1)  # soft-edged solid disc
alpha_base = np.clip(0.85*disc + 0.35*np.clip(1.4-d,0,1)**2,0,1)
col = np.zeros((OH,OW,3),np.float32)
c1 = np.array([255,138,31],np.float32); c2 = np.array([194,87,26],np.float32)
k = np.clip(d,0,1)[...,None]
col[:] = c1*(1-k)+c2*k
col = col + (core[...,None]**2)*np.array([0,40,30],np.float32)
bloom = cv2.GaussianBlur((alpha_base[...,None]*col).astype(np.float32),(0,0),60)*0.55
side = np.clip(1.6-d,0,1)[...,None]
LVG = {1:0.45,2:0.65,3:0.8,4:0.95,5:1.0,6:1.0}
def lvl_at(t):
    for p in spec['phrases']:
        if p['start']<=t<p['end']: return p['level']
    return spec['phrases'][-1]['level'] if t>=spec['phrases'][-1]['start'] else spec['phrases'][0]['level']
mask_prev=None; n=0; g_prev=None
mean=np.array([0.485,0.456,0.406],np.float32); std=np.array([0.229,0.224,0.225],np.float32)
while True:
    buf = dec.stdout.read(OW*OH*3)
    if len(buf)<OW*OH*3: break
    fr = np.frombuffer(buf,np.uint8).reshape(OH,OW,3).astype(np.float32)
    if n % spec.get('maskEvery',1) == 0 or mask_prev is None:
        sm = cv2.resize(fr,(320,320))/255.0
        sm = ((sm/ max(sm.max(),1e-6))-mean)/std
        inp = sm.transpose(2,0,1)[None].astype(np.float32)
        m = sess.run(None,{iname:inp})[0][0,0]
        m = (m-m.min())/(m.max()-m.min()+1e-6)
        m = cv2.resize(m,(OW,OH))
        m = cv2.GaussianBlur(np.clip((m-0.35)/0.3,0,1),(0,0),3)
        mask_prev = m if mask_prev is None else 0.6*m+0.4*mask_prev
    M = mask_prev[...,None]
    t = n/fps
    g = LVG[lvl_at(t)]; g_prev = g if g_prev is None else g_prev+(g-g_prev)*0.18
    a = (alpha_base*g_prev)[...,None]
    # moody room: darker + warmer background so the lamp disc pops (tasho look)
    dim = spec.get('roomDim',0.58)
    room = fr*dim*np.array([1.0,0.84,0.68],np.float32)
    bg = room*(1-a) + col*a
    # bloom of the disc light on the room
    bg = bg + bloom*g_prev
    # rim light: warm edge on the person, strongest on the side facing the disc
    er = cv2.erode(mask_prev,np.ones((15,15),np.uint8))
    rim = np.clip(mask_prev-er,0,1)
    rim = cv2.GaussianBlur(rim,(0,0),6)[...,None]*side*1.6*g_prev
    # person: gentle warm grade + lamp spill
    spill = (np.clip(1.3-d,0,1)**2)[...,None]*0.22*g_prev
    person = fr*np.array([1.03,1.0,0.95],np.float32)
    person = person*(1-spill) + np.minimum(255, fr*np.array([1.22,1.0,0.8]))*spill
    person = person + rim*np.array([255,150,60],np.float32)
    o = person*M + bg*(1-M)
    enc.stdin.write(np.clip(o,0,255).astype(np.uint8).tobytes()); n+=1
enc.stdin.close(); enc.wait(); print('frames',n)
