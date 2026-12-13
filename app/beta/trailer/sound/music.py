"""Ecou | FAIMA. Score only. 48k stereo float, no external samples.
Perform with NumPy, SciPy, ffmpeg on PATH. The note scheduler uses seconds on picture.
Reorchestrated with the custom procedural instruments of the FAIMA project.
Each section has its own internal tempo to hit the cuts. Dm9 → Am → A.
"""
from pathlib import Path
import math, re, subprocess, time
import numpy as np
from scipy import signal, ndimage
from scipy.io.wavfile import write
start=time.time()
R=np.random.default_rng(53106123)
sr=48000; B=1.; N=round(90*sr); tau=2*np.pi
sin=np.sin; exp=np.exp; root=np.sqrt
def hz(n):return 440*2**((n-69)/12)
def tim(d):return np.arange(int(d*sr),dtype=float)/sr
def sat(x):return np.clip(x,0,1)
def shape(t,a=.002,r=.04):return sat(t/a)*sat((t[-1]-t)/r)
def lerp(t,knots):return np.interp(t,*zip(*knots))
def note(x):return x*B
def filt(y,cut,mode='low',order=2):
 return signal.sosfilt(signal.butter(order,cut,mode,fs=sr,output='sos'),y,axis=0)
def air(t,l=60,h=17000):return filt(R.standard_normal(len(t)),[l,h],'bandpass')
def rms(y):return root((y**2).mean()+1e-16)
def stage():return np.zeros((N,2),'f')
drums=stage();sub=stage();warm=stage();mel=stage();pad=stage();wash=stage();room=stage();tail=stage();echo=stage()
def put(bus,q,y,g,p=0,hall=0,dly=0,early=0):
 i=round(q*B*sr);a=max(i,0);b=min(i+len(y),N)
 if b<=a:return
 t=y[a-i:b-i]
 z=g*(t if t.ndim==2 else t[:,None]*root([1-p,1+p]))
 bus[a:b]+=z
 if hall:tail[a:b]+=z*hall
 if early:room[a:b]+=z*early
 if dly:echo[a:b]+=z*dly
kicks=[]
def kick(q,v=1,large=0):
 t=tim(.57); k=48-large*1.5
 phi=tau*(k*t+2.42*(1-exp(-31*t))+1.68*(1-exp(-171*t)))
 body=(sin(phi)+.245*sin(2*phi)*exp(-25*t)+.06*sin(3*phi+.51))*exp(-7.3*t)
 top= .63*air(t,1100,9700)*exp(-272*t)+.34*sin(tau*(920*t+1-exp(-290*t)))*exp(-188*t)
 out=(np.tanh(1.63*body)+top)*shape(t,.00044,.04)
 put(drums,q,out,.637*v,early=.083)
 kicks.append((q,v))
def tom(q,m,g,p=0,close=False):
 t=tim(.83 if close else 1.14); f=hz(m)
 phase=tau*(t*f+1.53*(1-exp(-49*t))+.55*(1-exp(-177*t)))
 y=0
 for h,v,k in [(1,.95,6),(1.54,.56,10),(2.12,.34,15),(3.06,.25,20),(4.89,.16,39)]:
  y+=sin(h*phase+R.uniform(-.72,.72))*v*exp(-k*t*(1.55 if close else 1.08))
 y+=air(t,420,7300)*.59*exp(-104*t)
 put(drums,q,np.tanh(1.18*y)*shape(t,.00065,.08),.33*g,p,.071 if close else .28,early=.24)
def snare(q,g=1,big=1):
 t=tim(.52)
 thwack=sin(tau*(195*t+.73*(1-exp(-55*t))))*exp(-22*t)+.31*sin(tau*299*t)*exp(-21*t)
 sn=air(t,1020,12400)*exp(-17*t)+air(t,1300,3600)*exp(-6*t)*.26
 put(drums,q,(thwack+.66*sn)*shape(t,.00052,.085),.341*g,0,.24*big,early=.44)
 for j,offset in enumerate([-.013,.003,.013,.024]):
  clap=air(t,760,4950)*(.46*exp(-21*t)+sum(exp(-((t-.003-k*.0074)/.0025)**2) for k in range(3)))
  put(drums,q+offset/B,clap*shape(t,.00052,.1),.105*g,[-.5,.51,.73,-.84][j],.22*big,early=.33)
def hat(q,g,p,d=.081):
 t=tim(d)
 r=air(t,6280,17200)
 tone=sum(sin(tau*t*h)*sin(tau*t*h2) for h,h2 in [(8727,3621),(7137,1471),(4112,7264)])
 put(drums,q,(r+.19*tone)*shape(t,.00043,.012)*exp(-4.3*t/d),.122*g,p,.085)
def shaker(q,g,p):
 t=tim(.116);w=air(t,4290,14300)
 env=sum(exp(-((t-R.uniform(.003,.052))/.006)**2) for i in range(9))
 put(drums,q,w*env*shape(t,.012,.02),.014*g,p,.1)
