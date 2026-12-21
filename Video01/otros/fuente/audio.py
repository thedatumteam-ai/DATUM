import json, numpy as np, soundfile as sf
SR=48000
sc=json.load(open('scenes.json')); SC=sc['SC']; END=sc['END']; LOGO=sc['LOGO']
tl=json.load(open('timeline.json'))
v,_=sf.read('voice48.wav'); v=v.astype(np.float64)
N=int(END*SR)+SR//2
mus=np.zeros(N); sfx=np.zeros(N)
t=np.arange(N)/SR
rs=np.random.default_rng(1)
def add(buf,at,sig):
    i=int(at*SR); j=min(N,i+len(sig)); 
    if i<N: buf[i:j]+=sig[:j-i]
def env(n,a,d): x=np.arange(n)/SR; return np.minimum(1,x/max(a,1e-4))*np.exp(-x/d)
def lp(x,a): # one-pole lowpass
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=a*(x[i]-acc); y[i]=acc
    return y
# drone
lfo=0.75+0.25*np.sin(2*np.pi*0.11*t)
drone=(np.sin(2*np.pi*41.2*t)*0.5+np.sin(2*np.pi*55*t+0.3)*0.35+np.sin(2*np.pi*82.4*t)*0.15*(0.5+0.5*np.sin(2*np.pi*0.07*t)))*lfo
noise=rs.standard_normal(N)
from scipy.signal import butter, sosfilt
sos=butter(2,[180,600],btype='band',fs=SR,output='sos'); air=sosfilt(sos,noise)*0.08*(0.6+0.4*np.sin(2*np.pi*0.05*t))
mus+= (drone*0.22+air)
# intensity ramp towards nº1
ramp=np.interp(t,[0,SC['n1']['start'],SC['s8']['start'],LOGO,END],[0.8,1.0,1.25,0.6,0.0])
mus*=ramp
mus*=np.clip(t/0.8,0,1)
# silence before question
q=SC['s8q']['start']
g=np.ones(N); m=(t>q-0.75)&(t<q+0.15); g[m]=0
g=np.convolve(g,np.ones(480)/480,'same'); mus*=g
# ticks
tick_len=int(0.04*SR); tt=np.arange(tick_len)/SR
tick=(np.sin(2*np.pi*2400*tt)*0.6+rs.standard_normal(tick_len)*0.4)*np.exp(-tt/0.006)
tock=(np.sin(2*np.pi*1700*tt)*0.6+rs.standard_normal(tick_len)*0.4)*np.exp(-tt/0.006)
x=SC['s3']['start']; i=0
while x<SC['s8']['start']+0.3:
    add(sfx,x,(tick if i%2==0 else tock)*0.22); i+=1
    x+= 1.0 if x<SC['n1']['start'] else (0.5 if x<SC['s7c']['start'] else 0.33)
# bass hit for numbers
def bass_hit(amp=0.9):
    n=int(1.2*SR); x=np.arange(n)/SR; f=40+80*np.exp(-x/0.08)
    ph=2*np.pi*np.cumsum(f)/SR; s=np.sin(ph)*np.exp(-x/0.35)
    s+=rs.standard_normal(n)*np.exp(-x/0.01)*0.3
    return s*amp
for k in ['n4','n3','n2','n1']: add(sfx,SC[k]['start'],bass_hit(0.85))
# risk stamp: same sound each time
def stamp():
    n=int(0.9*SR); x=np.arange(n)/SR
    s=(np.sin(2*np.pi*180*x)+0.6*np.sin(2*np.pi*362*x)+0.3*np.sin(2*np.pi*731*x))*np.exp(-x/0.12)*0.35
    s+=sosfilt(butter(2,[800,4000],btype='band',fs=SR,output='sos'),rs.standard_normal(n))*np.exp(-x/0.02)*0.6
    s+=bass_hit(0.5)[:n]
    return s
for s in tl:
    if s.get('risk'): add(sfx,s['t0']-0.06,stamp())
# whoosh at start
n=int(0.7*SR); x=np.arange(n)/SR; w=rs.standard_normal(n)
fc=np.linspace(600,4000,n); out=np.zeros(n); 
for a,b in [(0,n)]:
    sos=butter(2,[1200,5000],btype='band',fs=SR,output='sos'); out=sosfilt(sos,w)
out*=np.sin(np.pi*x/0.7)**2*0.35; add(sfx,0.0,out)
# impact pulses in hook
for k in [1.5,1.85,2.2]: add(sfx,k,bass_hit(0.35))
# alert tone at s5b
for i in range(2):
    n=int(0.18*SR); x=np.arange(n)/SR; add(sfx,SC['s5b']['start']+0.15+i*0.25,np.sin(2*np.pi*880*x)*np.sin(np.pi*x/0.18)*0.12)
# chip electric buzz + dry cut
a=SC['s6b']['start']; bdur=tl[[i for i,s in enumerate(tl) if s['scene']=='s6b'][2]]['t0']-a
n=int(bdur*SR); x=np.arange(n)/SR; add(sfx,a,(np.sign(np.sin(2*np.pi*100*x))*0.03+np.sin(2*np.pi*200*x)*0.03)*np.clip(x/0.5,0,1)*np.clip((bdur-x)/0.02,0,1))
# distant explosions in Hormuz
for k in [2.2,2.7,3.2]: add(sfx,SC['s7b']['start']+k,lp(rs.standard_normal(int(1.5*SR))*np.exp(-np.arange(int(1.5*SR))/SR/0.4),0.02)*1.2)
# ship horn
n=int(1.4*SR); x=np.arange(n)/SR; add(sfx,SC['s7b']['start']+0.4,(np.sin(2*np.pi*110*x)+0.5*np.sin(2*np.pi*220*x))*np.clip(x/0.15,0,1)*np.clip((1.4-x)/0.3,0,1)*0.06)
# final hit on question and logo
add(sfx,q,bass_hit(0.5)); add(sfx,LOGO,bass_hit(0.4))
# duck music under voice
vv=np.zeros(N); vv[:len(v)]=v[:N]
envv=np.convolve(np.abs(vv),np.ones(4800)/4800,'same'); duck=1-0.35*np.clip(envv/0.05,0,1)
mix=vv*1.0+mus*duck*0.55+sfx*0.7
mix/=max(1e-9,np.max(np.abs(mix)))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR)
print('ok',len(mix)/SR)
