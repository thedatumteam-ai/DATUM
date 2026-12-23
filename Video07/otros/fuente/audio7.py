# DATUM vídeo 07: voz + efectos cortos puntuales (sin música ni fondo continuo)
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000
sc=json.load(open('scenes.json')); SC=sc['SC']; END=sc['END']; LOGO=sc['LOGO']
tl=json.load(open('timeline.json')); WT=json.load(open('wt.json'))
v,_=sf.read('voice48.wav')
N=int(END*SR)+SR//2
rs=np.random.default_rng(5); sfx=np.zeros(N)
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
def coin(amp=0.12):
    n=int(0.5*SR); x=np.arange(n)/SR; return (np.sin(2*np.pi*3100*x)+0.6*np.sin(2*np.pi*4700*x))*np.exp(-x/0.12)*amp
def pop(amp=0.18):
    n=int(0.08*SR); x=np.arange(n)/SR; f=600+900*np.exp(-x/0.02); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.03)*amp
t0=lambda i: tl[i]['t0']
def w(i,p): return next((o['t'] for o in WT[i] if o['w'].startswith(p)), WT[i][0]['t'])
add(0.0,bass_hit(0.7)); add(w(0,'un')-0.25,whoosh(0.6,0.3)); add(w(0,'un')+0.35,bass_hit(0.95))
for k in range(6): add(w(1,'61')-0.2+k*0.09,click(2200,0.1))
add(w(1,'Italia.'),pop(0.22))
add(SC['gdp']['start'],whoosh(0.5,0.18))
for k in range(12): add(SC['gdp']['start']+0.1+k*0.11,coin(0.05))
add(SC['mep']['start'],whoosh(0.6,0.2))
for k in range(8): add(w(3,'82')-0.3+k*0.09,click(2000,0.09))
add(w(3,'uno'),pop(0.2)); add(w(3,'Francia.'),click(900,0.3))
add(SC['prob']['start']+0.05,bass_hit(0.8)); add(w(4,'rey;'),pop(0.22)); add(w(4,'república.'),pop(0.22))
add(SC['wage']['start'],whoosh(0.5,0.18)); add(w(5,'301'),click(500,0.4)); add(w(5,'301')+0.06,click(350,0.4))
add(SC['hist']['start'],whoosh(0.7,0.25)); add(w(6,'ya')-0.05,bass_hit(1.0))
for k in range(10): add(w(7,'rey')+k*0.09,click(1500,0.07))
add(w(7,'60'),pop(0.22)); add(w(7,'guerra.')-0.1,bass_hit(1.1)); add(w(7,'guerra.')-0.1,whoosh(0.5,0.35))
add(SC['poll']['start'],whoosh(0.5,0.18))
for k in range(9): add(w(8,'68%')+k*0.09,click(2200,0.09))
add(w(9,'sí'),pop(0.25)); add(w(9,'no?'),pop(0.25)); add(w(9,'capital:')-0.35,whoosh(0.4,0.2))
add(w(9,'Madrid')+0.1,click(700,0.35)); add(w(9,'Lisboa?')+0.1,click(700,0.35)); add(LOGO,bass_hit(0.5))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
