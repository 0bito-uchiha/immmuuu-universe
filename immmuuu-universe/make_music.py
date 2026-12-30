import math,wave,array
R=22050; beat=.75
chords=[(60,64,67,71),(57,60,64,67),(53,57,60,64),(55,59,62,65)]*2
tune=[76,74,72,71,69,72,74,79]
n=int(R*beat*4*len(chords)); buf=[0.0]*n
def note(m,t,amp,d=2.5):
    f=440*2**((m-69)/12); s=int(t*R)
    for i in range(int(d*R)):
        x=i/R; e=min(1,x/.01)*math.exp(-2*x)*min(1,(d-x)/.1)
        buf[(s+i)%n]+=amp*e*(math.sin(6.2832*f*x)+.3*math.sin(12.566*f*x))
for b,c in enumerate(chords):
    t=b*4*beat; note(c[0]-12,t,.5,3)
    for k,i in enumerate((0,1,2,3,2,1,2,1)): note(c[i],t+k*beat/2,.22)
    note(tune[b],t,.35,3)
p=max(map(abs,buf))
with wave.open('assets/music/our-little-waltz.wav','wb') as w:
    w.setparams((1,2,R,0,'NONE','')); w.writeframes(array.array('h',[int(v/p*24000) for v in buf]).tobytes())
