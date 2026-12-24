import sys; from PIL import Image
fs=sys.argv[2:]; w,h=432,768; c=5; r=-(-len(fs)//c); im=Image.new('RGB',(w*c,h*r))
for i,f in enumerate(fs): im.paste(Image.open(f).convert('RGB').resize((w,h)),(i%c*w,i//c*h))
im.save(sys.argv[1])
