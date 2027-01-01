import json,html,re,os,glob,shutil,collections as CO
E=html.escape;D3=json.load(open('/tmp/v3/d3.json'));g=json.load(open('/tmp/v4/site/gigs.json'));P=[x for x in g if x['i']<'2026-12-30'];ids={x['i']:x for x in g}
src=open('/tmp/cv/build.py').read();ns={'P':P,'E':E,'C':CO};yr=CO.Counter(x['i'][:4] for x in P);kc=CO.Counter(x['k'] for x in P)
for nm in('BIL=[','CR=['):
    s=src[src.index('\n'+nm)+1:];e=s.index('\n',0)
    if nm=='CR=[':e=s.index("')]")+3
    exec(s[:e],ns)
BIL=sorted(ns['BIL'],key=lambda b:b[0].lower().removeprefix('the '));CR=ns['CR'];MO='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
dt=lambda i:f"{MO[int(i[5:7])-1]} {int(i[8:10])}, {i[:4]}"
fx=lambda n,ink='',x='':f'<canvas data-fx="{n}"'+(f' data-ink="{ink}"' if ink else '')+x+' aria-hidden="true"></canvas>'
sp=lambda k:(min(x['i'][:4] for x in P if x['k']==k),max(x['i'][:4] for x in P if x['k']==k))
INK=dict(LAZER='rust',FUZZ='lime',SHAME='bone',ILL='plum',BXC='teal',WRECK='amber',OWN='rust',RADIO='amber',GUEST='night')
gods=stats=key=''
for k,_,n,d,l in CR:
    a,b=sp(k);u='shows' if k=='RADIO' else 'sets'
    gods+=f'<article class="god {k}" data-g="{k}" data-n="{kc[k]}"><div class="arch"><button class="nic" data-fight="{k}" aria-label="Fight the {E(n)} idol">{fx("id"+k,INK[k]," data-ly=.7")}</button>{fx("arch","bone"," data-ly=.6 data-a=1.9 data-k=.42")}</div><h3>{E(n)}</h3><p class="ct">{kc[k]} {u}, {a+" to "+b if a!=b else a}</p><p>{d}</p><div class="gb"><button class="btn hot" data-fight="{k}">Fight</button><button class="btn" data-k="{k}">See all {kc[k]}</button></div></article>'
    key+=f'<button data-hl="{k}" aria-pressed="false" class="{k}"><i></i>{E(n)}</button>'
stats=''.join(f'<li><button data-k="{k}"><span>{E(n)}</span><i class="sword" style="--n:{kc[k]/max(kc.values()):.3f}"></i><b>{kc[k]}</b></button></li>' for k,_,n,_,_ in sorted(CR,key=lambda c:-kc[c[0]]))
fl=''
for y in range(1996,2027):
    L=sorted([x for x in P if x['i'][:4]==str(y)],key=lambda x:x['i'])
    fl+=f'<div class="fl"><button data-y="{y}" aria-label="{y}, {len(L)} gigs">{y}</button><div class="rm">'+''.join(f'<i class="{x["k"]}" data-id="{x["i"]}"></i>' for x in L)+f'</div><span>{len(L)}</span></div>'
CITY=CO.OrderedDict();loc={'Braddock','Monroeville','Uniontown','Greensburg','Tarentum','Cheswick','Pittsburgh area'}
def key_(c):return 'Philadelphia' if c.startswith('Phila') else 'New York' if 'New York' in c or 'Brooklyn' in c else c.split(',')[0]
for x in P:
    c=x.get('c')
    if c and c!='Online':CITY.setdefault('Around Pittsburgh' if key_(c) in loc else key_(c),[]).append(x)
tot=sum(map(len,CITY.values()));cs=sorted(CITY.items(),key=lambda x:-len(x[1]));MP={c[0]:c for c in json.load(open('map.json'))}
cities=''.join(f'<button class="ct{" lg" if len(L)>3 else ""}" data-c="{i}" style="left:{MP[c][1]}%;top:{MP[c][2]+4.5+MP[c][3]*.035:.1f}%"><b>{E(c)}</b> <span>{len(L)}</span></button>' for i,(c,L) in enumerate(cs))
CT=[[c,[[x['i'],x['t']] for x in L]] for c,L in cs]
PH=D3['photos'];wall=''
for i,p in enumerate(PH):
    x=ids[p['d']];p['e']=x['t'];q=min(560,p['w']);wall+=f'<li><button data-p="{i}" aria-label="Photo from {E(x["t"])}, {dt(p["d"])}"><img src="i/q{p["n"]}.webp" width="{q}" height="{round(q*p["h"]/p["w"])}" alt="" loading="lazy"></button></li>'
