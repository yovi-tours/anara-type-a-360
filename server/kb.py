# builds plat/mp/ai_kb.json: the only facts the AI assistant may use
import json,re,os
import sys
# Usage: python3 kb.py [path to the p folder]. Default: $ANARA_P, else ../p next to this script (repo layout).
S=os.path.join(sys.argv[1] if len(sys.argv)>1 else os.environ.get('ANARA_P',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','p')),'')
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
PRICES='ANARA_PRICES=false' not in open(S+'c.js',encoding='utf8').read()
U=json.load(open(S+'mp/units.json'))['u'];nd=json.load(open(S+'mp/near.json'))
NM={'A':('Shurooq','شروق',5,388.88),'D':('Dhai','ضي',4,274.78),'F':('Fajr','فجر',5,346.13)}
for k,(en,ar,b,nsa) in NM.items():
    lands=[x[4] for x in U if x[1]==k]
    if k=='F': facts.append(f'Fajr ({ar}) is a duplex villa: each villa has {b} bedrooms and a saleable area of {nsa} m2 on three floors; the whole duplex of two villas is {round(2*nsa,2)} m2. Each Fajr villa is its own unit, for example 2500-L and 2500-R. | فجر دوبلكس: مساحة الفيلا البيعية {nsa} م² و{b} غرف نوم على ثلاثة أدوار، وإجمالي الدوبلكس لفيلتين {round(2*nsa,2)} م²')
    else: facts.append(f'{en} ({ar}) is a single villa with {b} bedrooms, three floors, saleable area about {round(nsa)} m2. | {ar}: {b} غرف نوم، ثلاثة أدوار، والمساحة البيعية حوالي {round(nsa)} م²')
    facts.append(f'{en} land areas range from {round(min(lands))} to {round(max(lands))} m2 across {len(lands)} villas.' if k!='F' else f'Each Fajr villa has its own land share, from {round(min(lands))} to {round(max(lands))} m2, across {len(lands)} villas on 14 plots.')
(None if PRICES else facts.append('All prices are on request: the Anara sales team gives the price and payment plans for any villa. | الأسعار عند الطلب، وفريق مبيعات أنارا يعطيك السعر وخطط الدفع لأي فيلا.'))
facts.append('Plot 2391 (621.05 m2) has two villas, each its own unit: 2391-A is a Shurooq on a 300.03 m2 land share, 2391-D is a Dhai on a 321.02 m2 land share and is the corner unit. | القطعة 2391 (621.05 م²) عليها فيلتان: 2391-A شروق بحصة أرض 300.03 م²، و2391-D ضي بحصة أرض 321.02 م² وهي الركنية')
facts.append('Anara has 900 villas on 885 plots: 440 Shurooq, 432 Dhai and 28 Fajr villas in 14 duplexes. | في أنارا 900 فيلا على 885 قطعة: 440 شروق و432 ضي و28 فيلا فجر في 14 دوبلكس')
K=nd['k']
rows=[]
for a in U:
    n,ty,st,z,land,nsa,price,park,ld,corner,_,face,_,front,side=a[:15];half=a[18] if len(a)>18 else '';parea=a[17] if len(a)>17 else land
    r=nd['n'].get(str(n)) or nd['n'].get(n)
    near=' '.join(f'{k}{int(v)}' for k,v in zip(K,r)) if r else ''
    pr=f'{round(price/1000)}k' if PRICES and price and st!='s' else '-'
    rows.append(f'{n}{(" villa"+half) if half else ""} {ty} {st} {z} land{round(land)}{(" plot"+str(round(parea))) if half else ""} nsa{round(nsa)} {pr} face{face} st{int(front)}{(" side"+str(int(side))) if side else ""}{" corner" if corner else ""}{" park"+str(park) if park else ""} {near}')
kb={'v':len(U),'facts':facts,'plots':'\n'.join(rows)}
json.dump(kb,open(S+'mp/ai_kb.json','w',encoding='utf8'),ensure_ascii=False)
print(len(facts),'facts;',len(rows),'plots;',os.path.getsize(S+'mp/ai_kb.json'),'bytes')
