from PIL import Image
from pathlib import Path
import sys
pat = sys.argv[1]; out = sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv)>3 else 2
files = sorted(Path('docs/qa').glob(pat))
print(len(files), [f.name for f in files])
ims = [Image.open(f).convert('RGB') for f in files]
tw = 1000
th = int(ims[0].height * tw / ims[0].width)
rows = (len(ims)+cols-1)//cols
sheet = Image.new('RGB', (cols*tw, rows*th), (5,8,14))
for i, im in enumerate(ims):
    sheet.paste(im.resize((tw, th)), ((i%cols)*tw, (i//cols)*th))
sheet.save(out, quality=82)
print('saved', sheet.size)