def crash(q,g=.8):
 t=tim(2.45)
 for p in [-.79,.79]:
  y=air(t,2950,15500)*exp(-2.31*t)+.48*air(t,8950,18820)*exp(-1.72*t)
  y+=air(t,820,5100)*exp(-5.4*t)*.52
  put(wash,q,y*shape(t,.0022,.21),.056*g,p,.38)
def rise(q,d,g,base=45,octs=1):
 t=tim(d*B);x=t/t[-1]
 for side in (-1,1):
  a=np.cumsum(hz(base+.18*side+12*octs*x**1.95))/sr
  y=(sin(tau*a)+.63*sin(tau*2.005*a)+.39*sin(tau*4*a))*.69
  y+=air(t,3400,13300)*.51+air(t,580,6300)*.74
  y=filt(y,118,'high')
  put(wash,q-d,y*x**2.1*shape(t,.12,.038)*(.85+.15*sin(tau*(2*x+6*x**3))),.092*g,side*.73,.16)
def bass(q,m,d,g=1,glide=0):
 t=tim(d*B+.047);x=t/t[-1]
 a=tau*(t*hz(m)+.153*(1-exp(-85*t))+(hz(m+glide)-hz(m))*.065*sat((t-t[-1]+.13)/.13)**2)
 y=sin(a)+.32*sin(2*a+.13)+.245*sin(3*a+.18)+.164*sin(4*a+.24)*exp(-2.5*t)
 y+=.24*sin(2.01*a+.1)*exp(-15*t)
 amp=(.78+.22*exp(-4*t))*shape(t,.006,.058)
 put(sub,q,.86*np.tanh(1.43*y)*amp,.365*g)
# Instrument rack. Independent, deterministic articulations on each stroke.
def late(width=.012):return R.uniform(-width,width)
def tune(y,f,Q=4):
 b,a=signal.iirpeak(f,Q,fs=sr)
 return signal.lfilter(b,a,y)
def clap(q,v=1,n=9):
 for i in range(n):
  t=tim(.23)
  x=air(t,365,11900);z=.52*x+.94*tune(x,1750+late(480),2.6)+.64*tune(x,950+late(135),2.1)
  env=exp(-t*R.uniform(32,48))+.49*exp(-((t-.027)/.008)**2)
  put(drums,q+late(.032),z*env*shape(t,.0013,.07),.13*v/root(n/2),late(.98),.59,early=.82)
def stomp(q,g=1):
 t=tim(.83)
 for i in range(5):
  body=R.uniform(68,99)
  y=air(t,100,1520)*exp(-29*t)*.89+sin(tau*(body*t+.53*(1-exp(-79*t))))*exp(-16*t)
  put(drums,q+late(.023),y*shape(t,.0016,.18),.097*g,late(.83),.54,early=.72)
def ivories(q,m,g=.8,p=0,length=2.19,vel=.6):
 # Individual damped modes of a piano string with coupled unisons.
 f=hz(m);t=tim(length);y=0
 inharm=.000092*(1+.013*max(m-50,0)**1.37)
 a=tau*(f*t+.016*(1-exp(-90*t)))
 for i in range(1,16 if m<70 else 11):
  if i*f>16400:break
  strength=[1,.72,.44,.255,.18,.118,.074,.042,.062,.047,.034,.027,.02,.018,.011][i-1]
  strength*=R.uniform(.91,1.08)*exp(-.31*(1-vel)*(i-1))
  harm=i*root(1+inharm*i*i)
  k=.77+.49*i+.0064*i*i+.25*max(0,m-60)/16
  z=a*harm
  part=sin(z+.16*vel)+.56*sin(z*1.00116+.41)+.29*sin(z*.9987+.12)
  y+=strength*part*(.72*exp(-k*t)+.28*exp(-.39*k*t))*sat(t/(.0019+.00086*i))
 h=air(t,140,3470)
 y+=vel*(.67*h+.91*tune(h,510,4))*exp(-135*t)
 y=filt(y,1760+vel*5360)
 put(mel,q,y*shape(t,.0037,.131),.064*g,p,.68,.14,early=.39)
def violin(q,notes,d,g=1,stacc=False,light=.8):
 t=tim(B*d+(.054 if stacc else .231));ypos=t/t[-1]
 for side in (-1,1):
  y=0
  for n in notes:
   for _ in range(2 if stacc else 4):
    f=hz(n+late(.107));vib=R.uniform(4.5,6.51)
    a=f*t+R.random()+.047*sin(tau*vib*t+late(2.4))*sat(t/.243)
    a+=.021*sin(tau*2.34*t+late(2.3))+.008*sin(41*t+late(.93))
    a+=late(.15)*exp(-45*t)
    y+=2*(a%1)-1
  y/=root(len(notes))
  y+=.22*tune(y,511,2.7)+.27*tune(y,771,2.7)+.21*tune(y,2460,2.3)
  y+=air(t,1320,8670)*(.024+.094*exp(-52*t))
  env=shape(t,.013 if stacc else min(.23,d*.137),.063 if stacc else .24)
  env*=exp(-5.41*t) if stacc else .55+.38*sin(np.pi*ypos*.65)**2+.14*exp(-12*t)
  y=.59*filt(y,860+458*light)+(.121+.38*light)*filt(y,1370+3970*light)
  put(warm if stacc else pad,q+late(.011),y*env,.078*g,side*.73,.49,early=.26)
