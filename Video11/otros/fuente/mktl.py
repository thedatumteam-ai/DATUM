# Une los segmentos con los tiempos de la voz: words.json (tiempos por palabra de ElevenLabs) -> timeline
# «palabra~N» = lo que se ve en pantalla equivale a N palabras habladas
import json,re
D=[("hook","¿Qué pasaría si volviera la *mili *obligatoria a *España?"),
("hook","Los *franceses la apoyan. Los *alemanes, también. En *España: *42%~5 a favor, *53%~5 en *contra."),
("susp","Y *ojo: aquí la mili no está *eliminada. Está *suspendida, desde hace *25~1 *años."),
("quien","¿A *quién le tocaría? Antes iban solo los *hombres, *nueve *meses."),
("quien","Hoy habría que decidir si también van las *mujeres. En *Dinamarca ya entran en el *sorteo."),
("ley","Y hay algo que *poca *gente sabe."),
("ley","En una crisis grave, el Gobierno puede pedir permiso al *Congreso para llamar a *reservistas *obligatorios: jóvenes de *19~1 a *25~1 *años."),
("ley","Eso sí: podrías declararte *objetor."),
("eu","En Europa ya está *pasando. *10~1 de los *27~1 países de la Unión Europea tienen servicio *obligatorio."),
("eu","*Croacia lo recuperó en 2026~3: *dos *meses, cobrando *1.100~2 *euros al mes."),
("din","¿Y cuánto *costaría? En *Alemania hicieron cuentas: llamar a *todos los jóvenes restaría a su economía casi *70.000~2 *millones de euros."),
("args","Los que dicen *sí hablan de *disciplina, de *igualdad y de estar *preparados."),
("args","Los que dicen *no, de perder meses de *estudios o de *sueldo, y de que un ejército moderno necesita *profesionales."),
("gob","El *Gobierno ya ha contestado: *rotundamente *no."),
("vol","Pero si fuera *voluntaria, la cosa cambia: el *57%~5 la apoya. Y entre los *jóvenes, el *64%~3."),
("vote","Así que *vota: ¿mili *obligatoria, *voluntaria o *ninguna? Te leo en comentarios.")]
SP=1.1
W=json.load(open('words.json')); W=[w for w in W if re.search(r'\w',w['text'])]
i=0; tl=[]
for sc,d in D:
    ws=[];toks=[]
    for tok in d.split():
        m=re.match(r'(.*?)~(\d)(.*)$',tok); n=1
        if m: tok=m[1]+m[3]; n=int(m[2])
        ws.append(round(W[i]['start']/SP,3)); print(tok,'<-',' '.join(x['text'] for x in W[i:i+n]),end=' | ')
        i+=n; toks.append(tok)
    print()
    s=' '.join(toks)
    tl.append(dict(scene=sc,d=s,s=s.replace('*',''),p=.35,t0=ws[0],t1=round(W[i-1]['end']/SP,3),w=ws))
assert i==len(W),(i,len(W))
json.dump(tl,open('timeline.json','w'),ensure_ascii=False,indent=0)
json.dump(D,open('segments.json','w'),ensure_ascii=False,indent=0)
open('timeline.js','w').write('window.TL='+json.dumps(tl,ensure_ascii=False)+';')
