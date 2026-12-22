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
("0:00–0:04","Gancho","¿Qué pasaría si España saliera de la Unión Europea, como hizo Reino Unido?","Mapa de Europa en dorado; Reino Unido se separa en gris; España se ilumina con su bandera."),
("0:04–0:16","Cómo sería","Primero, habría que activar el artículo 50: dos años de negociación. A Reino Unido le llevó más de tres años y medio. Y casi seguro, España dejaría también el euro. Volvería la peseta.","ARTÍCULO 50; barra de 2 años frente a 3,5 años de Reino Unido; la moneda de euro gira y se convierte en 100 pesetas."),
("0:16–0:33","Desventaja 1: el comercio","El 62 % de lo que vende España al extranjero va a la Unión Europea. Con aduanas y aranceles, cada camión de fruta y cada coche tardaría más y costaría más. Reino Unido calcula que su comercio será un 15 % menor a largo plazo.","Flechas de exportación de España a Europa; aduana en los Pirineos; +ARANCELES; dato 62 % y después −15 % con la bandera británica."),
("0:33–0:43","Desventaja 2: el dinero","Adiós a los fondos europeos: unos cien mil millones del plan de recuperación, y casi cinco mil millones al año en ayudas directas a agricultores y ganaderos.","La bandera de la UE pierde sus estrellas; contadores −100.000 M€ y −4.808 M€/año."),
("0:43–0:56","Desventaja 3: las personas","Más de 300.000 españoles viven en Francia. Sin libre circulación, necesitarían permisos para vivir y trabajar allí. Y podrías despedirte del Erasmus y del roaming gratis.","Bandera de Francia y contador 329.548; frontera cerrada; permiso de residencia; Erasmus y roaming tachados."),
("0:56–1:04","Desventaja 4: la nueva peseta","Lo más probable es que perdiera valor, y todo lo que compramos fuera, como el petróleo, sería más caro.","La peseta encoge, flecha de pérdida de valor; barril de petróleo, flecha MÁS CARO."),
("1:04–1:06","Giro","¿Y alguna ventaja? Sí.","«¿Y ALGUNA VENTAJA?» y un gran SÍ."),
("1:06–1:21","Ventajas","España dejaría de pagar su cuota a Bruselas: más de diez mil millones al año. Podría firmar sus propios acuerdos comerciales con quien quisiera. Una moneda más barata haría más baratos nuestros productos y nuestras playas para los extranjeros. Y recuperaría el control de sus aguas de pesca.","Lista de 4 ventajas que se van marcando con check."),
("1:21–1:28","Pero ojo","Pero ojo: Reino Unido calcula que, a largo plazo, su productividad será un 4 % menor que si se hubiera quedado.","Barras 100 frente a 96 con la bandera británica: −4 %."),
("1:28–1:33","Cierre","¿Tú votarías quedarte o salir? Te leo en comentarios.","Botones QUEDARSE / SALIR y logo DATUM."),
]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 05')
st=[Paragraph('DATUM · VÍDEO 05',K),Paragraph('¿Qué pasaría si España saliera de la Unión Europea?',H),
Paragraph('Duración: 1:33 · Formato vertical 1080x1920 · Voz: ElevenLabs Danny · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['62 % de las exportaciones de bienes a la UE: Ministerio de Economía / La Moncloa (2025).','−15 % de comercio y −4 % de productividad a largo plazo para Reino Unido: Office for Budget Responsibility (OBR), estimaciones de 2022 y 2024.','~100.000 M€ del Plan de Recuperación (NextGenerationEU): Ministerio de Hacienda.','4.808 M€ en ayudas directas de la PAC, campaña 2025: Ministerio de Agricultura (MAPA).','329.548 españoles residentes en Francia: INE, Padrón de Españoles Residentes en el Extranjero (PERE) 2026.','Más de 10.000 M€ de aportación anual de España al presupuesto de la UE: Comisión Europea.','Salida del euro y depreciación de la peseta: escenario hipotético, señalado así en pantalla.']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