def brass(q,n,d,g,p=0):
 t=tim(B*d+.18);x=t/t[-1];y=0
 for det in [1.0043,1,.9957]:
  a=tau*(t*det*hz(n)-.52*(1-exp(-52*t))+.046*sin(t*26+late(1.7))*sat(t/.33)+late(.078))
  y+=np.tanh(1.39*(sin(a)+.9*sin(2*a+.13)+.67*sin(3*a+.26)+.45*sin(4*a+.24)+.38*sin(5*a)+.34*sin(6*a+.137)+.265*sin(8*a+.41)))
 z=.67*filt(y,1220)+filt(y,3790)*(.29+.29*exp(-5*t))
 z+=(.12*air(t,733,6017))*exp(-58*t)
 env=shape(t,.022,.18)*(.74+.29*exp(-3*t)+.21*x)
 put(warm,q,z*env,.085*g,p,.46,early=.33)
def vowel(q,notes,d,g,hi=.87):
 # Four sections sing a rounded "o" which opens to "ah" at full pressure.
 t=tim(d*B+.18);x=t/t[-1];env=shape(t,.073,.19)*(.84+.17*sin(np.pi*x))
 for side in (-1,1):
  y=0
  for m in notes:
   for _ in range(4):
    a=hz(m+late(.14))*t+R.random()
    a+=.043*sin(t*R.uniform(26,35)+late(3))+.082*sin(t*R.uniform(6,11))+.19*exp(-34*t)
    y+=(a%1)-.5
  y+=.039*air(t,2590,7600)
  low=tune(y,486+late(28),5)+.78*tune(y,874+late(44),7)
  opened=tune(y,817+late(29),6)+.76*tune(y,1190+late(52),7)
  edge=.37*tune(y,2790+late(97),11)+.21*tune(y,3650,9)+.139*filt(y,625)
  u=sat(.09+hi*.97*sat(t/.24))
  z=u*opened+(1-u)*low+edge
  put(pad,q,z/rms(z)*env,.072*g,side*.73,.76,.03,early=.29)
# Track-specific instruments. Synthesised brass horn and bass stack, two
# distorted guitars into damped cabinets, dry musicbox and crowds in tiers.
def wall(q,m,d,g,pitch=0):
 t=tim(d+.27);x=t/d
 for side in (-1,1):
  y=0
  for i,tone in enumerate([m,m,m+12,m+7]):
   a=t*hz(tone+late(.049)+side*.08)+R.random()-.58*exp(-19*t)+.019*sin(t*16+side)
   a+=.06*sin(t*39+side)*exp(-9*t)+pitch*sat(x)**2
   s=2*(a%1)-1
   y+=(s-.36*(2*((a+.21)%1)-1))*(1-i*.11)
  y=np.tanh(y*.92+filt(y,411)*.58)
  y+=.31*tune(y,344,2)+.18*tune(y,1520,1.9)
  y=filt(filt(y,76,'high'),2640)
  env=shape(t,.024,.32)*(.88+.32*exp(-7*t))
  env*=1-.09*sin(13*t+side)
  put(warm,q,y*env,.159*g,side*.95,.41,early=.37)
def bell(q,m,g,p=0,reverse=False):
 t=tim(1.46);f=hz(m)
 y=sum(v*sin(tau*f*h*t+late(.28))*exp(-k*t) for h,k,v in [(1,3,1),(.998,3.8,.65),(2.003,7,.37),(3.001,11,.17),(4.13,15,.07),(6.24,21,.07),(7.98,33,.06)])
 y+=.23*air(t,1340,8270)*exp(-178*t)
 y*=shape(t,.0013,.2)
 if reverse:y=y[::-1];q-=t[-1]
 put(mel,q,y,.068*g,p,.81,.41,.19)
def audience(q,d,g=1):
 t=tim(d)
 for side in (-1,1):
  # Narrow resonances above a broad mixed bed, asynchronous cells
  a=air(t,360,6000)
  a=(.33*a+1.23*tune(a,674,2)+1.19*tune(a,1130,3.4)+.47*tune(a,1800,3.3)+.26*tune(a,2770,5))
  for i in range(round(21*d)):
   w=tim(R.uniform(.21,1.46))
   j=int(R.uniform(0,d-.1)*sr)
   fo=R.uniform(349,816)
   k=fo*w-2.6*exp(-11*w)-late(34)*w*w+.13*sin(w*R.uniform(12,21)+late(3))
   k-=7*exp(-5*w)
   z=(sin(tau*k)+.47*sin(tau*2*k)+.19*sin(tau*3*k))*shape(w,.16,.28)
   a[j:j+len(z)]+=.15*z[:len(a[j:j+len(z)])]
  env=shape(t,.094,min(d*.51,2.1))*(.36+.73*exp(-.51*t))
  put(wash,q,a*env,.132*g,side*.93,.52)
