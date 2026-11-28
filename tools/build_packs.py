"""조사 자료(tools/data/<pack>.json) + 그림 정보(tools/data/<pack>_meta.json) -> www/<pack>data.js"""
import json, sys
OUT = 'app/src/main/assets/www/'
def build(pack, var):
    facts = {d['id']: d for d in json.load(open(f'tools/data/{pack}.json'))}
    meta = json.load(open(f'tools/data/{pack}_meta.json'))
    items = []
    for id_, (cat, body, col, hab) in meta['items'].items():
        f = facts[id_]
        items.append(dict(id=id_, ko=f['ko'], sci=f['sci'], cat=cat, measure=f['measure'], len=f['len_cm'],
                          wt=f.get('wt_kg'), diet=f['diet'], habitat=f['habitat'], range=f['range'][:3],
                          fact=f['fact'], src=f['src'], body=body, col=col, hab=hab))
    js = f"/* 자동 생성: tools/build_packs.py ({pack}) */\nwindow.{var}_CATS={json.dumps(meta['cats'], ensure_ascii=False)};\nwindow.{var}={json.dumps(items, ensure_ascii=False)};\n"
    open(OUT + f'{pack}data.js', 'w').write(js)
    print(pack, len(items))
for pack, var in [('sea', 'SEA'), ('insect', 'INSECT')]:
    try: build(pack, var)
    except FileNotFoundError as e: print('skip', pack, e)
