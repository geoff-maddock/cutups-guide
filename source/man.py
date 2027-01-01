import os,re,json,shutil,filecmp,glob
S='/tmp/v5/site/';D='/home/user/dj-cv-3/';t=''.join(open(S+f).read() for f in('index.html','style.css','app.js','games.js','trans.js','alive.js'))
stat=set(re.findall(r'i/([\w-]+\.(?:webp|png))',t))|{f'r-{k}.webp' for k in 'LAZER FUZZ SHAME ILL BXC WRECK OWN RADIO GUEST'.split()}
used=set(re.findall(r'data-fx="([\w-]+)"',t))|{f[:-5] for f in os.listdir(S+'g') if re.fullmatch(r'(l[0-5]-\d|w[01]-[uc]\d|h[0-5]|hall)\.webp',f)}-{'hero'};mk=[];
for f in os.listdir(S+'i'):
    if f in stat or re.fullmatch(r'(p\d+|q\d+|m-.*|mixes|t\ds?|me)\.webp',f):mk.append('i/'+f)
used-={'hero'};mk+=[f'g/{n}.webp' for n in used]+['s/'+os.path.basename(f) for f in glob.glob(S+'s/*.webp')]+['index.html','style.css','app.js','games.js','trans.js','alive.js','fx.js','gigs.json','sets.json','mixes.json']
miss=[x for x in stat if not os.path.exists(S+'i/'+x)];print('missing',miss)
ch=[]
for f in mk:
    os.makedirs(os.path.dirname(D+f) or D,exist_ok=True)
    if not os.path.exists(D+f) or not filecmp.cmp(S+f,D+f,False):shutil.copy(S+f,D+f);ch.append(f)
old=[f'{d}/{f}' for d in 'gis' for f in os.listdir(D+d) if f'{d}/{f}' not in mk]
print(len(ch),'remove',old);print(json.dumps([{'as':f,'path':D+f} for f in sorted(ch)],separators=(',',':')))
