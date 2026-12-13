"""FAIMA • Refrenul verii. 156 beats at 104 BPM. Run with NumPy and SciPy."""
import numpy as np
from scipy import signal,ndimage
from scipy.io import wavfile
from pathlib import Path
here=Path(__file__).parent
sr=48000; N=90*sr; B=60/104; tau=2*np.pi
rng=np.random.default_rng(5504)
sin=np.sin; exp=np.exp; pi=np.pi
def lin(x):return np.clip(x,0,1)
def hz(n):return 440*2**((n-69)/12)
def tim(d):return np.arange(int(d*sr))/sr
def filt(y,f,ty='low',order=2):
 return signal.sosfilt(signal.butter(order,f,fs=sr,btype=ty,output='sos'),y,axis=0)
def air(t,lo=80,hi=15900):return filt(rng.standard_normal(len(t)),[lo,hi],'bandpass')
def rms(y):return np.mean(y**2)**.5
def norm(y,r):return y*(r/(rms(y)+.000001))
def pad(t,a,b):return lin(t/a)*lin((t[-1]-t)/b)
def bus():return np.zeros((N,2),np.float32)
music=bus();beats=bus();send=bus();vo=bus();guest=bus();fx=bus()
def put(target,q,y,g=1,p=0,space=0):
 a=round(q*B*sr); start=max(0,a);end=min(N,a+len(y))
 if end<=start:return
 if y.ndim==1:y=y[:,None]*np.sqrt([1-p,1+p])
 v=y[start-a:end-a]*g
 target[start:end]+=v
 if space:send[start:end]+=v*space

def reverb(x,d,pre):
 t=tim(d);out=bus()
 for i in range(2):
  ir=filt(air(t,190,7850),4800)*exp(-6*t/d)*lin(t/.019)
  ir/=np.linalg.norm(ir)
  out[round(pre*sr):,i]=signal.oaconvolve(.74*x[:,i]+.26*x[:,1-i],ir)[:N-round(pre*sr)]
 return out
def cue(key):
 rate,v=wavfile.read(here/'cues'/(key+'.wav'));assert rate==sr
 return v.astype(float)/32768.

# 90 s. Brief and selection before the artists; the Gala closes the season.
sec=np.arange(N)/sr
tick=sec/B
if not (here/'music.wav').exists():
 import runpy
 runpy.run_path(str(here/'music.py'))
rate,bed=wavfile.read(here/'music.wav')
assert rate==sr
music[:len(bed)]=bed
duck=np.ones(N)
def dipat(a,b,g,attack=.12,release=.22):
 np.minimum(duck,1-(1-g)*lin((sec-a+attack)/attack)*lin((b+release-sec)/release),out=duck)

# Supertonic 3, F5. Quiet center in the photo finish, PA doubles on the two announcements.
def prepare(x):
 x=filt(filt(x,81,'high'),16600)
 a=ndimage.maximum_filter1d(np.abs(x),size=1323)
 g=ndimage.uniform_filter1d(lin((a/.79-.009)/.034),size=752)
 tone=filt(x,340)
 x=(x+.086*tone-.078*filt(x,6400,'high'))*g
 comp=ndimage.uniform_filter1d(np.power(.17/np.maximum(a,.17),.36),size=1048)
 return x*comp
rows=[line.split('|') for line in (here/'cues.txt').read_text().splitlines()]
for j,row in enumerate(rows,1):
 start=float(row[0]);y=prepare(cue(f'{j:02}')); t=np.arange(len(y))/sr
 close=j in (1,2,5,6,8,9,11,13,14,15,16,18,22,25,27,29,30,34,35,36)
 arena=j in (3,7,19,31,32,33)
 lev={1:.116,2:.132,3:.165,4:.146,5:.141,7:.155,8:.15,10:.15,11:.15,14:.155,16:.143,17:.157,18:.105,19:.18,23:.137,25:.15,27:.152,29:.151,30:.139,31:.185,32:.16,33:.158,34:.146,35:.145,36:.14}.get(j,.146)
 y=norm(y,lev)*pad(t,.004,.015)
 y=.78*np.tanh(y/.765)
 put(vo,start/B,y)
 if arena:
  for i in range(2):
   shade=signal.resample_poly(y,210+2*i,211)
   put(vo,(start+.018+.009*i)/B,shade,.115 if j in (19,31) else .079,(-1)**i*.94)
  for n,m in enumerate([.19,.2885,.434,.577]):
   lvl=.177 if j in (19,31) else .071
   put(vo,(start+m)/B,filt(filt(y,206,'high'),3170),lvl*pow(.72,n),(-1)**n*.77)
 elif not close:
  for i in range(2):put(vo,(start+.014+.014*i)/B,y,.048,(-1)**i*.89)
 dipat(start,start+len(y)/sr-.039,.37 if j in (6,14,22,27) else .528 if arena else .465 if not close else .44,attack=.106,release=.31)
