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
("0:00–0:10","Gancho","Diez años y medio. Eso tardarías en comprarte un piso en España… sin gastar ni un euro. Y en Alemania, donde los pisos son más caros, tardan menos. Te lo explico.","Título en pantalla desde el segundo 0; contador que sube de 0 a 10,5 AÑOS con cuadros de años que se llenan; sello «SIN GASTAR NI 1 €»; tarjetas España / Alemania (más caros, tardan menos)."),
("0:10–0:26","La cuenta","Un piso nuevo de setenta metros cuadrados en España cuesta de media unos doscientos ochenta y cinco mil euros. El sueldo medio, ya sin impuestos, ronda los veintisiete mil euros al año. Diez años y medio de sueldo entero. Sin comer, sin pagar la luz, sin nada.","Casa de 70 m² que se llena; tarjetas PISO NUEVO 285.000 € y SUELDO NETO 27.000 €; fila de 10,5 billetes; COMER, LUZ, NADA tachados."),
("0:26–0:39","España vs Alemania","En Alemania ese mismo piso cuesta unos trescientos sesenta y cuatro mil euros. Casi ochenta mil más. Pero un alemán cobra unos treinta y seis mil quinientos limpios al año. Resultado: diez años. Menos que nosotros.","Comparativa con banderas: piso 285.000 € / 364.000 € (+80.000 €), sueldo 27.000 € / 36.500 €, años 10,5 / 10,0 con sello «MENOS»."),
("0:39–0:56","Mapa de Europa","En Países Bajos y Austria, menos de nueve. Y en Italia, menos de siete. ¿Y Portugal? Dieciséis años. Allí los pisos nuevos son incluso más caros que en España… y los sueldos, más bajos. Y el peor de la lista: Chequia. Dieciocho años de sueldo para un piso.","Mapa real que se colorea de verde a rojo según los años, con la cifra en cada país y su bandera al nombrarlo; datos de Portugal; sello «EL PEOR» en Chequia."),
("0:56–1:10","Por qué","¿Por qué? En un año, los pisos nuevos en España subieron casi un nueve por ciento. El sueldo, solo un dos coma seis. Y se construye poquísimo: menos de dos viviendas nuevas al año por cada mil habitantes, de lo más bajo de Europa.","Gráfico 2024→2025: precio +8,9 % frente a sueldo +2,6 %; cuadrícula de 1.000 habitantes con solo 2 casas; sello «DE LO MÁS BAJO DE EUROPA»."),
("1:10–1:23","Cierre","Y esto es la media. Con el sueldo medio español, en Madrid serían casi dieciséis años. En Barcelona, casi veintiuno. ¿Y tú? ¿Cuántos años te costaría a ti? Te leo en comentarios.","Zoom al mapa de España con Madrid (15,9 años) y Barcelona (20,8 años); pregunta final y logo DATUM."),
]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 09')
st=[Paragraph('DATUM · VÍDEO 09',K),Paragraph('¿Cuántos años tardarías en comprarte un piso en Europa?',H),
Paragraph('Duración: 1:23 · Formato vertical 1080x1920 · Voz: ElevenLabs Danny · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['Método: precio medio de un piso nuevo de 70 m² ÷ sueldo neto medio anual (persona soltera sin hijos con el salario medio), suponiendo que no se gasta nada.',
'Precio medio de oferta de vivienda nueva por m² en 2025: Deloitte Property Index, 15.ª edición (octubre de 2026). España 4.071 €, Alemania 5.200 €, Portugal 4.946 €, Chequia 5.412 €, Países Bajos 5.186 €, Austria 5.199 €, Italia 2.734 €; Madrid 6.135 €, Barcelona 8.037 €. Variación anual en España: +8,88 %.',
'Sueldo neto anual con el salario medio, 2025: Eurostat (earn_nt_net). España 27.041 € (26.351 € en 2024: +2,6 %), Alemania 36.535 €, Portugal 21.449 €, Chequia 20.901 €, Países Bajos 40.793 €, Austria 42.347 €, Italia 27.788 €.',
'Resultado en años: Chequia 18,1 · Portugal 16,1 · España 10,5 · Alemania 10,0 · Países Bajos 8,9 · Austria 8,6 · Italia 6,9.',
'Madrid y Barcelona se calculan con el sueldo medio de toda España; en esas ciudades el sueldo medio es algo más alto.',
'Viviendas terminadas por 1.000 habitantes en 2025: España 1,64, solo por delante de Hungría (1,26). Fuente: Deloitte Property Index 2026.',
'Irlanda no se incluye porque Deloitte la mide con otra metodología.']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
