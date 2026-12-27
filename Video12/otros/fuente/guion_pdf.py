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
pdfmetrics.registerFontFamily('DV',normal='DV',bold='DVB',italic='DV',boldItalic='DVB')
BB=ParagraphStyle('bb',parent=B,fontName='DVB')
S=ParagraphStyle('s',fontName='DVB',fontSize=12,spaceBefore=10,spaceAfter=4,textColor=GOLD)
import json
TL=json.load(open('timeline.json')); SC=json.load(open('scenes.json'))
N={'hook':('Gancho','Toro sobre el mapa de España, señal de prohibido y las dos posturas.'),'enc':('La encuesta','Barras: 78 % no taurino, 48 % quitaría la protección.'),'arg':('Sufrimiento o cultura','Columnas EL ANIMAL y LA TRADICIÓN.'),'pub':('El público','8 % de asistencia, 21.569 festejos (+3 %) y 14 populares por cada festejo con lidia.'),'din':('El dinero','54.000 empleos según el sector y más de 7,5 M€ públicos en Madrid.'),'raza':('La raza','El toro se desvanece y vuelve en la dehesa.'),'col':('Colombia','Bandera y «NI UNA CORRIDA».'),'cat':('Cataluña','2010 prohíbe, 2016 el Constitucional anula.'),'cong':('Quién puede','EL ESTADO y votación del Congreso: 57, 118 y 169.'),'pt':('Portugal','«SIN MUERTE EN LA PLAZA».'),'vote':('Voto','Botones PROHIBIRLOS, DEJARLOS COMO ESTÁN y TOROS SIN MUERTE, y logo DATUM.')}
mm=lambda x:f'{int(x)//60}:{int(x)%60:02d}'
rows=[(mm(v['start'])+'–'+mm(v['end']),N[k][0],'<br/>'.join(('<b>ÉL:</b> ' if s['sp']=='E' else '<b>ELLA:</b> ')+s['s'].replace('7,5M€','7,5 millones') for s in TL if s['scene']==k),N[k][1]) for k,v in SC['SC'].items()]
doc=SimpleDocTemplate(sys.argv[1],pagesize=A4,leftMargin=40,rightMargin=40,topMargin=40,bottomMargin=40,title='DATUM · Vídeo 12')
st=[Paragraph('DATUM · VÍDEO 12',K),Paragraph('¿Qué pasaría si España prohibiera los toros?',H),
Paragraph('Duración: '+mm(SC['END'])+' · Formato vertical 1080x1920 · Dos voces: ElevenLabs Danny (él) y Nerea (ella) · Animación (sin imágenes IA)',B),Spacer(1,8)]
data=[[Paragraph(x,BB) for x in ('Tiempo','Bloque','Narración','En pantalla')]]+[[Paragraph(a,B),Paragraph(b,BB),Paragraph(c,B),Paragraph(d,B)] for a,b,c,d in rows]
t=Table(data,colWidths=[64,80,207,164],repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#F3E7BF')),('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#BBBBBB')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]))
st+=[t,Paragraph('Fuentes',S)]
for f in ['Encuesta: Sigma Dos para El Mundo, 4 a 15 de abril de 2025, 1.819 personas, ±2,3. El 78 % no se considera taurino y el 48 % apoya retirar la protección cultural. No se ha consultado el informe original: los datos vienen de medios que lo citan. https://lacronicadelparque.com/economia-y-sociedad/segun-una-encuesta-de-sigma-dos-para-el-mundo-el-78-de-la-poblacion-espanola-rechaza-la-tauromaquia/', 'Otra encuesta: Ipsos para CAS International (ONG antitaurina), 2024: el 54 % de los españoles prohibiría las corridas. No se usa en el vídeo por quién la encarga. https://www.servimedia.es/noticias/58-espanoles-franceses-portugueses-apoyan-prohibir-corridas-toros/1410158613', 'Asistencia: Encuesta de Hábitos y Prácticas Culturales 2024-2025, Ministerio de Cultura: 8 % fue a algún festejo taurino y 5,9 % a corridas, novillos o rejones. https://www.eldebate.com/espana/castilla-y-leon/20251009/castilla-leon-taurina-poblacion-acude-festejos-espectaculos-5-media-espana_342760.html', 'Festejos de 2025: ANOET (empresarios taurinos): 21.569, un 3 % más; unos 1.500 con lidia, 14 populares por cada uno. https://www.burladero.tv/actualidad/2026/4/14/los-festejos-taurinos-siguen-creciendo-en-espana-segun-el-estudio-estadistico-de-anoet-75340.html', 'Empleo: 54.000 empleos directos según ANOET (2018). Es una cifra del propio sector. https://fundaciontorodelidia.org/el-sector-taurino-celebra-el-dia-de-la-tauromaquia-con-datos-que-corroboran-su-vitalidad/', 'Dinero público: la Comunidad de Madrid prevé más de 7,6 M€ para tauromaquia en 2027. https://eldiario.es/madrid/gobierno-ayuso-da-impulso-presupuestos-caza-toros-vino-ano-electoral_1_13747266.html', 'La raza de lidia: opiniones de expertos enfrentadas. https://maldita.es/malditaciencia/20220804/son-toros-lidia-raza-peligro-desaparecer-si-no-hubiese-festejos-taurinos', 'Colombia: Ley 2385 de 2024; prohibición total desde el 22 de julio de 2027. https://cambiocolombia.com/pais/articulo/2026/9/corte-constitucional-ratifica-la-prohibicion-de-corridas-de-toros-en-colombia', 'Cataluña: Ley 28/2010, anulada por la sentencia 177/2016 del Tribunal Constitucional, porque invadía la competencia del Estado en cultura. https://www.boe.es/boe/dias/2016/11/25/pdfs/BOE-A-2016-11124.pdf', 'Congreso, 7 de octubre de 2025: 57 a favor, 169 en contra y 118 abstenciones sobre tramitar la derogación de la Ley 18/2013. No se votaba prohibir los toros. https://www.eldebate.com/espana/20251007/cisma-gobierno-toros-abstencion-psoe-impide-tramitar-ley-contra-tauromaquia_342268.html', 'Portugal: no se mata al toro en la plaza desde 1928, con excepciones como Barrancos y Monsaraz. https://www.dn.pt/arquivo/diario-de-noticias/saiba-por-que-portugal-deixou-de-matar-touros-na-arena-10302356.html']:
    st.append(Paragraph('• '+f,B))
doc.build(st)
