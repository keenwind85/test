import re,html,json,time,subprocess,os,sys
slugs=sorted(set(re.findall(r'dino-directory/([a-z-]+)\.html',open('tools/nhm/az.html').read())))
skip={'name-az-all'}
out={}
def field(lines,label):
    try:
        i=lines.index(label)
    except ValueError: return None
    vals=[]
    for l in lines[i+1:i+12]:
        if l.endswith(':') and l!=label: break
        vals.append(l)
    return ' '.join(vals).replace(' ,',',').replace("' ","'").replace(" '","'").strip()
for s in slugs:
    if s in skip or s.startswith('name'): continue
    fn=f'tools/nhm/{s}.html'
    if not os.path.exists(fn) or os.path.getsize(fn)<5000:
        subprocess.run(['curl','-sSL','-o',fn,f'https://www.nhm.ac.uk/discover/dino-directory/{s}.html'])
        time.sleep(0.25)
    t=open(fn,errors='ignore').read()
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]+>','\n',t))
    lines=[l.strip() for l in t.split('\n') if l.strip()]
    d={'slug':s}
    for lab,key in [('Pronunciation:','pron'),('Name meaning:','meaning'),('Type of dinosaur:','type'),('Length:','length'),('Weight:','weight'),('Diet:','diet'),('Teeth:','teeth'),('Food:','food'),('How it moved:','moved'),('When it lived:','when'),('Found in:','found'),('Taxonomic details','tax')]:
        v=field(lines,lab)
        if v: d[key]=v
    # name = line before Pronunciation
    try: d['name']=lines[lines.index('Pronunciation:')-1]
    except: d['name']=s
    out[s]=d
json.dump(out,open('tools/nhm.json','w'),ensure_ascii=False,indent=0)
print(len(out))
