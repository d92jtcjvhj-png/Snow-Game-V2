import sys
from PIL import Image
out,cols,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); ims=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
ims=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in ims]; w=max(i.width for i in ims); rows=-(-len(ims)//cols)
o=Image.new('RGB',(cols*(w+6),rows*(h+6)),'white')
for k,i in enumerate(ims): o.paste(i,((k%cols)*(w+6),(k//cols)*(h+6)))
o.save(out)
