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
("0:00–0:08","Gancho","¿Qué pasaría si mañana, de repente, se acabara todo el petróleo del mundo? No en cincuenta años. Mañana.","Barril dorado que se vacía hasta el 0 %; «EN 50 AÑOS» tachado y sello «MAÑANA»."),
("0:08–0:16","Cuánto usamos","El mundo consume unos ciento cuatro millones de barriles al día. Eso es como vaciar más de seis mil piscinas olímpicas… cada día.","Contador hasta 104 MILLONES DE BARRILES (1 barril = 159 litros); cuadrícula de piscinas que se llena; sello «CADA DÍA»."),
("0:16–0:29","Hora 1: transporte","Lo primero que se para es el transporte. La mayoría de los coches, camiones, barcos y aviones funcionan con derivados del petróleo. Las gasolineras cierran, los aeropuertos se quedan en tierra y los puertos se paran.","Tarjetas de coches, camiones, barcos y aviones; después gasolineras CERRADO, aeropuertos CANCELADO y puertos PARADO."),
("0:29–0:39","Día 3: comida","Y sin camiones, en pocos días los supermercados empiezan a vaciarse. Los tractores no arrancan, la comida no llega a las ciudades y lo que llega se encarece muchísimo.","Camión tachado y estantería que se vacía; tractor que no arranca, ruta cortada a la ciudad y flecha de precios disparada."),
("0:39–0:49","No solo combustible","Pero el petróleo no es solo combustible. Está en el plástico, en la ropa sintética, en el asfalto, en los neumáticos y en muchos medicamentos y material de hospital.","Barril en el centro con plástico, ropa, asfalto, neumáticos y medicamentos alrededor; «+ MATERIAL DE HOSPITAL»."),
("0:49–1:01","Quién pierde","Los primeros en hundirse serían los países que viven de venderlo, como Arabia Saudí, Rusia o Venezuela. Y también los que lo compran casi todo fuera… como España, que prácticamente no produce petróleo.","Mapa: Arabia Saudí, Rusia y Venezuela pasan de dorado a rojo con sus banderas; zoom a España con las rutas de importación cortadas."),
("1:01–1:13","Quién aguanta","¿Quién aguantaría mejor? Los que ya generan su energía sin él: Islandia, con su energía geotérmica, Francia, con la nuclear, o España en la electricidad, donde las renovables ya producen más de la mitad.","Tarjetas con bandera: Islandia (geotérmica), Francia (nuclear) y España (renovables, gráfico circular del 57 %)."),
("1:13–1:25","Cierre","Tranquilo: el petróleo no se va a acabar mañana. Pero este ejercicio demuestra lo mucho que dependemos de él. ¿Qué crees que echarías de menos primero? Te leo en comentarios.","El barril se vuelve a llenar; «¿QUÉ ECHARÍAS DE MENOS PRIMERO?» con coche, viajar, plástico y medicinas; logo DATUM."),
]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 07')
st=[Paragraph('DATUM · VÍDEO 07',K),Paragraph('¿Qué pasaría si se acabara el petróleo mañana?',H),
Paragraph('Duración: 1:25 · Formato vertical 1080x1920 · Voz: ElevenLabs Danny · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['Consumo mundial de petróleo ≈ 104 millones de barriles al día en 2025: Agencia Internacional de la Energía (IEA), Oil Market Report.','Piscinas: 104 millones de barriles × 159 litros ÷ 2,5 millones de litros por piscina olímpica ≈ 6.600 al día.','Mayores productores (EE. UU., Arabia Saudí, Rusia): Administración de Información Energética de EE. UU. (EIA).','Electricidad renovable en España: 57 % en 2025, Red Eléctrica.']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
