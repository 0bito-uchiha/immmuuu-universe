# Draws the original sunflower art (bouquet, field backgrounds, stickers).
import math,random,io
from PIL import Image
from playwright.sync_api import sync_playwright
random.seed(27)
def petal(l,w): return f'M0 0C{w} {-l*.3} {w*.9} {-l*.75} 0 {-l}C{-w*.9} {-l*.75} {-w} {-l*.3} 0 0Z'
def ring(n,l,w,off,fill): return ''.join(f'<path d="{petal(l*random.uniform(.9,1.06),w)}" transform="rotate({i*360/n+off+random.uniform(-4,4):.1f})" fill="url(#{fill})"/><path d="M0 {-l*.4}L0 {-l*.82}" transform="rotate({i*360/n+off:.1f})" stroke="#c9770a" stroke-width="1.3" opacity=".5"/>' for i in range(n))
seeds=''.join(f'<circle cx="{math.cos(i*2.39996)*4.1*math.sqrt(i):.1f}" cy="{math.sin(i*2.39996)*4.1*math.sqrt(i):.1f}" r="2.3" fill="{"#c68a2e" if i>60 else "#7a4a1c"}"/>' for i in range(1,100))
head=lambda i:f'<g id="s{i}">{ring(19,100,17,0,"p1")}{ring(17,82,15,10,"p2")}<circle r="46" fill="url(#c)"/>{seeds}</g>'
defs='<defs>'+''.join(head(i) for i in range(3))+'''<linearGradient id="p1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d97c06"/><stop offset="1" stop-color="#ffd23a"/></linearGradient><linearGradient id="p2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ee9a08"/><stop offset="1" stop-color="#ffe675"/></linearGradient><radialGradient id="c"><stop offset="0" stop-color="#2a160a"/><stop offset="1" stop-color="#5a3310"/></radialGradient><linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa650"/><stop offset="1" stop-color="#2f5130"/></linearGradient><linearGradient id="wrap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF5ED"/><stop offset=".55" stop-color="#F8C8DC"/><stop offset="1" stop-color="#D8A0A8"/></linearGradient><linearGradient id="rib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b3562"/><stop offset="1" stop-color="#641E3E"/></linearGradient></defs>'''
def bloom(x,y,r): return f'<circle cx="{x+6}" cy="{y+12}" r="{r*.8}" fill="#2a1a05" opacity=".25"/><use href="#s{random.randrange(3)}" transform="translate({x:.0f} {y:.0f}) rotate({random.randint(0,360)}) scale({r/100:.2f})"/>'
def leaf(x,y,a,s): return f'<g transform="translate({x:.0f} {y:.0f}) rotate({a:.0f}) scale({s})"><path d="{petal(190,75)}" fill="url(#leaf)"/><path d="M0 0L0 -165M0 -50L35 -90M0 -80L-35 -120" stroke="#b6cf86" stroke-width="3" fill="none" opacity=".6"/></g>'
b='<path d="M450 1120L40 360Q200 150 330 210Q450 40 590 200Q760 140 860 370Z" fill="url(#wrap)" opacity=".92"/>'
b+=''.join(leaf(450+math.cos(a)*260,430+math.sin(a)*220,math.degrees(a)+90,1.1) for a in [i*math.tau/15 for i in range(15)])
pts=[(450+math.cos(i*2.39996)*350*math.sqrt(i/36),430+math.sin(i*2.39996)*285*math.sqrt(i/36)) for i in range(36)]
b+=''.join(bloom(x,y,random.randint(78,98)) for x,y in sorted(pts,key=lambda p:p[1]))
for _ in range(260):
    a,d=random.uniform(0,math.tau),random.uniform(.75,1.12); b+=f'<circle cx="{450+math.cos(a)*370*d:.0f}" cy="{430+math.sin(a)*300*d:.0f}" r="{random.uniform(3,7):.1f}" fill="#FFF5ED"/>'
b+='<path d="M75 520Q260 700 470 690L520 1130Q450 1175 380 1130Z" fill="url(#wrap)"/><path d="M825 520Q650 720 400 700L380 1130Q450 1175 520 1130Z" fill="url(#wrap)"/><path d="M75 520Q260 700 470 690M825 520Q650 720 400 700L382 1125" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>'
b+='<g fill="url(#rib)"><path d="M450 900C330 790 240 860 280 930C320 985 400 930 450 900ZM450 900C570 790 660 860 620 930C580 985 500 930 450 900Z"/><path d="M435 910L340 1110L385 1090L410 1125L465 915ZM465 910L560 1110L515 1090L490 1125L435 915Z"/><ellipse cx="450" cy="902" rx="34" ry="28"/></g>'
def svg(w,h,body,vb=None): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb or f"0 0 {w} {h}"}">{body}</svg>'
def field(sky1,sky2,n):
    s=f'<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky1}"/><stop offset=".55" stop-color="{sky2}"/></linearGradient><radialGradient id="sun"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffc46b" stop-opacity="0"/></radialGradient><rect width="900" height="1600" fill="url(#k)"/><circle cx="640" cy="800" r="330" fill="url(#sun)"/><path d="M0 900Q450 840 900 910V1600H0Z" fill="#3d4a24"/>'
    for i in range(n):
        t=(i/n)**1.3; y=900+t*700; x=random.uniform(-40,940); s+=f'<path d="M{x:.0f} {y:.0f}v{40+t*200:.0f}" stroke="#4f6a2c" stroke-width="{2+t*12:.0f}"/>'+bloom(x,y,14+t*85)
    return svg(900,1600,defs+s)
art={'assets/images/bouquet.webp':(900,1200,svg(900,1200,defs+"<g transform=\"translate(23 30) scale(.95)\">"+b+"</g>")),
 'assets/images/backgrounds/sunfield.webp':(900,1600,field('#4a2352','#f2a477',170)),
 'assets/images/backgrounds/garden.webp':(900,1600,field('#21152E','#b25a7e',110))}
with sync_playwright() as p:
    g=p.chromium.launch().new_page()
    for f,(w,h,s) in art.items():
        g.set_viewport_size({'width':w,'height':h}); g.set_content('<body style="margin:0">'+s)
        Image.open(io.BytesIO(g.screenshot(omit_background=True))).save(f,quality=82)
open('assets/stickers/sunflower.svg','w').write(svg(200,200,defs+'<use href="#s0"/>','-105 -105 210 210'))
open('assets/stickers/petal.svg','w').write(svg(40,100,f'<path transform="translate(20 100)" d="{petal(100,22)}" fill="#ffc726"/>'))
