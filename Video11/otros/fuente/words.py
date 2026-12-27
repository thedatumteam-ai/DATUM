# tiempos de ElevenLabs Scribe: inicio de cada palabra hablada | fin de la frase
import json
T="""¿Qué pasaría si volviera la mili obligatoria a España?|0 .24 .72 .88 1.28 1.44 1.68 2.36 2.52|2.96
Los franceses la apoyan. Los alemanes, también. En España: cuarenta y dos por ciento a favor, cincuenta y tres por ciento en contra.|3.44 3.68 4.24 4.4 5.2 5.36 6.16 7.2 7.4 8.24 8.613 8.68 8.88 9.04 9.32 9.44 10.12 10.56 10.68 10.88 11.04 11.36 11.52|11.92
Y ojo: aquí la mili no está eliminada. Está suspendida, desde hace veinticinco años.|12.32 12.48 13.12 13.36 13.52 13.84 14 14.24 15.2 15.52 16.48 16.72 16.96 17.68|18.08
¿A quién le tocaría? Antes iban solo los hombres, nueve meses.|18.56 18.72 18.92 19.04 20.08 20.48 20.76 21.04 21.16 21.84 22.16|22.64
Hoy habría que decidir si también van las mujeres. En Dinamarca ya entran en el sorteo.|23.04 23.36 23.72 23.84 24.32 24.48 24.88 25.12 25.28 26.16 26.32 26.96 27.12 27.48 27.56 27.68|28.16
Y hay algo que poca gente sabe.|28.72 28.88 29.04 29.28 29.52 29.84 30.16|30.48
En una crisis grave, el Gobierno puede pedir permiso al Congreso para llamar a reservistas obligatorios: jóvenes de diecinueve a veinticinco años.|30.88 31.12 31.28 31.68 32.28 32.4 32.88 33.12 33.44 33.84 34 34.48 34.72 34.987 35.04 35.76 36.84 37.28 37.36 37.92 38.04 38.72|39.12
Eso sí: podrías declararte objetor.|39.52 39.76 40.32 40.8 41.36|41.76
En Europa ya está pasando. Diez de los veintisiete países de la Unión Europea tienen servicio obligatorio.|42.24 42.4 42.88 43.04 43.28 44.24 44.48 44.64 44.8 45.36 45.76 45.84 45.92 46.24 46.8 47.12 47.6|48.32
Croacia lo recuperó en dos mil veintiséis: dos meses, cobrando mil cien euros al mes.|48.72 49.2 49.36 49.76 49.92 50.08 50.24 51.28 51.52 52.16 52.64 52.96 53.12 53.48 53.6|53.92
¿Y cuánto costaría? En Alemania hicieron cuentas: llamar a todos los jóvenes restaría a su economía casi setenta mil millones de euros.|54.4 54.56 54.92 55.84 56 56.4 56.84 57.64 57.96 58.08 58.4 58.56 59.2 59.68 59.76 59.92 60.48 60.88 61.44 61.68 62.16 62.32|63
Los que dicen sí hablan de disciplina, de igualdad y de estar preparados.|63.28 63.48 63.6 63.92 64.4 64.76 64.92 65.72 65.84 66.56 66.64 66.88 67.12|67.76
Los que dicen no, de perder meses de estudios o de sueldo, y de que un ejército moderno necesita profesionales.|68.16 68.32 68.48 68.84 69.32 69.44 69.84 70.16 70.36 70.84 70.96 71.04 71.76 71.84 71.92 72.08 72.24 72.72 73.16 73.8|74.76
El Gobierno ya ha contestado: rotundamente no.|75.04 75.16 75.68 75.84 76 76.96 78.08|78.72
Pero si fuera voluntaria, la cosa cambia: el cincuenta y siete por ciento la apoya. Y entre los jóvenes, el sesenta y cuatro.|78.76 79.04 79.2 79.52 80.36 80.56 80.8 81.6 81.72 82.16 82.293 82.56 82.72 83.04 83.24 83.973 84.12 84.32 84.48 85.12 85.28 85.72 85.8|86.64
Así que vota: ¿mili obligatoria, voluntaria o ninguna? Te leo en comentarios.|86.76 86.96 87.2 87.96 88.32 89.28 90.16 90.24 91.16 91.28 91.48 91.6|92.4"""
o=[]
for l in T.split('\n'):
    a,b,e=l.split('|'); a=a.split(); b=list(map(float,b.split())); assert len(a)==len(b),(l,len(a),len(b))
    for i,(x,y) in enumerate(zip(a,b)): o.append(dict(text=x,start=y,end=b[i+1] if i+1<len(b) else float(e)))
json.dump(o,open('words.json','w'),ensure_ascii=False)
