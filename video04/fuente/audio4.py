# DATUM vídeo 04: voz + efectos cortos puntuales (sin música ni fondo continuo)
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000
sc=json.load(open('scenes.json')); SC=sc['SC']; END=sc['END']; LOGO=sc['LOGO']
tl=json.load(open('timeline.json'))
v,_=sf.read('voice48.wav')
N=int(END*SR)+SR//2
rs=np.random.default_rng(4); sfx=np.zeros(N)
def add(at,sig):
    i=int(at*SR); j=min(N,i+len(sig))
    if 0<=i<N: sfx[i:j]+=sig[:j-i]
def bass_hit(amp=0.9):
    n=int(1.0*SR); x=np.arange(n)/SR; f=40+80*np.exp(-x/0.08)
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.12)+rs.standard_normal(n)*np.exp(-x/0.008)*0.2)*amp*0.6
def whoosh(dur=0.6,amp=0.3):
    n=int(dur*SR); x=np.arange(n)/SR
    return sosfilt(butter(2,[1200,5000],btype='band',fs=SR,output='sos'),rs.standard_normal(n))*np.sin(np.pi*x/dur)**2*amp
def click(f=2400,amp=0.2):
    n=int(0.04*SR); x=np.arange(n)/SR
    return (np.sin(2*np.pi*f*x)*0.6+rs.standard_normal(n)*0.4)*np.exp(-x/0.006)*amp
def beep(f=1760,d=0.09,amp=0.12):
    n=int(d*SR); x=np.arange(n)/SR; return np.sin(2*np.pi*f*x)*np.minimum(1,np.minimum(x,d-x)/0.005)*amp
def pop(amp=0.18):
    n=int(0.08*SR); x=np.arange(n)/SR; f=600+900*np.exp(-x/0.02); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.03)*amp
t0=lambda i: tl[i]['t0']
WT=json.load(open('wt.json'))
def w(i,p): return next((o['t'] for o in WT[i] if o['w'].startswith(p)), WT[i][0]['t'])
add(0.0,bass_hit(0.6))
for k in range(14): add(0.25+k*0.19+rs.random()*0.05, click(3000,0.05))   # tecleo breve solo en el gancho
a=SC['alarm']['start']; off=t0(2)+0.2; k=a+0.1
while k<off-0.1: add(k,beep()); add(k+0.13,beep()); k+=0.45
add(off,click(900,0.3))
add(SC['office']['start'],whoosh(0.6,0.25))
add(w(4,'descansos'),bass_hit(0.35)); add(w(4,'nómina'),bass_hit(0.35))
add(SC['globe']['start'],whoosh(0.7,0.25))
for k in range(10): add(w(6,'40%')+k*0.1,click(2200,0.1))
add(t0(7),whoosh(1.0,0.25))
for k in range(8): add(w(7,'60%.')+k*0.1,click(2200,0.1))
for p in ('Administrativos','Cajeros','Secretarios'): add(w(9,p),click(1200,0.35))
add(w(11,'11%')-1.2,whoosh(1.2,0.15))
add(t0(13)-0.05,bass_hit(0.85))
add(t0(15),whoosh(1.2,0.25))
add(w(17,'92'),bass_hit(0.4)); add(w(18,'170'),bass_hit(0.7))
add(SC['desk']['start'],whoosh(0.7,0.2))
st=SC['comments']['start']
for i in range(10): add(st+0.3+i*0.42,pop())
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
