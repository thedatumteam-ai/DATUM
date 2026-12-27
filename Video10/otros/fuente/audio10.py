# DATUM vídeo 10: voz + efectos cortos puntuales (sin música ni fondo continuo)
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
add(0.0,bass_hit(0.5))
add(w(0,'rey')+0.05,whoosh(0.8,0.2)); add(w(0,'rey')+0.95,bass_hit(0.35))
add(w(1,'partido')-0.1,bass_hit(0.6)); add(w(1,'monarquía')-0.85,pop(0.2)); add(w(1,'república')-0.85,pop(0.2)); add(w(1,'empate')-0.1,bass_hit(0.6))
for key in ['proc','camb','band','din','args','hist','vote']: add(SC[key]['start']+0.05,whoosh(0.5,0.2))
for k in range(12): add(w(3,'dos')+k*0.08,click(1500+k*50,0.1))
add(w(4,'disuelven')-0.05,whoosh(0.6,0.18)); add(w(4,'elecciones')-0.1,pop(0.2)); add(w(4,'otra')-0.1,pop(0.2)); add(w(5,'votarías')-0.1,bass_hit(0.45))
add(w(6,'presidente')-0.15,pop(0.2)); add(w(7,'leonor')-0.15,pop(0.2)); add(w(7,'reina')-0.15,click(380,0.4)); add(w(8,'reino')+0.35,click(380,0.4))
add(w(9,'corona')-0.3,whoosh(0.7,0.18))
add(w(11,'8,4')-0.1,coin()); add(w(12,'francesa')-0.1,coin()); add(w(12,'italiana')-0.1,coin()); add(w(13,'ojo')-0.1,bass_hit(0.5)); add(w(13,'seguridad')-0.1,pop()); add(w(13,'viajes')-0.1,pop())
for p in ('suecia','dinamarca','noruega'): add(w(14,p)-0.1,pop())
add(t0(15)-0.1,whoosh(0.5,0.18)); add(w(15,'21')-0.1,bass_hit(0.4))
add(w(16,'88%')-0.05,whoosh(0.8,0.14)); add(w(17,'66')-0.1,bass_hit(0.6)); add(w(17,'votar')-0.4,click(380,0.35))
add(w(18,'mon')-0.1,pop(0.22)); add(w(18,'república')-0.1,pop(0.22))
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
