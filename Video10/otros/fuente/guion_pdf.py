from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import sys
pdfmetrics.registerFont(TTFont('DV','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DVB','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
GOLD=colors.HexColor('#B8901A')
H=ParagraphStyle('h',fontName='DVB',fontSize=18,leading=23,textColor=colors.black,spaceAfter=4)
K=ParagraphStyle('k',fontName='DVB',fontSize=9,textColor=GOLD,spaceAfter=2)
B=ParagraphStyle('b',fontName='DV',fontSize=9.5,leading=13)
BB=ParagraphStyle('bb',parent=B,fontName='DVB')
S=ParagraphStyle('s',fontName='DVB',fontSize=12,spaceBefore=10,spaceAfter=4,textColor=GOLD)
rows=[('0:00–0:11', 'Gancho', '¿Qué pasaría si España dejara de tener rey? Según una encuesta de octubre, el país está partido en dos: 37% monarquía, 37% república. Empate.', 'La corona cae del mapa de España, que se parte en dos: 37 % y 37 %. Sello «EMPATE».'), ('0:12–0:24', 'El proceso', 'Primero: no basta con un referéndum. Dos tercios del Congreso y del Senado tendrían que votar a favor. Después se disuelven las Cortes, hay elecciones, y las nuevas tienen que aprobarlo otra vez. Y solo entonces votarías tú.', 'Hemiciclo con 234 de 350 escaños y los cuatro pasos del artículo 168.'), ('0:25–0:35', 'Qué cambiaría', '¿Qué cambiaría? Habría un presidente de la república, elegido por los ciudadanos o por el Parlamento. Leonor no sería reina. Y dejaríamos de llamarnos Reino de España.', 'Tres tarjetas: presidente, Leonor y nombre del país.'), ('0:36–0:39', 'La bandera', '¿Y la bandera? Podría seguir igual, pero sin la corona en el escudo.', 'La bandera se queda y la corona del escudo desaparece.'), ('0:40–0:57', 'El dinero', 'Ahora, el dinero. La Casa del Rey recibe 8,4 millones de euros al año. La presidencia francesa, más de 120. La italiana, 235. Pero ojo: en la cifra española no están ni la seguridad ni los viajes oficiales. Eso lo pagan varios ministerios.', 'Barras: Casa del Rey, Alemania, Francia e Italia. Aviso «OJO».'), ('0:58–1:11', 'Los dos argumentos', 'Los monárquicos dicen que un rey no es de ningún partido, y que Suecia, Dinamarca y Noruega también tienen. Los republicanos, que al jefe del Estado hay que poder elegirlo, y que 21 de los 27 países de la Unión Europea son repúblicas.', 'Mapa de Europa: monarquías en dorado y repúblicas en violeta.'), ('1:12–1:21', '1978', 'En 1978, el 88% votó sí a una Constitución con rey. Pero si tienes menos de 66 años, tú no pudiste votar.', '88 % de síes y «¿Tienes menos de 66 años?».'), ('1:21–1:25', 'Voto', 'Así que vota ahora: ¿monarquía o república? Te leo en comentarios.', 'Botones MONARQUÍA y REPÚBLICA, y logo DATUM.')]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 10')
st=[Paragraph('DATUM · VÍDEO 10',K),Paragraph('¿Qué pasaría si España dejara de tener rey?',H),
Paragraph('Duración: 1:28 · Formato vertical 1080x1920 · Voz: ElevenLabs Danny · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['Encuesta: Ateneo del Dato para elDiario.es, 9-11 de octubre de 2026, 1.500 entrevistas en línea, margen ±2,6 %. República 37 %, monarquía 37 %, en blanco 9 %, indecisos 11 %, abstención 6 %. https://www.eldiario.es/politica/mayoria-espanoles-quiere-referendum-monarquia-republica_1_13582795.html', 'Otras encuestas difieren: Opina 360 (octubre de 2025), monarquía cerca del 52 % y república 43,5 %; Electomanía (abril de 2026), república 55,1 % y monarquía 43,8 %.', 'Proceso: artículo 168 de la Constitución (La Moncloa). Dos tercios del Congreso son 234 de 350 escaños.', 'Escudo: Ley 33/1981, de 5 de octubre (BOE).', 'Casa del Rey: 8.431.150 € en 2026, presupuesto prorrogado desde 2023 (casareal.es). La seguridad, los viajes oficiales y otros gastos los pagan cinco ministerios, según respuesta del Gobierno de 2021 (EFE).', 'Presidencias: Francia 122,56 M€ (Senado francés, 2026), Italia 235 M€ (Open, 2026), Alemania 67,39 M€ (Bundestag, 2026). Cada país incluye conceptos distintos: no son comparables al detalle.', 'UE: seis monarquías (España, Bélgica, Países Bajos, Luxemburgo, Dinamarca y Suecia) y 21 repúblicas.', 'Referéndum del 6 de diciembre de 1978: 15.706.078 síes, el 88 % de los votos emitidos. Edad mínima: 18 años. Se votó la Constitución completa.']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
