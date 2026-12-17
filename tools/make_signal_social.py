from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path
root=Path(__file__).resolve().parents[1]
fonts=Path('/usr/share/fonts/truetype/artifacts')
def font(path,size):
 return ImageFont.truetype(str(fonts/path),size)
im=Image.new('RGB',(1200,630),'#f9f5e8');d=ImageDraw.Draw(im)
d.rounded_rectangle((704,67,1153,564),26,fill='#191534')
d.rounded_rectangle((692,55,1141,552),26,fill='#5133ec',outline='#191534',width=3)
d.ellipse((746,115,1094,463),fill='#dfcbfb')
for x in range(710,1124,21):
 for y in range(74,510,21):d.point((x,y),fill='#ede3ff')
p=Image.open(root/'public/images/gagan-cutout.webp').convert('RGBA')
p.thumbnail((424,477));a=p.getchannel('A');p=ImageOps.grayscale(p).convert('RGBA');p.putalpha(a)
im.paste(p,(692+(449-p.width)//2,551-p.height),p)
d.rounded_rectangle((46,53,121,128),13,fill='#191534')
d.text((63,59),'ig.',font=font('inter/Inter_700Bold.ttf',43),fill='#d8ff70')
mono='dm-mono/DMMono_400Regular.ttf';sans='inter/Inter_700Bold.ttf'
d.text((149,75),'SIGNAL STUDIO / PORTFOLIO',font=font(mono,17),fill='#191534')
d.text((41,140),'I. GAGAN',font=font(sans,124),fill='#191534')
d.text((50,308),'I build products.',font=font(sans,54),fill='#191534')
d.text((48,381),'Then I show how.',font=font('lora/Lora_400Regular_Italic.ttf',52),fill='#5133ec')
d.rounded_rectangle((50,489,625,541),8,fill='#d8ff70',outline='#191534',width=2)
d.text((66,504),'FULL-STACK DEVELOPMENT / APPLIED AI',font=font(mono,18),fill='#191534')
im.quantize(128).save(root/'public/og-image.png',optimize=True)
