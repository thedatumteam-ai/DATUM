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
rows=[
("0:00–0:04","Gancho","¿Qué pasaría si España y Portugal fueran un solo país?","España (dorado) y Portugal (verde) separados; se juntan de golpe y la frontera desaparece: UN SOLO PAÍS."),
("0:04–0:07","Población","Seríamos 61 millones de personas: más que Italia.","Contador hasta 61 millones y ranking: Alemania 83,5; Francia 69,1; España + Portugal 61; Italia 58,9."),
("0:07–0:11","Economía","Juntos moveríamos casi 2 billones de euros al año.","Torre de 20 monedas: 1,69 billones de España y 0,31 de Portugal."),
("0:11–0:15","Poder en Europa","Y en el Parlamento Europeo sumaríamos 82 escaños: uno más que Francia.","Hemiciclo de 720 escaños: 61 + 21 = 82 frente a 81. Aviso: el reparto se renegociaría."),
("0:15–0:20","El problema","¿El problema? España tiene rey; Portugal es una república.","Pantalla partida: corona y MONARQUÍA frente a REPÚBLICA."),
("0:20–0:23","Los sueldos","Y su salario mínimo es 301 euros más bajo.","Barras 1.221 € y 920 € (14 pagas, bruto): −301 €."),
("0:23–0:30","Giro histórico","Pero lo más fuerte es que ya pasó. Desde 1580 compartimos rey durante 60 años. Y acabó en guerra.","YA PASÓ; contador 1580–1640 con corona; la frontera se rompe en rojo: GUERRA, 1640–1668."),
("0:30–0:36","Dato sorpresa","Aun así, en 2016, el 68 % de los portugueses apoyaba algún tipo de unión política.","100 figuras, 68 en verde, con la fuente en pantalla."),
("0:36–0:42","Cierre","¿Tú votarías sí o no? ¿Y la capital: Madrid o Lisboa?","Botones SÍ / NO, chinchetas en Madrid y Lisboa y logo DATUM."),
]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 07')
st=[Paragraph('DATUM · VÍDEO 07',K),Paragraph('¿Qué pasaría si España y Portugal fueran un solo país?',H),
Paragraph('Duración: 0:42 · Formato vertical 1080x1920 · Voz: ElevenLabs Danny · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['Población a 1 de enero de 2026 (España 49.590.099; Portugal 11.424.031; Italia 58.942.828; Francia 69.112.309; Alemania 83.467.117): Eurostat, vía Toute l’Europe. Portugal, confirmado por el INE portugués.','PIB de 2025 (España 1,687 billones de euros; Portugal 0,307; suma 1,994): Eurostat, vía Destatis.','Escaños 2024–2029 (España 61, Portugal 21, Francia 81): Decisión (UE) 2023/2061 y Parlamento Europeo. Es una suma de los escaños actuales; con un país nuevo habría que renegociar el reparto.','Salario mínimo de 2026, 14 pagas: España 1.221 € (La Moncloa); Portugal 920 € (Eurofound).','Unión dinástica de 1580 a 1640 (Felipe II, Felipe III y Felipe IV) y guerra hasta 1668. Compartían rey, pero eran reinos separados con sus propias leyes.','68 % de los portugueses a favor de avanzar hacia alguna forma de unión política ibérica: Barómetro de la Imagen de España, Real Instituto Elcano, julio de 2016. Es un dato de hace diez años y así se dice en el vídeo.']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
