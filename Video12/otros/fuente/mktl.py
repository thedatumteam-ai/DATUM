# Une las dos voces: words_E.json / words_A.json (tiempos por palabra) -> voice48.wav + timeline
# «palabra~N» = lo que se ve en pantalla equivale a N palabras habladas. E = Danny (chico), A = Nerea (chica)
import json,re,sys,numpy as np,soundfile as sf
SR=48000; SP=1.1
D=[("hook","E","¿Qué pasaría si España *prohibiera los *toros?",.10),
("hook","E","Hoy yo defiendo el *sí.",.12),
("hook","A","Uf. Aquí se lía. Pues yo defiendo el *no.",.28),
("enc","E","Empiezo fuerte: el *78%~5 de los españoles no se considera *taurino.",.16),
("enc","A","Vale, pero que no te gusten no es querer *prohibirlos. Quitarles la *protección cultural solo lo apoya el *48%~3.",.28),
("arg","E","Hablamos de un animal que *sufre y *muere por un espectáculo.",.16),
("arg","A","Y de una *tradición de siglos, que la *ley protege como patrimonio *cultural.",.28),
("pub","E","Pero si en un año solo va un *8%~3 de la gente.",.14),
("pub","A","¿Y sabes cuántos festejos hubo en 2025~3? Más de *21.000~2. ¡Un *3%~3 más!",.12),
("pub","E","Ya, pero casi todos son festejos *populares, no corridas.",.28),
("din","A","¿Y la gente que *vive de esto? El sector habla de *54.000~4 *empleos.",.16),
("din","E","Y también reciben dinero *público: solo la Comunidad de Madrid prevé más de *7,5M€~4 para *2027~3.",.28),
("raza","A","¿Y el toro *bravo? Hay expertos que creen que, sin corridas, la raza podría *desaparecer.",.16),
("raza","E","Otros dicen que se podría conservar en las *dehesas.",.28),
("col","E","Y mira *Colombia: desde julio de *2027~3, *ni *una corrida.",.22),
("cat","A","Pues aquí no es tan fácil. *Cataluña los prohibió en 2010~3, y el *Constitucional lo *anuló.",.2),
("cong","E","Entonces, *¿quién podría prohibirlos?",.12),
("cong","A","El *Estado. Pero el Congreso no quiso *ni *debatir quitarles la protección.",.3),
("pt","E","¿Y un punto *medio? En *Portugal hay toros, pero casi *nunca se los *mata en la plaza.",.2),
("vote","A","Pues que decida la *gente.",.12),
("vote","E","Vota: *¿prohibirlos?",.12),
("vote","A","¿Dejarlos como *están?",.12),
("vote","E","¿O toros sin *muerte?",.18),
("vote","A","Te leemos en *comentarios.",0)]
if len(sys.argv)>1 and sys.argv[1]=='fake':
    # tiempos provisionales para maquetar sin la voz definitiva
    t=.05; tl=[]
    for sc,sp,d,gap in D:
        ws=[]; toks=[]; t0=t
        for tok in d.split():
            m=re.match(r'(.*?)~(\d)(.*)$',tok); n=1
            if m: tok=m[1]+m[3]; n=int(m[2])
            ws.append(round(t,3)); t+=.27*n+.012*len(tok); toks.append(tok)
        s=' '.join(toks); tl.append(dict(scene=sc,sp=sp,d=s,s=s.replace('*',''),p=.2,t0=ws[0],t1=round(t,3),w=ws)); t+=gap
else:
    W={}; A={}
    for k in 'EA':
        W[k]=[w for w in json.load(open(f'words_{k}.json')) if re.search(r'\w',w['text'])]
        A[k],sr=sf.read(f'voz_{k}48.wav'); assert sr==SR
    idx=dict(E=0,A=0); out=[]; t=.05; tl=[]
    for sc,sp,d,gap in D:
        i=idx[sp]; ws=[]; toks=[]; w0=W[sp][i]['start']
        for tok in d.split():
            m=re.match(r'(.*?)~(\d)(.*)$',tok); n=1
            if m: tok=m[1]+m[3]; n=int(m[2])
            print(tok,'<-',' '.join(x['text'] for x in W[sp][i:i+n]),end=' | '); ws.append(W[sp][i]['start']); i+=n; toks.append(tok)
        w1=W[sp][i-1]['end']; print()
        nxt=W[sp][i]['start'] if i<len(W[sp]) else len(A[sp])/SR*SP
        prv=W[sp][idx[sp]-1]['end'] if idx[sp] else 0
        # corta en el silencio real, no en el final de palabra estimado
        lo=(w0+prv)/2/SP if prv else 0; hi=(w1+nxt)/2/SP
        lo=max(lo,w0/SP-.35); seg=A[sp][int(lo*SR):int(hi*SR)]; n=int(.01*SR)
        env=np.sqrt(np.array([np.mean(seg[j:j+n]**2) for j in range(0,len(seg)-n,n)])); on=np.where(env>.012)[0]
        a=max(lo,lo+on[0]*.01-.05); b=min(hi,lo+on[-1]*.01+.10)
        clip=A[sp][int(a*SR):int(b*SR)].copy(); f=int(.012*SR); clip[:f]*=np.linspace(0,1,f); clip[-f:]*=np.linspace(1,0,f)
        at=max(0,t-.05); wend=b-.10
        ws=[round(at+x/SP-a,3) for x in ws]; t1=round(at+wend-a,3); ws=[max(x,round(at+.03,3)) for x in ws]
        out.append((at,clip)); idx[sp]=i; t=t1+gap
        s=' '.join(toks); tl.append(dict(scene=sc,sp=sp,d=s,s=s.replace('*',''),p=.2,t0=ws[0],t1=t1,w=ws))
    assert all(idx[k]==len(W[k]) for k in 'EA'),(idx,{k:len(W[k]) for k in W})
    v=np.zeros(int((t+3)*SR))
    for at,c in out: j=int(at*SR); v[j:j+len(c)]+=c
    sf.write('voice48.wav',v.astype(np.float32),SR)
json.dump(tl,open('timeline.json','w'),ensure_ascii=False,indent=0)
open('timeline.js','w').write('window.TL='+json.dumps(tl,ensure_ascii=False)+';')
print('fin voz',tl[-1]['t1'])
