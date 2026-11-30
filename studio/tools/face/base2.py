# Fast base layer v2: lamp disc behind the person only while a face is on screen.
# usage: base2.py src.mp4 out.mp4 u2net_human_seg.onnx [levels.json]
import sys, json, subprocess, numpy as np, cv2, onnxruntime as ort
src,out,model = sys.argv[1:4]
lv = json.load(open(sys.argv[4])) if len(sys.argv)>4 else []
pr = json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=r_frame_rate','-of','json',src],capture_output=True,text=True).stdout)['streams'][0]
fps_in = eval(pr['r_frame_rate']); fps = 30
OW,OH = 1080,1920; SW,SH = 540,960   # composite at full, masks at half
vf = f"fps={fps},scale={OW}:{OH}:force_original_aspect_ratio=increase,crop={OW}:{OH}"
dec = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',vf,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{OW}x{OH}','-r',str(fps),'-i','-','-i',src,'-map','0:v','-map','1:a?','-c:v','libx264','-preset','fast','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',out],stdin=subprocess.PIPE)
so = ort.SessionOptions(); so.intra_op_num_threads=2
sess = ort.InferenceSession(model, so, providers=['CPUExecutionProvider']); iname = sess.get_inputs()[0].name
casc = cv2.CascadeClassifier(__import__('os').path.join(__import__('os').path.dirname(__file__),'haar_face.xml'))
mean=np.array([0.406,0.456,0.485],np.float32); std=np.array([0.225,0.224,0.229],np.float32)  # bgr
def lvl_at(t):
    for p in lv:
        if p['start']<=t<p['end']: return p['level']
    return 3
LVG = {1:0.5,2:0.7,3:0.82,4:0.95,5:1.0,6:1.0}
yy,xx = np.mgrid[0:SH,0:SW].astype(np.float32)
mask=None; face=None; fpres=0.0; g=0.8; n=0; cx,cy,r = SW*0.62,SH*0.36,SW*0.34
disc_cache={}
def make_disc(cx,cy,r):
    d = np.sqrt((xx-cx)**2+(yy-cy)**2)/r
    a = np.clip((1-d)/0.10,0,1)*0.88 + 0.32*np.clip(1.45-d,0,1)**2
    k = np.clip(d,0,1)[...,None]
    col = np.array([31,138,255],np.float32)*(1-k) + np.array([26,87,194],np.float32)*k + (np.clip(1-d,0,1)**2)[...,None]*np.array([30,40,0],np.float32)
    bloom = cv2.GaussianBlur(np.clip(a,0,1)[...,None]*col,(0,0),30)*0.5
    return np.clip(a,0,1), col, bloom, np.clip(1.6-d,0,1)
while True:
    buf = dec.stdout.read(OW*OH*3)
    if len(buf)<OW*OH*3: break
    fr = np.frombuffer(buf,np.uint8).reshape(OH,OW,3)
    sm = cv2.resize(fr,(SW,SH),interpolation=cv2.INTER_AREA)
    if n%3==0:
        x = cv2.resize(sm,(320,320)).astype(np.float32)/255.0
        x = (x/max(x.max(),1e-6)-mean)/std
        m = sess.run(None,{iname:x.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]
        m = (m-m.min())/(m.max()-m.min()+1e-6)
        m = cv2.GaussianBlur(np.clip((cv2.resize(m,(SW,SH))-0.35)/0.3,0,1),(0,0),2)
        mask = m if mask is None else 0.6*m+0.4*mask
        mb = mask>0.5
        mb[:int(SH*0.30), int(SW*0.60):] = False   # ignore PiP corner
        rows = np.where(mb.sum(1) > SW*0.05)[0]
        if len(rows) and mb.mean()>0.06 and rows[0] < SH*0.62:
            top = rows[0]; band = mb[top:top+int(SH*0.12)]
            hx = np.where(band.any(0))[0].mean()
            tx,ty,tr_ = hx + SW*0.08, top + SH*0.15, SW*0.36
            if fpres<0.05: cx,cy,r = tx,ty,tr_
            cx,cy,r = cx+(tx-cx)*0.12, cy+(ty-cy)*0.12, r+(tr_-r)*0.12
            fpres = min(1.0,fpres+0.2)
        else:
            fpres = max(0.0,fpres-0.2)
    t=n/fps; g += (LVG[lvl_at(t)]-g)*0.15
    key=(int(cx/6),int(cy/6),int(r/6))
    if key not in disc_cache:
        if len(disc_cache)>40: disc_cache.clear()
        disc_cache[key]=make_disc(key[0]*6,key[1]*6,key[2]*6)
    a,col,bloom,side = disc_cache[key]
    s_ = fpres*g
    M = mask[...,None]
    smf = sm.astype(np.float32)
    dim = 1 - 0.40*fpres
    room = smf*dim*np.array([0.70,0.86,1.0],np.float32)   # bgr warm
    A = (a*s_)[...,None]
    bg = room*(1-A) + col*A + bloom*s_
    er = cv2.erode(mask,np.ones((7,7),np.uint8))
    rim = cv2.GaussianBlur(np.clip(mask-er,0,1),(0,0),3)[...,None]*side[...,None]*1.5*s_
    # compute delta at half res, apply to full res frame (keeps the face sharp)
    person_half = smf*np.array([0.96,1.0,1.03],np.float32) + rim*np.array([60,150,255],np.float32)
    comp_half = person_half*M + bg*(1-M)
    delta = cv2.resize(comp_half - smf,(OW,OH),interpolation=cv2.INTER_LINEAR)
    o = np.clip(fr.astype(np.float32)+delta,0,255).astype(np.uint8)
    enc.stdin.write(o.tobytes()); n+=1
enc.stdin.close(); enc.wait(); print('frames',n,flush=True)
