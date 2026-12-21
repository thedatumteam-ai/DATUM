import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
import sys
k = Kokoro("../models/kokoro-v1.0.onnx","../models/voices-v1.0.bin")
segs=json.load(open("segments.json"))
voice=sys.argv[1] if len(sys.argv)>1 else "em_alex"; speed=float(sys.argv[2]) if len(sys.argv)>2 else 1.12
SR=24000; out=[np.zeros(int(0.25*SR),dtype=np.float32)]; t=0.25
for s in segs:
    a,sr=k.create(s["s"],voice=voice,speed=speed,lang="es")
    a=np.asarray(a,dtype=np.float32)
    # trim silence
    idx=np.where(np.abs(a)>0.01)[0]
    a=a[max(0,idx[0]-240):idx[-1]+480]
    s["t0"]=round(t,3); s["t1"]=round(t+len(a)/SR,3)
    out.append(a); t+=len(a)/SR
    out.append(np.zeros(int(s["p"]*SR),dtype=np.float32)); t+=s["p"]
sf.write("voice.wav",np.concatenate(out),SR)
json.dump(segs,open("timeline.json","w"),ensure_ascii=False,indent=0)
print("total",round(t,2))