wet=np.interp(sec,[0,2.4,6,11,14,20,34,41.9,43.62,44.38,45.85,45.87,48.8,49.12,76,78.5,84.6,85.1,88.25],[.072,.083,.101,.082,.141,.09,.121,.064,.11,.015,.008,.26,.23,.093,.092,.225,.208,.107,.04])
# Keep the syllables in the company name and figures close to the microphone.
detail = np.ones_like(sec)
for j in (5,6,11,14,15,22,25,27):
 a,z=map(float,rows[j-1][:2])
 detail*=1-.47*lin((sec-a+.045)/.045)*lin((z+.14-sec)/.125)
vo+=reverb(vo,1.96,.034)*(wet*detail)[:,None]
# Smooth the stereo sides less than the centre of the musical bed.
mid=music.mean(axis=1)
music=music-.187*filt(mid,[680,4100],'bandpass')[:,None]*(1-duck)[:,None]
for i,key in enumerate(['alex','zodier','irina','ami']):
 y=cue(key);t=np.arange(len(y))/sr
 y=norm(filt(y,85,'high'),.168)*pad(t,.018,.056)[:,None]
 y=signal.resample(y,round(1.33*sr),axis=0) if len(y)>1.39*sr else y
 put(guest,(14.832+i*1.294)/B,y)
guest+=reverb(guest,.81,.014)*.088
for key,at,g in [('735',6.45,.037),('411',6.49,.029)]:
 y=cue(key)
 put(fx,at/B,.52*np.tanh(norm(y,g)/.52)*pad(np.arange(len(y))/sr,.004,.094)[:,None])
# Stadium: independent, nonverbal vocal partials, close and distant hand claps.
def stands(q,d,level):
 for j in range(84):
  t=tim(rng.uniform(.31,1.3));root=rng.uniform(171,476)
  p=tau*root*(t-.055*sin(4*t)+.0023*sin(24*t))
  y=sin(p)+.43*sin(2*p)+.31*sin(3*p)+.086*sin(4*p)
  put(fx,q+rng.uniform(0,d),y*pad(t,.16,.29),level*rng.uniform(.0018,.004),rng.uniform(-1,1))
 for j in range(190):
  t=tim(.099)
  y=air(t,700,5350)*exp(-65*t)*sin(2*pi*rng.uniform(750,1580)*t)
  put(fx,q+rng.uniform(.03,d+.2),y,level*rng.uniform(.03,.094),rng.uniform(-1,1))
stands(79.52,4.14,1.51)
stands(136.79,8.52,1.23)
# Nine keys, one tap and the glass settling against the frame.
for i,at in enumerate([4.75,4.96,5.17,5.38,5.59,5.80,6.01,6.22,6.43,7.53,8.13,10.1,12,13.2,13.46,13.82,14.15,14.57,14.97,15.59,16.51,21.67]):
 t=tim(.105)
 k=318+(i*19)%119
 body=sin(tau*k*t)*exp(-68*t)+sin(2.94*tau*k*t)*exp(-181*t)*.46
 click=air(t,1160,6580)*exp(-266*t)*.75
 key=norm((body+click)*pad(t,.0009,.025),.012 if i<9 or 13<=i<20 else .022)
 if at<12:at=(5.2+(at-3.86)*3.1/8.14)/B
 elif at<16.52:at=(8.3+(at-12)*1.61/4.53)/B
 put(fx,at,key,1,.28 if i<10 else -.39)
 put(fx,at+.074,key[::-1],.21,-.28)
# Foley: illuminated swipe, incoming offer, four seals, countdown and the trophy.
def swipe(q,d,stereo,g):
 t=tim(d)
 amp=sin(pi*(t/d)**1.89)**1.6
 y=norm((air(t,360,3600)+.16*air(t,4200,11200))*amp,.015)*pad(t,.03,.017)
 put(fx,q-d/B,y*(1-t/d),g,-stereo)
 put(fx,q-d/B,y*t/d,g,stereo)
def ping(q,n,g,p):
 t=tim(.32)
 f=hz(n)
 y=(sin(t*tau*f)+.34*sin(t*tau*f*2.013)+.15*sin(t*tau*f*3.1))*exp(-13*t)
 put(fx,q,y*pad(t,.004,.029),g,p)
for i,q in enumerate([6.65,8.99,14.34,17.13,21.24,25.76,28.00,30.24,32.48,34.72,41.25,43.46,51.48,54.2,62,67.26,72.59,74.9,76.2,80.94,84.5,87.5,90.5,103.3,107.25,112.65,118.25,123.78,128.25,132.28,136.736,140.25,147.2]):
 swipe(q,.39 if i%2 else .25,(-1)**i*.79,1.34 if i in (0,2,14,16) else .74)
# The clock casts a short shadow, then an answering tick over the last freeze.
for j,sec0 in enumerate([.112,1.648,3.126,44.372]):
 t=tim(.45)
 click=air(t,330,7500)*exp(-123*t)+.21*sin(t*tau*1093)*exp(-40*t)+.18*sin(t*tau*246)*exp(-15*t)
 put(fx,sec0/B,click*pad(t,.0009,.03),.36 if j<3 else .22,(-1)**j*.39)
 ping(sec0/B,81-5*(j%2),.04,(-1)**j*.36)
for j in range(12):
 at=3.116+.679*pow(j/12,0.65)
 ping(at/B,69+j,.020+j*.003,(j%2-.5)*1.6)
