# DATUM vídeo 09: voz + efectos cortos puntuales (sin música ni fondo continuo)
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
def w(i,p): return next((o['t'] for o in WT[i] if o['w'].lstrip('¿¡').lower().startswith(p.lower())), WT[i][0]['t'])
add(0.0,bass_hit(0.55))
for k in range(11): add(0.05+k*0.09,click(1500+k*60,0.12))
add(T1:=tl[0]['t1']-0.1,bass_hit(0.5))
add(w(1,'españa')-0.15,pop(0.2)); add(w(1,'piso')-0.2,pop(0.18)); add(w(1,'ni')-0.1,bass_hit(0.5))
add(w(2,'alemania')-0.2,whoosh(0.5,0.18)); add(w(2,'caros,')-0.3,pop(0.2)); add(w(2,'menos.')-0.2,pop(0.22))
for key in ['cuenta','ale','mapa','porque','cierre']: add(SC[key]['start']+0.05,whoosh(0.5,0.2))
add(w(4,'70')-0.2,pop(0.2)); add(w(4,'285.000')-0.25,coin(0.12))
add(w(5,'27.000')-0.2,coin(0.1))
for k in range(11): add(t0(6)+k*0.17,click(900,0.12))
for p in ('comer,','luz,','nada.'): add(w(7,p)-0.05,click(380,0.4))
add(w(8,'alemania')-0.15,pop(0.22)); add(w(8,'364.000')-0.25,coin(0.12)); add(w(9,'80.000')-0.2,bass_hit(0.45))
add(w(10,'36.500')-0.25,coin(0.1)); add(w(11,'diez')-0.3,pop(0.22)); add(w(11,'menos')-0.2,bass_hit(0.45))
for i,p in ((12,'países'),(12,'austria,'),(13,'italia,'),(14,'portugal?')): add(w(i,p)-0.15,pop(0.2))
add(w(15,'caros')-0.3,click(1800,0.2)); add(w(16,'peor')-0.15,bass_hit(0.5)); add(w(16,'chequia.')-0.15,pop(0.22))
add(t0(18)-0.05,bass_hit(0.45)); add(w(19,'9%.')-0.6,whoosh(0.9,0.15)); add(w(20,'2,6%.')-0.6,whoosh(0.9,0.1))
add(t0(21),whoosh(1.0,0.12)); add(w(21,'dos')-0.2,pop(0.22)); add(t0(22)-0.1,bass_hit(0.45))
add(w(24,'madrid')-0.15,pop(0.22)); add(w(25,'barcelona,')-0.15,pop(0.22)); add(w(25,'veintiuno.')-0.1,bass_hit(0.4))
add(t0(26)-0.1,whoosh(0.5,0.15))
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
