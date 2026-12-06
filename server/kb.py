# builds plat/mp/ai_kb.json: the only facts the AI assistant may use
import json,re,os
S='/tmp/claude-0/-home-claude/09d40265-637c-5d9f-b265-05d0d0b4ac39/scratchpad/plat/'
cop=open(S+'cop.js',encoding='utf8').read()
i=cop.index('function know(');j=cop.index('\nfunction ',i+10)
kn=cop[i:j]
pairs=re.findall(r'"((?:[^"\\]|\\.)*[؀-ۿ](?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)"',kn)
facts=[];seen=set()
for a,e in pairs:
    if '${' in a or '${' in e or len(e)<25 or not re.search(r'[A-Za-z]',e):continue
    if e in seen:continue
    seen.add(e);facts.append(e.replace('\\"','"')+' | '+a.replace('\\"','"'))
# drive times
for m in re.finditer(r'\["\w+","[^"]+",(\d+),"([^"]+)","([^"]+)"\]',cop[cop.index('const DRIVE'):cop.index('const DRIVE')+3000]):
    facts.append(f'{m.group(3)} is about {m.group(1)} minutes by car from Anara.')
U=json.load(open(S+'mp/units.json'))['u'];nd=json.load(open(S+'mp/near.json'))
K=nd['k']
rows=[]
for a in U:
    n,ty,st,z,land,nsa,price,park,ld,corner,_,face,_,front,side=a[:15]
    r=nd['n'].get(str(n)) or nd['n'].get(n)
    near=' '.join(f'{k}{int(v)}' for k,v in zip(K,r)) if r else ''
    pr=f'{round(price/1000)}k' if price and st!='s' else '-'
    rows.append(f'{n} {ty} {st} {z} land{round(land)} nsa{round(nsa)} {pr} face{face} st{int(front)}{" corner" if corner else ""}{" park"+str(park) if park else ""} {near}')
kb={'v':len(U),'facts':facts,'plots':'\n'.join(rows)}
json.dump(kb,open(S+'mp/ai_kb.json','w',encoding='utf8'),ensure_ascii=False)
print(len(facts),'facts;',len(rows),'plots;',os.path.getsize(S+'mp/ai_kb.json'),'bytes')