def slam(q,m=33,g=1,d=1.44):
 kick(q,1.13*g,1);stomp(q,g);crash(q,1.16*g)
 tom(q-.01,37,g*1.35,-.3);tom(q+.024,42,1.12*g,.47)
 t=tim(d);p=tau*(t*hz(m)+3*(1-exp(-27*t))-.73*t*t)
 y=np.tanh(1.4*sin(p)+.33*sin(p*2)+.32*sin(p*3))
 y+=air(t,84,1750)*1.13*exp(-7.74*t)
 put(sub,q,y*shape(t,.0011,.36)*exp(-1.73*t),.41*g,hall=.14)
def throb(q,g):
 t=tim(.68)
 for i in (0,1):
  y=sin(tau*(54*t+1.28*(1-exp(-28*t))))*exp(-14*t)
  y+=filt(air(t,210,1770),650)*exp(-17*t)
  put(drums,q+i*.157,y*shape(t,.011,.11),g*(.57-i*.32),0,.39)
def tick(q,g,p):
 t=tim(.18)
 y=air(t,1240,12630)+.57*sin(tau*833*t)+.11*sin(tau*1872*t)
 put(drums,q,y*exp(-96*t)*shape(t,.00054,.05),.215*g,p,.64,.14)
def skid(q,d,g):
 t=tim(d);x=t/d
 for side in [1,-1]:
  y=air(t,780,15700)*.42+air(t,380,2730)
  y+=sin(tau*(76*t+71*t*x*x+side*.36*t))*.38
  put(wash,q-d,y*x**3*shape(t,.06,.008),.19*g,.77*side,.36)
def rally(q,d,g):
 t=tim(d+.064);x=t/d
 for side in (-1,1):
  a=(.711*air(t,370,3100)+.261*air(t,2900,12300))*(.71+.28*sin(51*x*x))
  for j in range(3):
   pitch=40+j*12+.11*side+19.16*x**1.5
   phi=np.cumsum(hz(pitch))/sr
   a+=.29*sin(tau*phi)+.108*(2*(phi%1)-1)
  put(wash,q-d,a*x**1.52*shape(t,.08,.102),.181*g,.63*side,.21)
 for j in range(32):
  if j<12 and j%4 or j<24 and j%2:continue
  t=q-d+d*j/32
  if j%2==0:tom(t,37+round(j*.48),(.34+j*.021)*g,.69*sin(j),True)
  snare(t+late(.003),(.16+.51*(j/32)**2)*g,.39)
  if j>27:snare(t+d/64,.39*g,.21)
# Harmonic compass. The same open fifth A-E answers the opening question
# three times, moving above different bass notes, finally in major.
dm=(26,[50,57,60,65,69]); bb=(34,[50,53,58,62,69])
am=(33,[48,52,57,60,64]); f=(29,[48,53,57,60,67]); g=(31,[50,55,59,62,69])
e7=(28,[50,52,56,59,64]); es=(28,[52,57,59,64,69])
a=(33,[52,57,61,64,69]); d=(26,[50,57,61,66,69]); fs=(30,[49,54,57,61,68])
bm=(35,[50,54,59,62,69]); e=(28,[47,52,56,59,64])
def section(q,ch,d,g=.73,c=.0,light=.72):
 n,v=ch
 violin(q,v,d,g,False,light)
 if c:vowel(q,[v[0],v[2],v[3]],d,c,.91*light)
def stroke(q,ch,b,g=.67):
 n,v=ch
 for j in range(8):
  p=q+j*b*.5+late(.007)
  m=[v[0]-12,v[1],v[3]] if j%2==0 else [v[0],v[2],v[4]]
  violin(p,m,b*.43,g*[1,.48,.84,.64,.91,.59,.79,.51][j],True,1.05)
def cycle(q,ch,b,v=.89,fast=False):
 n,m=ch
 for j in range(16):
  t=q+b*j/4
  if j in ([0,4,8,12] if fast else [0,6,11,14]):kick(t,v*(1 if not j else .86))
  if j in ([4,12] if fast else [8]):
   snare(t,v,1.14);clap(t+.011,v*.85)
  if not j%2:
   hat(t+late(.01),.68*v,-.47 if j%4 else .37,.185 if j%4 else .072)
  else:shaker(t+.012,.72*v,.55*sin(6.7*j))
 for pos,up,dur in [(0,0,1.22),(1.5,0,.39),(1.86,12,.37),(2.53,7,.37),(2.97,0,.66),(3.77,12,.22)]:
  bass(q+pos*b,n+up,dur*b,v*(.66 if up else 1))
def sequence(q,ch,b,v=.8):
 _,m=ch
 for i,j in enumerate([0,2,4,1,3,2,4,3]):
  p=(-1)**i*(.18+(i/14))
  bell(q+b*i/2+late(.008),m[j]+(12 if i%2 else 0),v*(.97 if i%3==0 else .53),p)
