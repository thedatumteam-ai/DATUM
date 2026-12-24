# Línea de tiempo con los tiempos reales por palabra que devuelve ElevenLabs (divididos por el atempo)
import json
SP=1.1
W="""0 .16 .72 .92 1.28 1.36 2 2.48 2.72 3.04|3.62
4.08 4.64 5.04 5.76 5.84 6.88 7.08 7.2|7.72
8.24 8.72 9.36 9.76 10 10.56 10.68 11.04 11.16|11.44
11.84 11.96 12.08 12.16 12.64 13.2 13.84 14.36 15.6 15.8 15.96 16.08|16.52
17.04 17.28 18.16 18.72 19.12 19.72 20.24 20.48 20.64|21.25
21.68 21.76 21.92 22.28 22.72 22.96 23.6 24.12 24.28|24.62
25.12 25.44 25.56 25.76 26.32 26.48 26.64 26.88|27.2
27.76 28.08 28.98 29.92 30.16 30.56 31.12 31.92 32.08 32.4 32.56|32.95
33.44 33.68 34.16 34.32 35.36 35.52 36.64 36.8 36.96 37.6 38.2 38.48 38.76 38.88 39.2|39.72
40.16 40.56 41.28 41.6 41.76 42.4 42.52 42.64 43.52 44.08 44.2|44.65""".split('\n')
D=[("hook","¿Qué pasaría si *España y *Portugal fueran *un *solo *país?"),
("pop","Seríamos *61 *millones de personas: más que *Italia."),
("gdp","Juntos moveríamos casi *2 *billones de *euros al año."),
("mep","Y en el Parlamento Europeo sumaríamos *82 *escaños: uno más que *Francia."),
("prob","¿El *problema? España tiene *rey; Portugal es una *república."),
("wage","Y su salario mínimo es *301 *euros más *bajo."),
("hist","Pero lo más fuerte es que *ya *pasó."),
("hist","Desde *1580 compartimos *rey durante *60 *años. Y acabó en *guerra."),
("poll","Aun así, en 2016, el *68% de los *portugueses apoyaba algún tipo de *unión política."),
("vote","¿Tú votarías *sí o *no? ¿Y la *capital: *Madrid o *Lisboa?")]
tl=[]
for (sc,d),l in zip(D,W):
    a,e=l.split('|'); w=[round(float(x)/SP,3) for x in a.split()]
    assert len(w)==len(d.split()),(d,len(w))
    tl.append(dict(scene=sc,d=d,s=d.replace('*',''),p=.35,t0=w[0],t1=round(float(e)/SP,3),w=w))
json.dump(tl,open('timeline.json','w'),ensure_ascii=False,indent=0)
open('timeline.js','w').write('window.TL='+json.dumps(tl,ensure_ascii=False)+';')
