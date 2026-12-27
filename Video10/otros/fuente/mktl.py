# Une los segmentos con los tiempos de la voz: words.json (tiempos por palabra) -> timeline
import json
D=[("hook","¿Qué pasaría si *España dejara de tener *rey?"),
("hook","Según una encuesta de octubre, el país está *partido en *dos: *37% monarquía, *37% república. *Empate."),
("proc","Primero: *no *basta con un *referéndum."),
("proc","*Dos *tercios del Congreso y del Senado tendrían que votar a favor."),
("proc","Después se *disuelven las Cortes, hay *elecciones, y las nuevas tienen que aprobarlo *otra *vez."),
("proc","Y solo entonces *votarías *tú."),
("camb","¿Qué cambiaría? Habría un *presidente de la república, elegido por los ciudadanos o por el Parlamento."),
("camb","*Leonor no sería *reina."),
("camb","Y dejaríamos de llamarnos *Reino de *España."),
("band","¿Y la *bandera? Podría seguir *igual, pero sin la *corona en el escudo."),
("din","Ahora, el *dinero."),
("din","La Casa del Rey recibe *8,4 *millones de euros al año."),
("din","La presidencia *francesa, más de *120. La *italiana, *235."),
("din","Pero *ojo: en la cifra española no están ni la *seguridad ni los *viajes oficiales. Eso lo pagan varios *ministerios."),
("args","Los *monárquicos dicen que un rey no es de *ningún *partido, y que Suecia, Dinamarca y Noruega también tienen."),
("args","Los *republicanos, que al jefe del Estado hay que poder *elegirlo, y que *21 de los *27 países de la Unión Europea son repúblicas."),
("hist","En *1978, el *88% votó sí a una Constitución con rey."),
("hist","Pero si tienes menos de *66 *años, tú no pudiste *votar."),
("vote","Así que vota ahora: *¿monarquía o *república? Te leo en comentarios.")]
json.dump(D,open('segments.json','w'),ensure_ascii=False,indent=0)
# inicio de cada palabra mostrada (ElevenLabs, sin atempo) | fin de la frase
SP=1.1
T="""0 .24 .72 .88 1.44 1.8 1.92 2.24|2.75
3.48 3.76 3.92 4.36 4.52 5.16 5.28 5.68 5.92 6.32 6.48 7.36 8.48 9.44 10.64 11.76|12.4
13.28 14.24 14.4 14.72 14.88 15.12|15.68
16.16 16.4 16.8 16.96 17.4 17.48 17.6 18.08 18.6 18.72 19 19.12|19.44
19.92 20.4 20.56 21.04 21.2 21.92 22.08 22.92 23.04 23.2 23.56 23.84 24.04 24.64 25.12|25.48
25.68 25.84 26.08 26.68 27.24|27.44
28.16 28.36 29.6 30 30.16 30.72 30.84 30.96 31.72 32.24 32.4 32.56 33.2 33.36 33.48 33.6|34.24
34.72 35.36 35.52 35.92|36.32
36.72 36.88 37.4 37.48 38.24 38.64 38.72|39.28
39.84 40 40.16 41.04 41.44 41.68 42.32 42.48 42.68 42.8 43.16 43.28 43.44|43.84
44.72 45.44 45.6|46.1
46.64 46.8 47.04 47.2 47.52 48 48.96 49.36 49.52 49.84 49.96|50.24
50.64 50.8 51.36 52.16 52.4 52.56 53.8 53.92 54.68|56.1
56.37 56.56 57.2 57.32 57.44 57.76 58.32 58.52 58.84 58.96 59.04 59.76 59.92 60.08 60.48 61.52 61.84 62 62.32 62.64|63.36
64.24 64.4 65.04 65.36 65.52 65.68 66 66.2 66.32 66.52 66.8 67.6 67.68 67.84 68.36 68.92 69.04 69.52 70|70.4
70.96 71.12 72.12 72.24 72.4 72.64 72.8 73.2 73.36 73.48 73.76 74.64 74.72 74.84 75.44 75.56 75.68 76.32 76.72 76.8 76.88 77.2 77.76 78|78.72
79.52 79.68 81.32 81.44 82.64 83.04 83.36 83.52 83.76 84.48 84.64|84.96
85.36 85.6 85.76 86.08 86.36 86.48 87.2 87.84 88.24 88.4 88.8|89.2
89.68 89.92 90.16 90.48 91.24 92 92.2 93.2 93.36 93.56 93.68|94.4""".split('\n')
tl=[]
for (sc,d),l in zip(D,T,strict=True):
    a,e=l.split('|'); w=[round(float(x)/SP,3) for x in a.split()]
    assert len(w)==len(d.split()),(d,len(w),len(d.split()))
    tl.append(dict(scene=sc,d=d,s=d.replace('*',''),p=.35,t0=w[0],t1=round(float(e)/SP,3),w=w))
json.dump(tl,open('timeline.json','w'),ensure_ascii=False,indent=0)
open('timeline.js','w').write('window.TL='+json.dumps(tl,ensure_ascii=False)+';')
