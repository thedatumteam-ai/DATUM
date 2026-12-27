# DATUM vídeo 12 (dos voces): voz + efectos cortos puntuales (sin música ni fondo continuo)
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
add(0.0,bass_hit(0.55)); add(w(0,'toros')-0.25,whoosh(0.5,0.25)); add(w(0,'toros'),bass_hit(0.75)); add(w(1,'sí')-0.05,pop(0.22)); add(w(2,'no')-0.05,pop(0.22))
for key in ['enc','arg','pub','din','raza','col','cat','cong','pt','vote']: add(SC[key]['start']+0.05,whoosh(0.5,0.2))
for i,p,s in [(3,'78%',bass_hit(0.5)),(4,'prohibirlos',pop()),(4,'48%',bass_hit(0.5)),(5,'sufre',pop()),(5,'muere',bass_hit(0.5)),(6,'tradición',pop()),(6,'ley',pop()),(7,'8%',bass_hit(0.45)),(8,'21.000',whoosh(0.6,0.16)),(8,'3%',pop(0.22)),(9,'populares',pop()),(10,'vive',pop()),(10,'54.000',bass_hit(0.45)),(11,'público',pop()),(11,'7,5',coin()),(12,'desaparecer',bass_hit(0.6)),(13,'dehesas',pop(0.22)),(14,'2027',pop()),(14,'ni',bass_hit(0.6)),(15,'cataluña',pop()),(15,'2010',pop()),(15,'constitucional',pop()),(15,'anuló',bass_hit(0.7)),(17,'estado',bass_hit(0.45)),(17,'congreso',pop()),(18,'portugal',pop()),(18,'mata',bass_hit(0.5)),(20,'prohibirlos',pop(0.22)),(21,'dejarlos',pop(0.22)),(22,'o',pop(0.22))]: add(w(i,p)-0.08,s)
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