def edge(q,m,d,g):
 # A slightly unstable lead, retriggered in each ear as the note bends up.
 t=tim(d+.103)
 for side in (-1,1):
  a=t*hz(m+side*.046)+.078*sin(34*t)*sat(t/.38)+.46*exp(-34*t)
  a+=.039*sin(9*t+side)
  z=(a%1)-.5
  z+=.58*((a*1.0031+.14)%1)-.29
  z+=.44*((a*.995-.39)%1)-.22
  z=(z-.31*sin(tau*a))*.81
  z+=.12*air(t,1900,8700)*exp(-25*t)
  z=.59*filt(z,1740)+.59*filt(z,4300)+.22*tune(z,2280,2.4)
  put(mel,q+late(.007),z*shape(t,.032,.123),g*.139,.81*side,.61,.26,.27)
def call(q,melody,b,v=1,plenum=0):
 for i,(pos,n,dur) in enumerate(melody):
  p=q+pos*b
  ivories(p,n,.87*v,.29*sin(5*i),min(2.1,dur*b+1.12),.65)
  bell(p+.006,n+12,.49*v,-.33*sin(8*i))
  if plenum:
   edge(p,n,dur*b,.96*v*plenum)
   vowel(p,[n-12,n],dur*b,.79*v*plenum,1.1)
   violin(p+.012,[n],dur*b,.87*v*plenum,False,1.13)
   brass(p,n-12,dur*b,.77*v*plenum,(-1)**i*.19)
def choir(q,ch,b,v=1):
 n,m=ch
 section(q,ch,4*b,v*1.04,v,1.04)
 violin(q,[m[1]+12,m[3]+12],b*3.93,.79*v,False,.91)
 wall(q,n+12,b*3.89,v)
 brass(q,n+12,b*3.12,v*1.24,-.56)
 brass(q+.017,n+19,b*2.83,v,.55)
 brass(q+.032,m[3],b*1.89,.59*v,.15)
 stroke(q,ch,b,.81*v)
def taiko(q,b,v=1):
 for j,(at,m,g) in enumerate([(0,38,1.28),(.78,49,.66),(1,42,.81),(1.75,47,.87),(2,36,1.15),(2.78,44,.69),(3,47,.71),(3.47,44,.89),(3.76,41,.71)]):
  tom(q+b*at+late(.009),m,v*g,.68*sin(j*4.77),True)
 for j in [0,2]:stomp(q+b*j,1.08*v);kick(q+b*j,1.07*v)
 snare(q+b*2,v);clap(q+b*2,v)
H=[(0,69,.65),(.75,76,1.61),(2.5,73,.42),(3,71,.45),(3.52,69,.36)]
J=[(0,66,.68),(.78,69,.57),(1.51,73,1.16),(2.98,76,.8)]
K=[(0,74,.64),(.73,73,.7),(1.53,71,1.39),(3,68,.79)]
# One. A second suspended. Keep the low notes almost tactile.
throb(.044,1.19);tick(.071,1.23,-.27)
bell(.164,69,.96,.29);bell(.392,76,.59,-.34)
bass(.052,26,1.57,.57);violin(.25,[50,57,64,65],1.61,.48,False,.16)
for j,pos in enumerate([.934,1.722,2.369,2.872,3.246,3.51,3.69]):
 tick(pos,1.08+j*.06,(-1)**j*.59)
 if j<4:throb(pos,.84+j*.14)
wall(1.565,38,1.52,.62,-3);vowel(1.52,[50,57,64],1.64,.52,.33)
ivories(1.679,38,1.09,-.18,2.1,.38)
skid(3.783,1.62,1.44);rise(3.774,1.69,.75,45,1.81)
slam(3.837,33,.86,.92);brass(3.85,45,.69,1.19,-.29);brass(3.884,52,.71,.85,.39)
bell(5.202,76,.91,-.6,True);bell(5.162,69,.69,.37,True)
skid(5.16,.54,.73)
# Two. The brief opens. Four bars at 100 BPM morph into the refrain.
for j,ch in enumerate([am,f,dm,e7]):
 q=5.20+2.4*j;b=.60
 section(q,ch,2.38,.66,.23 if j<2 else .47)
 sequence(q,ch,b,.61)
 if j==0:
  kick(q,.88);bass(q,33,1.26,.89);bass(q+1.51,40,.27,.68);snare(q+1.2,.72)
  call(q,[(0,69,.64),(.78,76,1.18),(2.5,72,.72),(3.21,71,.52)],b,.99)
 else:cycle(q,ch,b,.88,j>=2)
 if j>=1:stroke(q,ch,b,.81)
 if j==1:call(q,[(0,69,1.4),(1.5,67,.71),(2.52,64,.85)],b,.81)
 if j>=2:
  brass(q,ch[0]+12,1.51,.87,-.39)
  crash(q,.64);stomp(q,.93)
  call(q,[(0,69,.74),(.79,76,1.12),(2.49,77,.61),(3.23,76,.59)] if j==2 else K,b,.84,.57)
rally(14.634,2.47,.84);skid(14.722,.79,.93)
# Four artist singles take the entire stage from here to 20.05.
print('brief',time.time()-start,flush=True)
# Three. Audience answers. The instruments cut to a single stopped clock.
for j,ch in enumerate([am,f]):
 q=20.052+1.933*j;b=1.933/4
 section(q,ch,1.9,.76,.49);cycle(q,ch,b,.91,True)
 stroke(q,ch,b,.73);sequence(q,ch,b,.62)
 if j==0:
  call(q,[(0,69,.65),(.75,76,1.23),(2.35,72,.72),(3.16,71,.52)],b,.99,.73)
  crash(q,.87);audience(q,2.4,.51)
 else:call(q,[(0,69,.75),(.74,67,.63),(1.54,64,.77),(2.76,60,.93)],b,.93)
