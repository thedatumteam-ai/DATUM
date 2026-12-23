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
("0:00–0:09","Gancho","¿Sabes de verdad qué es el capitalismo? ¿Y en qué se diferencia del socialismo o del comunismo? Te lo explico con un ejemplo muy fácil: una panadería.","CAPITALISMO / SOCIALISMO / COMUNISMO entran de golpe; aparece la panadería dorada con rayos de luz: «EXPLICADO CON UNA PANADERÍA»."),
("0:09–0:20","Las 2 preguntas","Toda economía tiene que responder a dos preguntas. Una: ¿de quién es la panadería? Dos: ¿quién decide cuánto pan se hace y a qué precio? Según cómo respondas, tienes un sistema u otro.","Dos tarjetas fijas arriba: ¿DE QUIÉN ES? / ¿QUIÉN DECIDE?. Regla MERCADO ↔ ESTADO con capitalismo, socialismo y comunismo."),
("0:20–0:46","Capitalismo","En el capitalismo, la panadería es tuya. Tú pones el precio y te quedas con lo que ganas. Si tu pan es bueno y barato, la gente te compra a ti; si no, se va a la panadería de enfrente. Eso es el mercado: la oferta y la demanda deciden. Lo bueno: la competencia empuja a mejorar e inventar. Lo malo: quien tiene más dinero puede acumular cada vez más, y quien no puede pagar se queda fuera. Estados Unidos es el ejemplo más conocido.","Tarjetas: TUYA / EL MERCADO. Tu panadería con precio y monedas; aparece la de enfrente y los clientes se mueven a la más barata (COMPETENCIA). Gráfico de oferta y demanda. Tarjetas LO BUENO / LO MALO. Mapa y bandera de EE. UU."),
("0:46–1:11","Comunismo","Ahora, el comunismo. La idea de Marx era una sociedad sin ricos ni pobres, donde todo es de todos. En la práctica, todas las panaderías pasan a ser del Estado, y es el Gobierno quien decide cuánto pan se hace y a qué precio. Así funcionaron la Unión Soviética, Cuba o Corea del Norte. ¿El problema? Si nadie compite, nadie tiene motivos para mejorar. El resultado fue escasez, colas para comprar comida y falta de libertades.","Tarjetas: DEL ESTADO / EL GOBIERNO. Estrella roja; montones de monedas que se igualan; panaderías selladas ESTADO y PLAN DEL GOBIERNO. Mapa con URSS, Cuba y Corea del Norte y sus banderas. Gráfico de mejoras = 0; estantería vacía, cola y candado."),
("1:11–1:27","Socialismo","El socialismo está entre medias. Lo grande e importante, como las fábricas, los bancos o la energía, pasa a ser de todos, gestionado por el Estado o por los propios trabajadores. Puede haber pequeños negocios, como tu panadería, pero la idea es repartir la riqueza para que nadie se quede sin lo básico.","Regla con el punto en medio. Fábrica, banco y energía entran en una caja DE TODOS; pequeña panadería ✔; monedas repartidas a todos."),
("1:27–1:42","Socialdemocracia","Y cuidado, porque en Europa se habla mucho de socialdemocracia, que es otra cosa: la panadería es tuya y compites libremente, pero pagas bastantes impuestos, y con ese dinero se pagan la sanidad, la educación y las pensiones. Es el modelo de Suecia o Dinamarca.","SOCIALDEMOCRACIA ≠ SOCIALISMO. Tarjetas: TUYA / MERCADO + IMPUESTOS. Monedas de la panadería a una hucha (impuestos) y de ahí a sanidad, educación y pensiones. Mapa con Suecia y Dinamarca."),
("1:42–1:57","Nadie es puro","Y aquí viene lo curioso: casi ningún país es puro. En España, el Estado gasta unos cuarenta y cinco euros de cada cien que produce el país. En Francia, más de cincuenta y siete. Y China, con un partido comunista en el poder, tiene millones de empresas privadas.","Banderas cayendo en el centro de la regla: ECONOMÍAS MIXTAS. Cuadrículas de 100 monedas: España 45, Francia 57. China: PARTIDO COMUNISTA + MILLONES DE EMPRESAS PRIVADAS."),
("1:57–2:07","Cierre","Así que la pregunta no es capitalismo sí o no, sino cuánto mercado y cuánto Estado. ¿Tú dónde pondrías la línea? Te leo en comentarios.","¿CUÁNTO MERCADO? / ¿CUÁNTO ESTADO?, deslizador moviéndose en la regla y logo DATUM."),
]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 06')
st=[Paragraph('DATUM · VÍDEO 06',K),Paragraph('¿Qué es el capitalismo? Explicado con una panadería',H),
Paragraph('Duración: 2:07 · Formato vertical 1080x1920 · Voz: ElevenLabs Danny · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['Gasto público de España ≈ 45 % del PIB en 2024: Eurostat y Ministerio de Hacienda.','Gasto público de Francia: 57,2 % del PIB en 2024 (Banque de France, con datos del INSEE).','Definiciones de capitalismo, comunismo, socialismo y socialdemocracia simplificadas con fines divulgativos.']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
