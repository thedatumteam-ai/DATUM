# DATUM vídeo 03: voz + efectos cortos puntuales (sin música ni fondo continuo)
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000
sc=json.load(open('scenes.json')); SC=sc['SC']; END=sc['END']; LOGO=sc['LOGO']
tl=json.load(open('timeline.json'))
v,_=sf.read('voice48.wav')
N=int(END*SR)+SR//2
rs=np.random.default_rng(3); sfx=np.zeros(N)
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
nc=int(0.5*SR); xc=np.arange(nc)/SR; coin=(np.sin(2*np.pi*3100*xc)+0.6*np.sin(2*np.pi*4700*xc))*np.exp(-xc/0.12)*0.12
t0=lambda i: tl[i]['t0']
add(0.0,bass_hit(0.6))
add(t0(1),click(900,0.25))
for i in range(2,16):                       # cada país: clic + monedita cuando el contador llega
    far = i in (6,8,14)
    if far: add(t0(i)-0.1,whoosh(0.9,0.3))
    if i not in (5,7,13,15): add(t0(i),click(1800,0.2)); add(t0(i)+0.75,coin)
add(t0(16),bass_hit(0.8))                    # el giro
add(SC['bars']['start']+0.2,whoosh(0.6,0.25))
for i in (18,19,20): add(t0(i)+0.1,click(1200,0.3))
add(SC['end']['start'],whoosh(0.7,0.25)); add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
