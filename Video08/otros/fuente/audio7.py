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
def w(i,p): return next((o['t'] for o in WT[i] if o['w'].lstrip('¿¡').lower().startswith(p.lower())), WT[i][0]['t'])
add(0.0,bass_hit(0.5)); add(w(0,'acabara')-0.1,whoosh(0.4,0.18))
add(w(0,'petróleo'),whoosh(1.2,0.12))
add(w(1,'cincuenta')+0.35,click(900,0.3)); add(t0(2)-0.05,bass_hit(0.7))
for key in ['uso','trans','comida','oculto','pierde','aguanta','end']: add(SC[key]['start']+0.05,whoosh(0.5,0.2))
for key in ['trans','pierde']: add(SC[key]['start']+0.1,bass_hit(0.5))
for k in range(10): add(w(3,'104')+k*0.1,pop(0.12))
for k in range(8): add(w(4,'piscinas')+k*0.3,click(700,0.15))
add(t0(5)-0.05,bass_hit(0.5))
for p in ('coches','camiones','barcos','aviones'): add(w(7,p)-0.15,pop(0.22))
add(w(7,'derivados')-0.2,click(1800,0.25))
for p in ('gasolineras','aeropuertos','puertos'): add(w(8,p)+0.35,click(380,0.45))
add(t0(9)+0.6,click(400,0.4)); add(w(9,'vaciarse')-0.6,whoosh(0.8,0.15))
add(w(10,'tractores')+0.4,click(400,0.4)); add(w(10,'ciudades'),click(400,0.35)); add(w(10,'encarece')-0.2,whoosh(0.9,0.15))
add(w(11,'combustible')-0.25,bass_hit(0.45))
for p in ('plástico','ropa','asfalto','neumáticos','medicamentos','hospital'): add(w(12,p)-0.15,pop(0.2))
add(w(13,'hundirse')-0.3,bass_hit(0.55))
for p in ('arabia','rusia','venezuela'): add(w(14,p)-0.15,pop(0.22))
add(w(15,'compran')-0.2,whoosh(0.8,0.15)); add(w(16,'españa')-0.15,pop(0.25)); add(w(16,'no'),click(380,0.45))
add(w(17,'aguantaría')-0.2,whoosh(0.5,0.15))
for i in (19,20,21): add(t0(i)-0.15,pop(0.22))
add(w(21,'mitad')-0.2,click(1800,0.25))
add(w(22,'no')-0.2,pop(0.2)); add(w(23,'dependemos')-0.3,bass_hit(0.45))
add(w(24,'primero')-0.2,pop(0.22))
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
