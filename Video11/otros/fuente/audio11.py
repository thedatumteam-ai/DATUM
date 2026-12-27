# DATUM vídeo 11: voz + efectos cortos puntuales (sin música ni fondo continuo)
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
add(0.0,bass_hit(0.5)); add(w(0,'mili')-0.25,whoosh(0.5,0.25)); add(w(0,'mili')+0.2,bass_hit(0.7))
add(w(1,'franceses'),pop(0.2)); add(w(1,'alemanes'),pop(0.2)); add(w(1,'españa')-0.1,whoosh(0.5,0.2)); add(w(1,'42%')-0.05,bass_hit(0.45)); add(w(1,'53%')-0.05,bass_hit(0.55))
for key in ['susp','quien','ley','eu','din','args','gob','vol','vote']: add(SC[key]['start']+0.05,whoosh(0.5,0.2))
add(w(2,'eliminada')+0.15,click(380,0.4)); add(w(2,'suspendida')-0.1,bass_hit(0.65)); add(w(2,'25')-0.2,whoosh(0.7,0.15))
add(w(3,'hombres')-0.1,pop()); add(w(3,'hombres')+0.2,click(380,0.35)); add(w(3,'nueve')-0.1,bass_hit(0.4)); add(w(4,'mujeres')-0.1,pop(0.22)); add(w(4,'dinamarca')-0.1,pop()); add(w(4,'sorteo')-0.1,click(1800,0.2))
add(w(6,'gobierno')-0.1,pop()); add(w(6,'congreso')-0.1,pop())
for k in range(7): add(w(6,'reservistas')-0.1+k*0.09,click(900,0.16))
add(w(6,'19')-0.1,bass_hit(0.5)); add(w(6,'25')-0.1,bass_hit(0.5)); add(w(7,'objetor')-0.1,pop(0.22))
for k in range(10): add(w(8,'10')-0.1+k*0.08,click(1500+k*60,0.12))
add(w(9,'croacia')-0.3,whoosh(1.0,0.2)); add(w(9,'dos')-0.1,pop()); add(w(9,'1.100')-0.1,coin())
add(w(10,'alemania')-0.1,pop()); add(w(10,'todos'),click(1600,0.12)); add(w(10,'70.000')-0.1,bass_hit(0.65)); add(w(10,'70.000')+0.3,coin())
for p in ('disciplina','igualdad','preparados'): add(w(11,p)-0.1,pop())
add(t0(12)-0.1,whoosh(0.5,0.18))
for p in ('estudios','sueldo','profesionales'): add(w(12,p)-0.1,pop())
add(w(13,'rotundamente')-0.1,pop(0.2)); add(w(13,'no')-0.1,bass_hit(0.75))
add(w(14,'57%')-0.05,whoosh(0.7,0.16)); add(w(14,'64%')-0.1,bass_hit(0.45))
for p in ('obligatoria','voluntaria','ninguna'): add(w(15,p)-0.1,pop(0.22))
add(LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
mix=vv+sfx*0.7; mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