# Incoming chat and 4 acceptances
ping(41.25,79,.117,-.37);ping(41.405,83,.078,.43)
for i,n in enumerate([69,72,76,81]):ping(56.75+i,n,.069,-.62+i*.41)

ping(54.32,79,.103,.38);ping(54.6,86,.086,-.36)
for i,n in enumerate([69,72,76,81]):
 ping(63.5+i*.625,n,.105,-.62+i*.41)
for i,q in enumerate([69.46,70.71,71.96,72.71,73.21,73.71,74.21,74.71,75.21,75.71,75.96,76.21,76.46]):
 t=tim(.081)
 put(fx,q,sin(tau*(hz(71+(i%5)*2)*t-7*exp(-43*t)))*exp(-45*t)*pad(t,.0016,.009),.086,.37)
for q,g in [(79.5,1.0),(136.736,.84),(147.25,.66)]:
 t=tim(1.13)
 y=sin(tau*(55*t+2.63*(1-exp(-26*t))))+.3*sin(tau*(110*t+5.23*(1-exp(-26*t))))
 put(fx,q,np.tanh(y*1.52)*exp(-4.3*t)*pad(t,.0011,.041),.286*g)
 for n,p in [(76,-.44),(81,.36),(88,.02)]:
  y=sum(amp*sin(tau*t*hz(n)*h)*exp(-k*t) for h,k,amp in [(1,3.8,1),(1.977,5,.42),(3.173,11,.17),(4.235,13,.1)])
  put(fx,q+.011,y*pad(t,.003,.021),.068*g,p)
 put(fx,q,(air(t,183,1870)*exp(-14*t)+.18*air(t,2570,12000)*exp(-5*t))*pad(t,.003,.077),.29*g)

for j,q in enumerate([80.94,84.5,87.5,90.5,100,103.24,107.25,109.87,112.65,118.25,123.75,128.25,132.25,136.736,140.25,147.25]):
 t=tim(.68)
 y=sin(tau*(55*t+2.09*(1-exp(-24*t))))*exp(-6*t)*pad(t,.001,.038)
 put(fx,q,y,.176)
 ping(q, [69,73,76,81][j%4],.067,-.4+.28*(j%4))
# Slowing gate and start of the final lap, then the gold stage.
for k,v in enumerate([41.64,42.28,42.93,43.51,44.099]):
 t=tim(.188); off=(-1)**k
 y=(sin(tau*99*t+3.4*sin(84*t))*exp(-19*t)+.18*air(t,1220,3530)*exp(-45*t))*pad(t,.002,.043)
 put(fx,v/B,y,.112+.019*k,.29*off)
for m in [0,1]:
 t=tim(1.33); u=t/1.33
 layer=filt(air(t,390,7540),2690)*(.31+np.sin(29*u)**4)
 put(fx,79.55+m*.136,norm(layer,.053)*exp(-1.7*u)*pad(t,.033,.23),1,(-1)**m*.74)
for i,n in enumerate([69,76,81,85,88,92,93]):
 ping(140.52+i*.131,n,.069-.003*i,-.78+i*.26)
fx+=reverb(fx,1.28,.012)*.193
fx*=np.maximum(lin((44.36-sec)/.101),lin((sec-45.865)/.004))[:,None]
final=music*duck[:,None]*.957+vo*1.056+guest*1.03+fx*.814
final*=lin((152.83-tick)/.30)[:,None]
# Linked stereo peak reserve, including the opening can transient.
out=np.tanh(1.09*filt(final,26,'high'))
env=ndimage.maximum_filter1d(np.abs(out).max(axis=1),size=2101)
gain=ndimage.uniform_filter1d(np.minimum(.827/np.maximum(env,.001),1),size=680)
out*=gain[:,None]*.926
out[round(152.83*B*sr):]=0
wavfile.write(here/'mix.wav',sr,(out*32767).round().astype('<i2'))

# Optional postproduction stems. Sum at unity, sample-aligned from 00:00.
if __name__ == "__main__":
 import sys
 if "--stems" in sys.argv:
  fade=lin((152.83-tick)/.30)[:,None]
  # Use a common mastering curve and gain for both stems.
  drive=1.09*filt(final,26,'high')
  curve=np.divide(out,drive,where=np.abs(drive)>1.e-10,out=np.zeros_like(drive))
  backing=1.09*filt((music*duck[:,None]*.957+guest*1.03+fx*.814)*fade,26,'high')*curve
  me=np.rint(backing*32767).astype('i4')
  narration=np.rint(out*32767).astype('i4')-me
  def split_layer(y):
   return np.rint(32767*1.09*filt(y*fade,26,'high')*curve).astype('i4')
  ecou=split_layer(music*duck[:,None]*.957)
  guestmix=split_layer(guest*1.03)
  for key,stem in [('muzica-si-efecte',me),('naratiune',narration),('ecou-mix',ecou),('artisti',guestmix),('efecte',me-ecou-guestmix)]:
   assert np.max(np.abs(stem))<32768
   wavfile.write(here/(key+'.wav'),sr,stem.astype('<i2'))