skid(23.621,.63,1.29)
tick(23.881,1.32,-.27);ivories(23.89,47,1.17,-.18,1.67,.43)
ivories(23.93,65,.79,.34,1.74,.51)
tick(24.547,1.12,.41);skid(25.141,.51,.89)
slam(25.172,28,.98,1.34);wall(25.182,40,1.14,.91,-2)
brass(25.177,44,.96,.91,.38);brass(25.192,52,.84,.83,-.47)
rally(26.77,1.56,.74)
# Four. Solutions on an insistent string figure. A foot falls on each stamp.
for j,ch in enumerate([dm,bb,f,g,am,es]):
 q=26.89+j*1.98;b=.495
 section(q,ch,b*3.93,.74,.28+j*.054)
 sequence(q,ch,b,.55);stroke(q,ch,b,.88)
 cycle(q,ch,b,.84,j in [1,3,4])
 if j in [0,2,4]:crash(q,.84);stomp(q,.94)
 if j<3:
  brass(q,ch[0]+12,1.07,.83,.44 if j==1 else -.4)
  ivories(q,ch[1][2],.91,.27,1.29,.68)
  ivories(q+b*1.53,ch[1][4],.82,-.26,1.34,.66)
  ivories(q+b*3.06,ch[1][3],.61,.39,.86,.49)
 elif j==3:
  call(q,[(0,67,.72),(.78,74,1.34),(2.54,71,.39),(3,69,.39),(3.5,67,.32)],b,.93,.69)
 elif j==4:
  call(q,[(0,69,.64),(.76,72,.67),(1.47,76,1.58),(3.2,79,.62)],b,.92,.79)
 else:call(q,[(0,81,1.47),(1.51,76,.73),(2.54,71,1.22)],b,.94,.71)
for i,n in enumerate([38,43,47,50]):
 q=36.62+.359*i
 tom(q,n,1.04,-.65+.46*i,True);clap(q,.77);stomp(q,.73)
