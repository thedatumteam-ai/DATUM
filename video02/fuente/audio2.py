import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000
sc=json.load(open('scenes.json')); SC=sc['SC']; END=sc['END']; LOGO=sc['LOGO']
tl=json.load(open('timeline.json'))
v,_=sf.read('voice48.wav')
N=int(END*SR)+SR//2; t=np.arange(N)/SR
rs=np.random.default_rng(2)
mus=np.zeros(N); sfx=np.zeros(N)
def add(buf,at,sig):
    i=int(at*SR); j=min(N,i+len(sig))
    if 0<=i<N: buf[i:j]+=sig[:j-i]
def rel(scene,n): return [s for s in tl if s['scene']==scene][n]['t0']
def bass_hit(amp=0.9):
    n=int(1.2*SR); x=np.arange(n)/SR; f=40+80*np.exp(-x/0.08)
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.35)+rs.standard_normal(n)*np.exp(-x/0.01)*0.3
    return s*amp
def whoosh(dur=0.5,amp=0.3):
    n=int(dur*SR); x=np.arange(n)/SR
    return sosfilt(butter(2,[1200,5000],btype='band',fs=SR,output='sos'),rs.standard_normal(n))*np.sin(np.pi*x/dur)**2*amp
def click(f=2400,amp=0.2):
    n=int(0.04*SR); x=np.arange(n)/SR
    return (np.sin(2*np.pi*f*x)*0.6+rs.standard_normal(n)*0.4)*np.exp(-x/0.006)*amp
# elegant minimal electronic bed: drone + pulse (~96 bpm) entering strong at s04
drone=(np.sin(2*np.pi*55*t)*0.45+np.sin(2*np.pi*82.4*t)*0.25+np.sin(2*np.pi*110*t)*0.12)*(0.8+0.2*np.sin(2*np.pi*0.1*t))
pad=sum(np.sin(2*np.pi*f*t+ph)*0.05 for f,ph in [(220,0),(277.2,1),(329.6,2),(415.3,3)])*(0.6+0.4*np.sin(2*np.pi*0.05*t))
pad=sosfilt(butter(2,1200,fs=SR,output='sos'),pad)
beat=60/96; pulse=np.zeros(N); n=int(0.35*SR); x=np.arange(n)/SR
kick=np.sin(2*np.pi*np.cumsum(50+60*np.exp(-x/0.03))/SR)*np.exp(-x/0.12)
hat=sosfilt(butter(2,7000,btype='high',fs=SR,output='sos'),rs.standard_normal(int(0.05*SR)))*np.exp(-np.arange(int(0.05*SR))/SR/0.01)*0.25
b=SC['s04']['start']
while b<LOGO:
    add(pulse,b,kick*0.6); add(pulse,b+beat/2,hat); b+=beat
lvl_p=np.interp(t,[0,SC['s04']['start']-0.01,SC['s04']['start'],SC['n1']['start'],SC['s11']['end'],SC['s12']['start'],SC['s15']['start'],LOGO,END],[0,0,0.8,1.0,1.1,0.4,0.4,0.0,0.0])
lvl_d=np.interp(t,[0,0.6,SC['s04']['start'],SC['s12']['start'],LOGO,END],[0,0.7,1.0,0.7,0.6,0.0])
mus=drone*0.2*lvl_d+pad*lvl_d+pulse*lvl_p*0.5
# music cut 0.5 s before the twist ("Pero hay truco")
q=SC['s12']['start']; g=np.ones(N); g[(t>q-0.5)&(t<q+0.05)]=0; g=np.convolve(g,np.ones(480)/480,'same'); mus*=g
# sfx
add(sfx,0.0,bass_hit(0.8))
k=0.0
while k<2.2: add(sfx,k,click(2600,0.12)); k+=0.09
for i in range(3): add(sfx,[SC['s02']['start'],rel('s02',1)-0.05,rel('s02',2)-0.05][i],whoosh(0.45,0.35))
for i in range(3): add(sfx,[SC['s02']['start'],rel('s02',1),rel('s02',2)][i]+0.6,click(900,0.3))
add(sfx,SC['s03']['start'],sosfilt(butter(2,[200,900],btype='band',fs=SR,output='sos'),rs.standard_normal(int(6*SR)))*np.sin(np.pi*np.arange(int(6*SR))/(6*SR))*0.15)
for kk in ['n1','n2','n3','n4']: add(sfx,SC[kk]['start'],bass_hit(0.8))
add(sfx,SC['s06']['start']+0.4,bass_hit(0.35))
# lock click + coin
add(sfx,rel('s07',1)+0.3,click(1200,0.4)); add(sfx,rel('s07',1)+0.36,click(800,0.4))
nc=int(0.6*SR); xc=np.arange(nc)/SR; coin=(np.sin(2*np.pi*3100*xc)+0.6*np.sin(2*np.pi*4700*xc))*np.exp(-xc/0.15)*0.15
add(sfx,rel('s07',1)+2.6+1.1,coin)
# stamp on paper
add(sfx,rel('s08',1)+1.2,bass_hit(0.5)[:int(0.5*SR)]+np.pad(click(300,0.6),(0,int(0.5*SR)-int(0.04*SR))))
# vault lock
for i in range(3): add(sfx,SC['s09']['start']+0.3+i*0.15,click(500,0.35))
# machinery rhythm in s10
b=SC['s10']['start']
while b<SC['s10']['end']: add(sfx,b,click(300,0.25)); add(sfx,b+beat/2,click(1800,0.08)); b+=beat
# drill
a=SC['s11']['start']; n2=int((SC['s11']['end']-a)*SR); x2=np.arange(n2)/SR
drill=(np.sign(np.sin(2*np.pi*140*x2))*0.5+sosfilt(butter(2,[800,3000],btype='band',fs=SR,output='sos'),rs.standard_normal(n2)))*0.035*np.clip(x2/0.2,0,1)*np.clip((x2[-1]-x2)/0.2,0,1)
add(sfx,a,drill); add(sfx,a+0.1,bass_hit(0.4))
# twist hit
add(sfx,q+0.05,bass_hit(0.9))
# coins falling in s14
cs=SC['s14']['start']+0.5
for i in range(20): add(sfx,cs+i*0.3+rs.random()*0.1,coin*0.5)
add(sfx,SC['s15']['start'],bass_hit(0.5)); add(sfx,LOGO,bass_hit(0.45))
vv=np.zeros(N); vv[:min(N,len(v))]=v[:N]
env=np.convolve(np.abs(vv),np.ones(4800)/4800,'same'); duck=1-0.35*np.clip(env/0.05,0,1)
mix=vv+mus*duck*0.55+sfx*0.7
mix/=np.max(np.abs(mix))/0.95
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',N/SR)
