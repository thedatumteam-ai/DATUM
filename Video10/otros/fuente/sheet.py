import sys,glob,re
from PIL import Image
fs=sorted(glob.glob('still_*.png'),key=lambda f:float(re.findall(r'still_([\d.]+)\.png',f)[0]))
c=int(sys.argv[2]) if len(sys.argv)>2 else 8
W,H=240,427;rows=(len(fs)+c-1)//c;im=Image.new('RGB',(W*c,H*rows))
for i,f in enumerate(fs): im.paste(Image.open(f).resize((W,H)),((i%c)*W,(i//c)*H))
im.save(sys.argv[1])