NM={'0h85':'0h85','big dope p':'Big Dope P'}
top=''.join(f'<li><button data-a="{E(a)}">{fx(f"mon{i}","paper"," data-a=1.3 data-k=.7 data-z=1.5")}<b>{E(NM.get(a,a.title().replace(" Of "," of ")))}</b><span>{c} plays</span></button></li>' for i,(a,c) in enumerate(D3['top'][:16]))
MIX=json.load(open('/tmp/v4/site/mixes.json'));t=open('page.html').read();NG=len({a for x in P for a in x.get('g',[])});plays=f"{D3['plays']+D3['mt']:,}"
IT=[('it-crate','Record crate',f'{plays} tracks logged','lists'),('it-tape','Mixtape',f'{len(MIX)} recorded mixes','*'),('it-lantern','Lantern','31 years of late nights','years'),('it-potion','Road tonic',f'{tot} gigs out of town','away'),('it-mic','Microphone',f'{NG} names shared a bill','bill'),('it-scroll','Scroll',f'{len(P)} gigs written down','log')]
items=''.join('<li>'+(f'<button data-open="1">' if h=='*' else f'<a href="#{h}">')+fx(c,'paper',' data-a=1.4 data-k=.8')+f'<div><b>{n}</b><span>{d}</span></div>'+('</button>' if h=='*' else '</a>')+'</li>' for c,n,d,h in IT)
NAV=[('top','skull','Start'),('bio','phones','The DJ'),('nights','record','Residencies'),('years','lantern','Years'),('photos','eye','Photos'),('lists','scroll','Tracklists'),('away','potion','Out of town'),('bill','mic','On the bill'),('log','crate','Every gig')]
nav=''.join(f'<a href="#{h}"><img src="i/ic-{i}.webp" width="34" height="34" alt=""><span>{x}</span></a>' for h,i,x in NAV)
bills=''.join(f'<li><button data-id="{i}"><span>{E(n)}</span><i></i><small>{i[:4]}</small></button></li>' for n,i in BIL)
peek=fx('mon2','lime')+fx('mon11','night')+fx('mon15','teal')+fx('mon1','plum')+fx('mon7','rust')
sub=dict(SLOTS="".join(f'<button data-fight="{k}" aria-label="{E(n)}"><img src="i/r-{k}.webp" width="64" height="64" alt=""><span>{E(n)}</span></button>' for k,_,n,_,_ in CR),NAV=nav,ITEMS=items,STATS=stats,GODS=gods,KEY=key,FLOORS=fl,BILLS=bills,PEEK=peek,CITIES=cities,AWAY=tot,WALL=wall,TOP=top,TOTAL=len(P),NP=len(PH),NM=len(MIX),PLAYS=plays,NG=NG,
 DATA=json.dumps(dict(PH=PH,CT=CT),separators=(',',':'),ensure_ascii=False).replace('<','\\u003c'),KOPT=''.join(f'<option value="{k}">{E(n)}</option>' for k,_,n,_,_ in CR),YOPT=''.join(f'<option>{y}</option>' for y in range(2027,1995,-1)))
for k,v in sub.items():t=t.replace('{{'+k+'}}',str(v))
assert '{{' not in t,re.findall(r'\{\{[^}]*',t)
open('site/index.html','w').write(t);M=json.load(open('meta.json'));used=set(re.findall(r'data-fx="([\w-]+)"',t))|{k for k in M if re.fullmatch(r'l[0-5]-\d|w[01]-[uc]\d|h[0-5]',k)}
open('site/fx.js','w').write(open('fx.src.js').read().replace('{{META}}',json.dumps({k:v for k,v in M.items() if k in used},separators=(',',':'))))
for f in glob.glob('site/g/*.webp'):
    if os.path.basename(f)[:-5] not in used:print('unused',f)
S='/tmp/v4/site/'
for f in['gigs.json','sets.json','mixes.json']:shutil.copy(S+f,'site/')
for f in glob.glob(S+'i/*.webp'):
    b=os.path.basename(f)
    if re.fullmatch(r'(p\d+|q\d+|m-.*|mixes|t\ds|me)\.webp',b) and not os.path.exists('site/i/'+b):shutil.copy(f,'site/i/'+b)
if not os.path.exists('site/m'):os.symlink(os.path.realpath(S+'m'),'site/m')
print(len(t),tot,plays,NG)