skid(38.759,1.37,1.13)
# Five. Voices enter over accelerating double-time drums.
for j,ch in enumerate([am,f,e7]):
 q=38.77+j*1.87;b=1.87/4
 section(q,ch,b*4,.94,.63+j*.14,1.12)
 cycle(q,ch,b,.87,True);taiko(q,b,.73);stroke(q,ch,b,.93)
 if not j:crash(q,1.11)
 for k in range(4):
  brass(q+b*k,ch[0]+12,b*.78,.88,(-1)**k*.41)
  if k%2==0:brass(q+b*k+.025,ch[0]+19,b*.69,.69,(-1)**(k//2)*.34)
 for k in range(16):
  bell(q+k*b/4,ch[1][[0,3,2,4,1,4,2,3][k%8]]+(12 if k%3 else 0),.44,(-1)**k*.63)
 for k in range(2):
  violin(q+b*2*k,[ch[1][4]+12,ch[1][2]+12],b*1.96,.79,False,1.14)
rally(44.345,3.54,1.12);rise(44.34,2.43,.69,63,1.58)
skid(44.331,1.38,1.49)
print('duel',time.time()-start,flush=True)
# Six. The turnaround. A full major chord at the first audible frame.
q=45.865;b=.72875
slam(q,33,1.09);audience(q,4.35,1.67)
choir(q,a,b,1.04);taiko(q,b,.92)
bass(q,33,b*2.39,1.1);bass(q+b*2.47,33,b*1.4,.91)
call(q,H,b,1.06,1.23)
for j in range(4):hat(q+b*(j+.48),.82,.48*sin(6.7*j),.31)
skid(48.76,1.14,.67)
# Seven. Transition to a tighter electronic house rhythm. Plucked echoes
# answer the two questions; chorus returns for the second contract.
for j,ch in enumerate([fs,d,a,e,bm,d,e]):
 q=48.78+1.88*j;b=.47
 section(q,ch,1.84,.77,.34+.21*(j>3),.82)
 cycle(q,ch,b,.95,True);sequence(q,ch,b,.73)
 stroke(q,ch,b,.75)
 if j in [0,2,5]:
  crash(q,.84);stomp(q,.86);brass(q,ch[0]+12,1.24,.82,-.39)
 if j%2==0:
  call(q,[J,H,J,K][j//2],b,.87,.41 if j<3 else .69)
 else:
  for i,m in enumerate([ch[1][1],ch[1][3],ch[1][4],ch[1][3]]):
   ivories(q+b*i,m+12,.64,.41*sin(i*3.7),1.01,.67)
 if j==5:audience(q,2.25,.62)
skid(61.86,.94,1.02)
# Eight. A breath to read the numbers, then the footsteps return.
for j,ch in enumerate([fs,d,bm,e]):
 q=61.946+1.545*j;b=1.545/4
 section(q,ch,1.49,.56,.14,.33)
 bass(q,ch[0],.92,.67);kick(q,.74);snare(q+.772,.62,.49)
 if j>=2:
  kick(q+1.136,.57);clap(q+.782,.64)
  for k in range(4):hat(q+b*(k+.47),.59,.48*sin(k*7.7))
 for i,k in enumerate([1,4,3,2]):
  ivories(q+b*i,ch[1][k],.89 if not i else .56,(-1)**i*.26,1.87,.35)
 if j in [0,2]:bell(q+.051,ch[1][3]+12,.78,.26)
skid(68.08,.97,.94)
for j,ch in enumerate([a,d,e]):
 q=68.126+1.97*j;b=1.97/4
 section(q,ch,1.96,.77,.41)
 cycle(q,ch,b,.96,True);stroke(q,ch,b,.79)
 call(q,[H,J,K][j],b,.89,.54)
 if j==0:crash(q,.86)
 if j>0:brass(q,ch[0]+12,b*1.61,.88,-.43)
skid(73.874,.71,1.03)
# Nine. Twelve months in two measures. Cobalt shadow to a gold wash.
q=74.04
slam(q,30,.85,1.32);bass(q,30,1.86,.94)
ivories(q,42,1.19,-.32,2.46,.52);ivories(q+.04,61,.96,.23,2.46,.47)
section(q,fs,2.18,.92,.69,.58)
call(q,[(0,69,.74),(.79,76,1.57),(2.52,73,.72),(3.31,76,.64)],.542,.91)
for j in range(4):
 t=q+j*.545
 tom(t,38+j*2,.73+j*.14,-.47);tom(t+.342,45+j*2,.67+j*.12,.59)
 if j%2==0:stomp(t,.97)
q=76.226;b=.559
section(q,e,2.18,1.09,.92,.94);bass(q,28,2.13,.97)
stroke(q,e,b,.98);brass(q,40,1.87,1.13,-.41);brass(q+.011,47,1.77,.91,.39)
call(q,[(0,68,.65),(.69,71,.68),(1.46,76,.59),(2.24,80,.75),(3,83,.93)],b,.94,.83)
rally(78.523,2.52,1.17);rise(78.43,2.23,.84,52,1.66);skid(78.5,.87,1.37)
# Ten. A thousand voices, the same opening question, now a victory chant.
q=78.888;b=.5
slam(q,33,1.16);audience(q,7.23,1.81)
for j,ch in enumerate([a,d,e]):
 p=q+j*4*b
 choir(p,ch,b,1.09);taiko(p,b,1.03)
 bass(p,ch[0],b*2.69,1.09);bass(p+b*2.76,ch[0],b*1.02,.91)
 if j:crash(p,1.03);snare(p+.01,.89)
 if j==0:call(p,[(0,81,1.62),(1.73,76,.67),(2.54,73,.49),(3,71,.44),(3.57,69,.39)],b,1.16,1.26)
 if j==1:call(p,[(0,74,.77),(.78,78,1.35),(2.29,81,1.14),(3.5,78,.4)],b,1.12,1.21)
 if j==2:call(p,[(0,76,1.23),(1.47,80,.61),(2.21,83,1.44)],b,1.18,1.25)
 for k in range(8):
  hat(p+b*k/2,.84 if k%2 else .48,(-1)**k*.49,.22)
  bell(p+b*k/2,ch[1][[0,2,4,3][k%4]]+12,.47,(-1)**k*.69)
skid(84.84,1.43,1.19)
for k in range(7):snare(84.068+k*.109,.33+k*.083,.66)
# Logo. The orchestral hit collapses into the two exposed notes of the intro.
q=84.888
slam(q,33,.93);section(q,a,1.96,.97,.76)
brass(q,45,1.46,.96,-.41);brass(q+.02,52,1.29,.84,.43)
bass(q,33,1.94,.97);wall(q,45,1.11,.67)
call(q,H,.56,1.14)
bell(87.119,81,.98,.14);ivories(87.109,69,.76,-.28,1.09,.49)
print('logo',time.time()-start,flush=True)
# Large drums with filtered stick noise, bass string rattle and short
# parallel overdrive. Gestures are in direct response to the edit.
def iron(q,m,g,p=0):
 t=tim(.56)
 f=hz(m)
 phase=tau*(f*t+1.6*(1-exp(-34*t))+.37*(1-exp(-185*t)))
 y=sin(phase)*exp(-9*t)+.71*sin(1.63*phase)*exp(-18*t)
 y+=.44*sin(2.36*phase+.69)*exp(-14*t)+.37*sin(5.4*phase)*exp(-34*t)
 y+=1.36*air(t,490,7360)*exp(-129*t)+1.2*air(t,60,1060)*exp(-15*t)
 y=np.tanh(y*2.35)
 put(drums,q,y*shape(t,.00044,.096),.179*g,p,.46,early=.48)
for j,pos in enumerate([3.837,5.201,7.595,10,12.4,20.05,25.17,26.89,30.85,34.81,38.77,40.64,42.51,45.865,48.78,52.54,58.18,68.12,74.04,76.22,78.888,80.888,82.888,84.888]):
 iron(pos,38,1.14,-.38)
 iron(pos+.018,43,.93,.62)
for j,(q,b,count) in enumerate([(7.6,.6,3),(20.052,.48325,2),(26.89,.495,6),(38.77,.4675,3),(45.865,.72875,1),(48.78,.47,7),(68.126,.4925,3),(74.04,.544,2),(78.888,.5,3)]):
 for k in range(count):
  p=q+4*k*b
  for i,t in enumerate([.76,1.51,2,2.78,3.54]):
   if j in [1,2,5,6] and i in [0,3]:continue
   if i==4 and not k%2:continue
   iron(p+t*b+late(.009),[48,40,43,46,41][i],[.61,.78,1.03,.86,.92][i]*(1.04 if j in [3,4,7,8] else .63),(-1)**i*.61)
  if j not in [3,4,7,8]:
   for i in [1,3]:
    clap(p+i*b+.007,.73)
for q in (44.27,78.43,84.77):
 for j in range(9):
  iron(q-.67+j*.073,39+j,(.37+.072*j),-.77+j*.19)
for q,m in [(0.113,69),(0.447,76),(87.095,81)]:
 bell(q,m,.69,.39 if m==69 else -.43)
def reverb(send,d,pre,bright):
 t=tim(d)
 out=stage()
 for i in [0,1]:
  ir=air(t,240,bright)*exp(-6*t/d)*sat(t/(.011*d))
  ir*=.97/np.linalg.norm(ir)
  o=int(sr*pre)
  out[o:,i]=signal.oaconvolve(.73*send[:,i]+.27*send[:,1-i],ir)[:N-o]
 return out
hall=reverb(tail,3.27,.048,5650)
bounce=reverb(room,.43,.009,8500)
delays=stage()
delay=filt(echo,[360,4900],'bandpass')
for i in [1,2,3,4]:
 k=round(i*.386*B*sr)
 delays[k:,i%2]+=delay[:N-k].mean(axis=1)*(.41**(i-1))
pump=np.ones(N)
for q,v in kicks:
 t=tim(.345);j=round(q*B*sr)
 pump[j:j+len(t)]*=1-v*.65*exp(-11.1*t)*sat(t/.003)
print('Bus RMS and peaks',flush=True)
for nm in ['drums','sub','warm','mel','pad','wash','hall','bounce','delays']:
 y=locals()[nm];print(nm,rms(y),np.abs(y).max(),flush=True)
space=hall*.49+bounce*.56+delays*.61
music=sub*pump[:,None]+(warm*.98+mel*1.04+pad*1.01+space)*(.46+.54*pump[:,None])+wash*.98+drums
music=filt(music,30,'high')
x=np.arange(N)/sr

gain=lerp(x,[(0,1.16),(3.79,1.03),(4.48,1),(5.07,.58),(5.185,.94),(9,.98),(12,1.05),(14.6,1.01),(14.79,0),(20.05,0),(20.056,1),(23.43,1),(23.775,.054),(23.836,.08),(23.873,1.16),(25.13,.87),(25.174,1.13),(26.53,1.01),(26.86,.63),(26.89,1),(38.7,1),(41,1.02),(44.25,1.12),(44.37,0),(45.865,0),(45.868,1.21),(46.57,.96),(48.57,.99),(52,1),(61.68,1),(61.91,.13),(61.946,1),(68.08,1.02),(73.75,1),(74,.12),(74.034,1.01),(76.19,.97),(78.35,1.12),(78.62,.023),(78.884,.003),(78.891,1.25),(79.73,1.09),(82,1.04),(84.79,1.1),(84.886,1.22),(85.03,1.11),(86.13,.93),(87.44,.75),(88.15,0)])
y=music*gain[:,None]
def guard(samples):
 v=np.tanh(.98*samples)
 env=ndimage.maximum_filter1d(np.abs(v).max(axis=1),size=1601)
 limit=ndimage.uniform_filter1d(np.minimum(.801/np.maximum(env,.001),1),size=614)
 return v*limit[:,None]
def integrated(samples):
 p=subprocess.run(['ffmpeg','-hide_banner','-nostats','-f','f32le','-ac','2','-ar',str(sr),'-i','pipe:0','-af','ebur128=peak=true','-f','null','-'],input=samples.astype('f').tobytes(),stderr=subprocess.PIPE,check=True)
 info=p.stderr.decode().split('Summary:')[-1]
 print(info[:425],flush=True)
 return float(re.search(r'I:\s+(-?[0-9.]+) LUFS',info)[1])
adj=.55
for j in range(3):
 out=guard(y*adj)
 out[round(88.15*sr):]=0
 measured=integrated(out)
 if abs(measured+14.5)<.2:break
 adj*=10**((-14.5-measured)/18)
assert not np.any(out[round(sr*44.37):round(sr*45.865)]) and not np.any(out[round(88.15*sr):])
write(Path(__file__).with_name('music.wav'),sr,out.astype('f'))
print('Done',adj,time.time()-start,flush=True)
