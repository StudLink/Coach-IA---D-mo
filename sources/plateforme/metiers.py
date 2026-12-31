"""metiers.txt → metiers.json (motif, nom, formations, réponse déjà écrite)"""
import json,re,os
R=os.path.dirname(os.path.abspath(__file__))+'/'; L=[]
for l in open(R+'metiers.txt',encoding='utf8'):
    if l.strip(): a=l.rstrip('\n').split('|'); p='|'.join(a[:-3]); re.compile(p); L.append([p,a[-3],a[-2].split(),a[-1]])
json.dump(L,open(R+'metiers.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
