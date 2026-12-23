# DATUM vídeo 06: voz + efectos cortos puntuales (sin música ni fondo continuo)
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
for i,p in ((0,'capitalismo'),(1,'socialismo'),(1,'comunismo')): add(w(i,p)-0.1,bass_hit(0.45)); add(w(i,p)-0.15,whoosh(0.35,0.18))
add(w(2,'panadería')-0.3,whoosh(0.6,0.22)); add(w(2,'panadería'),pop(0.25))
add(w(4,'quién'),click(1500,0.3)); add(w(5,'decide'),click(1500,0.3))
for k in range(3): add(t0(6)+0.4+k*0.3,pop(0.15))
for key in ['cap','com','soc','sdem','mix','end']: add(SC[key]['start']+0.05,whoosh(0.5,0.2))
for key in ['cap','com','soc','sdem']: add(SC[key]['start']+0.1,bass_hit(0.5))
add(w(7,'tuya'),pop(0.22)); add(w(8,'precio'),click(1800,0.3))
for k in range(6): add(w(8,'ganas')+k*0.12,coin(0.07))
add(t0(9)+0.2,pop(0.2)); add(w(9,'no,'),whoosh(0.7,0.15)); add(w(9,'enfrente')-0.3,click(1200,0.3))
add(w(10,'mercado'),pop(0.2)); add(w(10,'deciden')-0.2,click(2400,0.25))
add(t0(11),pop(0.2)); add(t0(12),click(500,0.35))
for k in range(8): add(w(12,'acumular')+k*0.17,coin(0.05))
add(w(13,'estados'),pop(0.2))
add(t0(14),bass_hit(0.6))
for k in range(3): add(w(16,'estado')-0.5+k*0.25,click(380,0.45))
add(w(16,'gobierno')-0.1,whoosh(0.4,0.15))
for i,p in ((17,'unión'),(17,'cuba'),(17,'corea')): add(w(i,p),pop(0.2))
add(w(19,'escasez'),whoosh(0.5,0.15)); add(w(19,'libertades')-0.2,bass_hit(0.6))
add(w(20,'entre'),whoosh(0.6,0.15))
for p in ('fábricas','bancos','energía'): add(w(21,p)-0.1,pop(0.2))
add(w(21,'todos'),whoosh(0.5,0.18)); add(w(22,'pequeños')-0.1,pop(0.2))
for k in range(5): add(w(22,'repartir')+k*0.15+0.6,coin(0.07))
add(w(23,'otra'),click(900,0.3)); add(w(24,'impuestos')-0.2,pop(0.22))
for p in ('sanidad','educación','pensiones'): add(w(25,p)-0.1,pop(0.2))
for p in ('suecia','dinamarca'): add(w(26,p),pop(0.2))
add(w(27,'puro')-0.2,bass_hit(0.5))
for p,n in (('45',45),('57',57)):
    i=28 if p=='45' else 29
    for k in range(12): add(w(i,p)-0.1+k*0.09,coin(0.04))
add(w(30,'china')-0.1,pop(0.22)); add(w(30,'comunista')-0.2,click(700,0.3)); add(w(30,'privadas')-0.5,click(1800,0.3))
add(w(32,'línea')-0.2,pop(0.22))
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
