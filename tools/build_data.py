# NHM Dino Directory + PBDB 자료로 data.js 생성
import json,re
d=json.load(open('tools/nhm.json'))
COUNTRY={'USA':'미국','Canada':'캐나다','China':'중국','Mongolia':'몽골','Argentina':'아르헨티나','England':'영국','United Kingdom':'영국','Spain':'스페인','Portugal':'포르투갈','Germany':'독일','France':'프랑스','Switzerland':'스위스','Belgium':'벨기에','Egypt':'이집트','Morocco':'모로코','Algeria':'알제리','North Africa':None,'Niger':'니제르','Tunisia':'튀니지','Tanzania':'탄자니아','Madagascar':'마다가스카르','Antarctica':'남극','Australia':'호주','South Africa':'남아프리카공화국','Zimbabwe':'짐바브웨','Lesotho':'레소토','Russia':'러시아'}
def countries(found):
    out=[]
    for tok in re.split(r',\s*',found):
        for en,ko in sorted(COUNTRY.items(),key=lambda x:-len(x[0])):
            if tok.strip().startswith(en):
                if ko and ko not in out: out.append(ko)
                break
        else:
            break
    return out
# slug: (한글이름, 이름뜻, 재미있는사실, 몸모양, 색, 서식지)
K={}
def add(cat,rows):
    for r in rows: K[r[0]]=(cat,)+r[1:]
add('carn',[
('tyrannosaurus','티라노사우루스','폭군 도마뱀','이빨이 60개나 있었고, 뼈까지 부술 만큼 무는 힘이 셌어요.',{'t':'thero','head':'tyrant','arms':'tiny'},'brown:stripes:#a0522d','plains'),
('tarbosaurus','타르보사우루스','무서운 도마뱀','티라노사우루스와 아주 닮은, 아시아에 살던 사촌이에요.',{'t':'thero','head':'tyrant','arms':'tiny'},'sand:stripes:#8a5a2b','desert'),
('albertosaurus','알베르토사우루스','앨버타 도마뱀','티라노사우루스의 친척이지만 더 작고 날씬했어요.',{'t':'thero','head':'allo','arms':'tiny','slim':1},'olive:spots:#5a3a20','plains'),
('daspletosaurus','다스플레토사우루스','무시무시한 도마뱀','티라노사우루스보다 먼저 살았던 커다란 친척이에요.',{'t':'thero','head':'tyrant','arms':'tiny'},'rust:bands:#5a2a18','plains'),
('yutyrannus','유티란누스','깃털 달린 폭군','커다란 육식 공룡인데도 몸이 털 같은 깃털로 덮여 있었고, 손가락이 세 개였어요.',{'t':'thero','head':'allo','arms':'small','fuzz':1},'ochre:plain:#7a4a20','forest'),
('allosaurus','알로사우루스','특이한 도마뱀','눈 위에 작은 뿔이 있었고, 스테고사우루스와 같은 시대에 살았어요.',{'t':'thero','head':'allo','arms':'normal','crest':'brow'},'olive:stripes:#b5552e','forest'),
('giganotosaurus','기가노토사우루스','남쪽의 거대한 도마뱀','티라노사우루스만큼, 어쩌면 더 컸을지도 모르는 남아메리카의 거대 육식 공룡이에요.',{'t':'thero','head':'allo','arms':'normal','big':1},'grey:bands:#6a3a2a','plains'),
('carcharodontosaurus','카르카로돈토사우루스','백상아리 도마뱀','이빨이 백상아리 이빨처럼 생겨서 이런 이름이 붙었어요.',{'t':'thero','head':'allo','arms':'normal'},'sand:bands:#7a4a2a','river'),
('acrocanthosaurus','아크로칸토사우루스','높은 가시 도마뱀','등뼈가 높이 솟아 있어서, 목부터 꼬리까지 등을 따라 높은 등줄기가 있었어요.',{'t':'thero','head':'allo','arms':'normal','sail':'ridge'},'slate:stripes:#c06a2a','forest'),
('ceratosaurus','케라토사우루스','뿔 도마뱀','코 위에 뿔이 하나 있고, 등을 따라 작은 뼈 갑옷이 한 줄로 나 있었어요.',{'t':'thero','head':'allo','arms':'small','crest':'nasal','scutes':1},'dark:bands:#d08030','forest'),
('carnotaurus','카르노타우루스','고기 먹는 황소','눈 위에 황소 같은 뿔 두 개가 있고 팔이 아주 짧았어요. 피부 자국 화석도 많이 남았어요.',{'t':'thero','head':'short','arms':'tiny','crest':'horns'},'red:spots:#3a1a10','plains'),
('majungasaurus','마중가사우루스','마중가 도마뱀','아프리카 옆 마다가스카르 섬에 살았고, 머리 꼭대기에 혹 같은 뿔이 하나 있었어요.',{'t':'thero','head':'short','arms':'tiny','crest':'knob'},'brown:spots:#d8b070','plains'),
('megalosaurus','메갈로사우루스','커다란 도마뱀','세계에서 가장 먼저 이름이 붙은 공룡이에요!',{'t':'thero','head':'allo','arms':'normal'},'green:spots:#3a4a20','forest'),
('dilophosaurus','딜로포사우루스','볏이 두 개인 도마뱀','머리 위에 얇은 볏 두 개가 나란히 솟아 있었어요.',{'t':'thero','head':'allo','arms':'normal','crest':'dilo','slim':1},'green:stripes:#d0a030','forest'),
('cryolophosaurus','크리올로포사우루스','얼어붙은 볏 도마뱀','지금은 얼음으로 덮인 남극에서 발견됐고, 머리 위에 부채처럼 휘어진 볏이 있었어요.',{'t':'thero','head':'allo','arms':'normal','crest':'cryo'},'slate:bands:#e0b040','forest'),
('spinosaurus','스피노사우루스','가시 도마뱀','등에 커다란 돛이 있고, 물가에서 물고기를 잡으며 살았을 거라고 해요.',{'t':'thero','head':'croc','arms':'big','sail':'spino','shortlegs':1},'teal:stripes:#c0502e','river'),
('baryonyx','바리오닉스','무거운 발톱','악어처럼 긴 주둥이와 약 31cm나 되는 커다란 엄지발톱이 있었어요.',{'t':'thero','head':'croc','arms':'big'},'olive:spots:#2f3a20','river'),
('suchomimus','수코미무스','악어 흉내쟁이','스피노사우루스, 바리오닉스와 닮은 물고기 사냥꾼이에요.',{'t':'thero','head':'croc','arms':'big','sail':'ridge'},'sand:stripes:#6a4a2a','river'),
('herrerasaurus','헤레라사우루스','헤레라 씨의 도마뱀','아주 오래전 트라이아스기에 살았던, 가장 오래된 공룡 가운데 하나예요.',{'t':'thero','head':'allo','arms':'normal','slim':1},'ochre:stripes:#6a3a18','arid'),
])
add('feath',[
('velociraptor','벨로키랍토르','날쌘 도둑','영화와 달리 실제로는 칠면조만 한 크기에 온몸에 깃털이 있었어요.',{'t':'small','kind':'raptor'},'sand:bands:#7a4a2a','desert'),
('deinonychus','데이노니쿠스','무서운 발톱','두 번째 발가락에 낫처럼 휘어진 커다란 발톱이 있었어요.',{'t':'small','kind':'raptor'},'slate:bands:#2a2a2a','forest'),
('utahraptor','유타랍토르','유타의 도둑','벨로키랍토르와 같은 랍토르 무리 중에서 가장 큰 공룡이에요.',{'t':'small','kind':'raptor','heavy':1},'brown:stripes:#e0c080','forest'),
('microraptor','미크로랍토르','작은 도둑','팔뿐 아니라 다리에도 날개가 있어 날개가 네 개였어요. 깃털은 까마귀처럼 반짝이는 검은색이었대요.',{'t':'small','kind':'micro'},'black:plain:#3a5a8a','forest'),
('troodon','트로오돈','상처 내는 이빨','몸에 비해 눈이 아주 컸어요. 요즘 과학자들은 이 화석 중 많은 것을 \'스테노니코사우루스\'라고 다시 부른대요.',{'t':'small','kind':'raptor','bigeye':1},'grey:spots:#4a3a2a','plains'),
('oviraptor','오비랍토르','알 도둑','알 옆에서 발견되어 \'알 도둑\'이라는 이름이 붙었는데, 나중에 그 알이 오비랍토르 무리의 알이라는 게 밝혀졌어요.',{'t':'small','kind':'ovi'},'slate:plain:#d06040','desert'),
('citipati','시티파티','티베트 전설 속 수호신','알을 품은 채로 발견된 화석이 있어서, 새처럼 알을 품었다는 걸 알려 줬어요.',{'t':'small','kind':'ovi','tall':1},'brown:plain:#3a6aa0','desert'),
('caudipteryx','카우디프테릭스','꼬리 깃털','꼬리 끝에 부채 같은 깃털이 있었고, 소화를 돕는 돌을 삼켰대요.',{'t':'small','kind':'caudi'},'grey:bands:#d08a30','forest'),
('archaeopteryx','시조새 (아르카이오프테릭스)','오래된 날개','1861년 독일에서 발견되어 새와 공룡이 가까운 친척이라는 걸 알려 준 유명한 화석이에요.',{'t':'small','kind':'bird'},'brown:plain:#2a2a2a','coast'),
('compsognathus','콤프소그나투스','예쁜 턱','닭만 한 작은 육식 공룡으로, 재빠르게 작은 동물을 사냥했어요.',{'t':'small','kind':'slender','tiny':1},'green:stripes:#3a4a20','coast'),
('sinosauropteryx','시노사우롭테릭스','중국 도마뱀 날개','털 같은 깃털이 있었고, 화석에 남은 색소 덕분에 주황빛 몸에 줄무늬 꼬리였다는 걸 알아요.',{'t':'small','kind':'fuzzy'},'ginger:tailbands:#f3e6d0','forest'),
('gigantoraptor','기간토랍토르','거대한 도둑','오비랍토르 무리 중 가장 큰 공룡으로, 앵무새 같은 부리가 있었어요.',{'t':'small','kind':'ovi','heavy':1},'grey:plain:#c05030','desert'),
('therizinosaurus','테리지노사우루스','큰 낫 도마뱀','손톱이 지금까지 알려진 어떤 육지 동물보다도 길었는데, 식물을 먹었어요!',{'t':'small','kind':'theri'},'brown:plain:#e0d0b0','desert'),
('coelophysis','코엘로피시스','속이 빈 모양','뼈 속이 비어 있어 가볍고 날쌘, 아주 오래된 육식 공룡이에요.',{'t':'small','kind':'slender'},'ochre:stripes:#5a3a1a','arid'),
('guanlong','구안롱','왕관 쓴 용','머리 위에 공기가 찬 볏이 있었고, 가장 오래된 티라노사우루스 친척이에요.',{'t':'small','kind':'guan'},'rust:stripes:#f0c040','forest'),
('mononykus','모노니쿠스','발톱 하나','짧은 팔 끝에 커다란 발톱이 하나씩 있었어요. 흰개미 집을 파헤쳤을 거라는 의견도 있어요.',{'t':'small','kind':'mono'},'sand:plain:#8a6a3a','desert'),
('gallimimus','갈리미무스','닭 흉내쟁이','타조처럼 생긴 \'타조 공룡\'으로, 아주 빨리 달릴 수 있었어요.',{'t':'small','kind':'mimic'},'sand:plain:#7a5a3a','desert'),
('struthiomimus','스트루티오미무스','타조 흉내쟁이','긴 꼬리를 단 타조처럼 생겼고 이빨 없는 부리가 있었어요.',{'t':'small','kind':'mimic'},'grey:plain:#3a3a3a','plains'),
('deinocheirus','데이노케이루스','무서운 손','처음엔 커다란 팔뼈만 발견됐는데, 2014년에 등의 큰 혹과 오리 같은 부리가 밝혀졌어요.',{'t':'small','kind':'deino'},'rust:plain:#e8d0a8','river'),
('eoraptor','에오랍토르','새벽의 도둑','가장 오래된 공룡 가운데 하나로, 여우만 한 크기였어요.',{'t':'small','kind':'slender'},'red:stripes:#3a1a10','arid'),
])
add('sauro',[
('brachiosaurus','브라키오사우루스','팔 도마뱀','앞다리가 뒷다리보다 길어서 기린처럼 높은 곳의 잎을 먹었어요.',{'t':'sauro','neck':'up','head':'brachio'},'slate:mottle:#3a4a52','forest'),
('diplodocus','디플로도쿠스','두 개의 들보','긴 목으로 높은 잎도 낮은 풀도 먹고 물도 마셨어요. 꼬리는 채찍처럼 길었어요.',{'t':'sauro','neck':'low','head':'diplo','tail':'whip'},'olive:bands:#4a5a2a','forest'),
('apatosaurus','아파토사우루스','속이는 도마뱀','아기 때는 작았지만 아주 빠르게 자라서 거대한 어른이 되었어요.',{'t':'sauro','neck':'low','head':'diplo','thick':1,'tail':'whip'},'brown:mottle:#5a4030','forest'),
('argentinosaurus','아르헨티노사우루스','아르헨티나 도마뱀','지구에 살았던 가장 큰 육지 동물 가운데 하나예요. 평생 계속 자랐대요.',{'t':'sauro','neck':'mid','head':'titan','thick':1},'grey:mottle:#5a5a50','plains'),
('patagotitan','파타고티탄','파타고니아의 거인','디플로도쿠스보다 훨씬 길고 세 배도 더 무거운, 기록을 깬 거대 공룡이에요.',{'t':'sauro','neck':'mid','head':'titan','thick':1},'sand:mottle:#7a6040','plains'),
('dreadnoughtus','드레드노투스','아무것도 두렵지 않은','뼈의 절반 정도가 발견되어 아주 잘 알려진 거대한 티타노사우루스예요.',{'t':'sauro','neck':'mid','head':'titan','thick':1},'olive:mottle:#3a4020','plains'),
('camarasaurus','카마라사우루스','방이 있는 도마뱀','촘촘한 이빨로 나뭇잎을 훑어 먹고, 배 속의 돌로 음식을 갈았대요.',{'t':'sauro','neck':'mid','head':'camara'},'teal:bands:#2a4a40','forest'),
('mamenchisaurus','마멘키사우루스','마멘시 도마뱀','몸길이의 거의 절반이 목일 만큼 목이 아주 긴 중국의 공룡이에요.',{'t':'sauro','neck':'long','head':'camara'},'ochre:bands:#6a4a20','forest'),
('amargasaurus','아마르가사우루스','아마르가 도마뱀','목과 등에 길쭉한 가시가 두 줄로 나 있었어요.',{'t':'sauro','neck':'short','head':'diplo','spines':1},'rust:bands:#4a2a18','plains'),
('nigersaurus','니제르사우루스','니제르 도마뱀','입이 넓고 납작해서 땅 가까이 있는 풀을 잔디 깎듯 뜯어 먹었대요.',{'t':'sauro','neck':'down','head':'niger'},'green:mottle:#2a4a2a','river'),
('saltasaurus','살타사우루스','살타 도마뱀','목이 긴 공룡인데 피부에 작은 뼈 갑옷이 박혀 있었어요.',{'t':'sauro','neck':'mid','head':'titan','armor':1},'sand:plain:#7a5a3a','plains'),
('shunosaurus','슈노사우루스','쓰촨(슈) 지방의 도마뱀','목이 긴 공룡 중에서 드물게 꼬리 끝에 작은 곤봉이 있었어요.',{'t':'sauro','neck':'mid','head':'camara','club':1},'grey:bands:#3a3a3a','forest'),
('supersaurus','슈퍼사우루스','엄청난 도마뱀','등뼈 몇 개만으로도 어마어마하게 길었다는 걸 알 수 있는 거대한 공룡이에요.',{'t':'sauro','neck':'low','head':'diplo','tail':'whip'},'brown:bands:#e0c8a0','forest'),
('europasaurus','에우로파사우루스','유럽 도마뱀','섬에 살아서 몸이 작아진 \'꼬마\' 목 긴 공룡이에요. 그래도 6m나 됐어요.',{'t':'sauro','neck':'up','head':'brachio','small':1},'teal:mottle:#2a4a40','coast'),
('plateosaurus','플라테오사우루스','납작한 도마뱀','엄지에 커다란 발톱이 있었고, 무리 지어 살았을지도 몰라요.',{'t':'sauro','pro':1,'neck':'pro','head':'pro'},'ochre:stripes:#6a4020','arid'),
('massospondylus','마소스폰딜루스','커다란 등뼈','알 속에 든 아기 화석이 발견되어, 아기 공룡의 모습을 알려 줬어요.',{'t':'sauro','pro':1,'neck':'pro','head':'pro'},'green:spots:#3a4a20','arid'),
])
add('cera',[
('triceratops','트리케라톱스','뿔이 세 개인 얼굴','프릴이 거의 1m나 되었고, 티라노사우루스에게 물린 자국이 남은 뿔 화석도 있어요.',{'t':'cera','frill':'big','brow':1.0,'nose':0.35},'brown:mottle:#c86a3a','plains'),
('torosaurus','토로사우루스','황소 도마뱀','뿔 공룡 가운데 가장 커다란 프릴을 가졌어요.',{'t':'cera','frill':'long','brow':0.9,'nose':0.3},'olive:mottle:#d0903a','plains'),
('styracosaurus','스티라코사우루스','가시 도마뱀','프릴 둘레에 긴 가시가 빙 둘러 있고, 코에 큰 뿔이 있었어요.',{'t':'cera','frill':'spiky','brow':0.1,'nose':1.0},'sand:mottle:#b04a2a','plains'),
('centrosaurus','센트로사우루스','뾰족한 도마뱀','코에 뿔이 하나 있고, 프릴 뒤쪽에 갈고리 같은 가시가 있었어요.',{'t':'cera','frill':'centro','brow':0.1,'nose':0.8},'grey:mottle:#a04030','plains'),
('chasmosaurus','카스모사우루스','틈 도마뱀','아주 긴 프릴에 커다란 구멍이 두 개 뚫려 있었어요.',{'t':'cera','frill':'long','brow':0.3,'nose':0.2},'ochre:mottle:#3a6a8a','plains'),
('pachyrhinosaurus','파키리노사우루스','두꺼운 코 도마뱀','코 위에 뿔 대신 두툼한 혹이 있었어요. 추운 알래스카에서도 살았어요.',{'t':'cera','frill':'centro','brow':0,'nose':0,'boss':1},'slate:mottle:#c0a070','polar'),
('einiosaurus','에이니오사우루스','들소 도마뱀','코뿔이 병따개처럼 앞쪽 아래로 휘어 있었어요.',{'t':'cera','frill':'centro','brow':0,'nose':0.9,'curl':1},'rust:mottle:#e0b070','plains'),
('protoceratops','프로토케라톱스','첫 번째 뿔 얼굴','벨로키랍토르와 싸우다 함께 화석이 된 아주 유명한 화석이 있어요.',{'t':'cera','frill':'small','brow':0,'nose':0.1,'small':1},'sand:mottle:#8a5a30','desert'),
('psittacosaurus','프시타코사우루스','앵무새 도마뱀','앵무새 같은 부리에 꼬리에는 긴 털 같은 가시가 있었어요. 화석으로 몸 색깔도 알아냈대요.',{'t':'orni','stance':'biped','head':'parrot','quills':1},'brown:countershade:#3a2a1a','forest'),
('zuniceratops','주니케라톱스','주니족의 뿔 얼굴','눈 위에 뿔이 있는 뿔 공룡 가운데 가장 오래된 친구예요.',{'t':'cera','frill':'small','brow':0.8,'nose':0},'grey:mottle:#8a4a2a','plains'),
])
add('armor',[
('stegosaurus','스테고사우루스','지붕 도마뱀','등에 커다란 골판이 두 줄로 있고, 꼬리 가시로 알로사우루스 같은 사냥꾼을 막아 냈어요.',{'t':'stego','plates':'big'},'olive:mottle:#c0602a','forest'),
('kentrosaurus','켄트로사우루스','뾰족한 도마뱀','등 앞쪽엔 골판이, 뒤쪽엔 긴 가시가 줄지어 있었어요. 아프리카 탄자니아에서 발견됐어요.',{'t':'stego','plates':'spiky'},'sand:mottle:#5a3a20','forest'),
('tuojiangosaurus','투오지안고사우루스','퉈강 도마뱀','뾰족한 골판이 있는 중국의 스테고사우루스 친척으로, 부드러운 새싹과 고사리를 먹었어요.',{'t':'stego','plates':'pointed'},'rust:mottle:#e0c080','forest'),
('huayangosaurus','화양고사우루스','화양 도마뱀','스테고사우루스보다 훨씬 먼저 살았던 작은 골판 공룡이에요.',{'t':'stego','plates':'small'},'green:mottle:#d0b060','forest'),
('ankylosaurus','안킬로사우루스','붙어 있는 도마뱀','온몸이 뼈 갑옷으로 덮여 있고, 꼬리 끝에 무거운 곤봉이 있었어요.',{'t':'anky','club':1},'brown:plain:#c8a870','plains'),
('euoplocephalus','에우오플로케팔루스','잘 무장한 머리','눈꺼풀까지 뼈 갑옷이 있었다고 해요. 꼬리 곤봉도 있었어요.',{'t':'anky','club':1},'olive:plain:#b0a070','plains'),
('edmontonia','에드몬토니아','에드먼턴의 공룡','어깨에 앞으로 뻗은 커다란 가시가 있었어요. 꼬리 곤봉은 없었어요.',{'t':'anky','spikes':'shoulder'},'rust:plain:#e0c090','plains'),
('sauropelta','사우로펠타','도마뱀 방패','어깨와 목 옆으로 커다란 가시가 솟아 있었어요.',{'t':'anky','spikes':'neck'},'sand:plain:#7a5a30','plains'),
('gastonia','가스토니아','개스턴 씨의 공룡','몸 옆으로 날카로운 가시가 쭉 나 있었어요.',{'t':'anky','spikes':'side'},'grey:plain:#a08060','arid'),
('minmi','민미','민미 건널목(호주 지명)','호주에서 발견된 작은 갑옷 공룡으로, 갑옷이 제자리에 붙은 거의 완전한 화석이 나왔어요.',{'t':'anky','small':1},'green:plain:#c0b080','forest'),
('scelidosaurus','스켈리도사우루스','다리 도마뱀','갑옷 공룡 가운데 아주 오래된, 조상뻘 되는 공룡이에요.',{'t':'anky','slim':1},'teal:plain:#d8c8a0','coast'),
('polacanthus','폴라칸투스','가시가 많은','영국에서 발견됐고, 등과 꼬리에 가시와 갑옷이 많았어요.',{'t':'anky','spikes':'side'},'brown:plain:#d0b080','forest'),
('pinacosaurus','피나코사우루스','널빤지 도마뱀','아기 피나코사우루스 여러 마리가 함께 발견되어, 어릴 때 무리 지어 다녔을 거래요.',{'t':'anky','club':1,'small':1},'sand:plain:#7a5a3a','desert'),
])
add('orni',[
('parasaurolophus','파라사우롤로푸스','사우롤로푸스를 닮은','머리 뒤로 길게 뻗은 관 모양 볏으로 나팔 같은 소리를 냈을 거래요.',{'t':'orni','head':'duck','crest':'tube'},'olive:stripes:#c04a30','forest'),
('maiasaura','마이아사우라','착한 엄마 도마뱀','둥지에서 아기들을 정성껏 돌봤다는 증거가 발견된 공룡이에요.',{'t':'orni','head':'duck','crest':'small'},'green:mottle:#a0b060','plains'),
('edmontosaurus','에드몬토사우루스','에드먼턴 도마뱀','배 속에서 솔잎과 잔가지가 발견됐고, 피부가 남은 \'미라\' 화석도 있어요.',{'t':'orni','head':'duck','big':1},'grey:mottle:#5a5a4a','plains'),
('corythosaurus','코리토사우루스','코린트 투구 도마뱀','머리에 고대 그리스 투구 같은 둥근 볏이 있었어요.',{'t':'orni','head':'duck','crest':'helmet'},'brown:stripes:#d08030','plains'),
('lambeosaurus','람베오사우루스','램 씨의 도마뱀','머리 위에 손도끼처럼 생긴 볏이 있었어요.',{'t':'orni','head':'duck','crest':'hatchet'},'teal:stripes:#e0a040','plains'),
('hadrosaurus','하드로사우루스','튼튼한 도마뱀','세계에서 처음으로 뼈대를 세워 전시한 공룡이에요.',{'t':'orni','head':'duck','crest':'arch'},'sand:mottle:#6a4a2a','coast'),
('saurolophus','사우롤로푸스','볏 도마뱀','머리 뒤로 뾰족한 볏이 나 있었고, 캐나다와 몽골에서 모두 발견됐어요.',{'t':'orni','head':'duck','crest':'spike'},'rust:mottle:#3a2a1a','plains'),
('shantungosaurus','산둥고사우루스','산둥 도마뱀','오리주둥이 공룡 가운데 가장 커서, 몸길이가 15m나 됐어요.',{'t':'orni','head':'duck','big':1},'slate:mottle:#8a7a5a','plains'),
('iguanodon','이구아노돈','이구아나 이빨','엄지에 뾰족한 가시가 있었어요. 처음엔 이 가시를 코뿔로 잘못 알았대요.',{'t':'orni','head':'beak','thumb':1},'green:bands:#3a4a2a','forest'),
('ouranosaurus','오우라노사우루스','용감한 왕도마뱀','등에 돛처럼 높이 솟은 등줄기가 있었던 초식 공룡이에요.',{'t':'orni','head':'beak','sail':1,'thumb':1},'sand:stripes:#c04a2a','river'),
('muttaburrasaurus','무타부라사우루스','무타부라 도마뱀','코 위가 볼록 솟아 있었던 호주의 초식 공룡이에요.',{'t':'orni','head':'beak','crest':'bump','thumb':1},'grey:mottle:#7a6a4a','forest'),
('tenontosaurus','테논토사우루스','힘줄 도마뱀','꼬리가 아주 길었고, 데이노니쿠스와 같은 곳에서 함께 발견되곤 해요.',{'t':'orni','head':'beak','longtail':1},'ochre:bands:#6a4a20','forest'),
('hypsilophodon','힙실로포돈','높은 볏 이빨','작고 재빠르게 달렸어요. 옛날엔 나무 위에 살았다고 잘못 생각했대요.',{'t':'orni','stance':'biped','head':'small'},'green:stripes:#d8d0a0','forest'),
('leaellynasaura','리엘리나사우라','리엘린의 도마뱀','길고 어두운 겨울이 있는 남쪽 땅에 살았고, 꼬리가 몸보다 훨씬 길었어요.',{'t':'orni','stance':'biped','head':'small','longtail':2},'brown:bands:#e8e0c8','polar'),
('heterodontosaurus','헤테로돈토사우루스','서로 다른 이빨 도마뱀','풀을 먹는 공룡인데도 송곳니처럼 생긴 이빨이 있었어요.',{'t':'orni','stance':'biped','head':'small','fangs':1,'quills':1},'rust:stripes:#3a2010','arid'),
])
add('pachy',[
('pachycephalosaurus','파키케팔로사우루스','두꺼운 머리 도마뱀','머리뼈가 두꺼운 돔 모양이고, 둘레에 혹과 가시가 있었어요.',{'t':'pachy','dome':'dome'},'brown:stripes:#d09040','plains'),
('stygimoloch','스티기몰로크','전설 속 강의 괴물','머리에 긴 가시가 있었는데, 요즘은 어린 파키케팔로사우루스였을 거라고 생각해요.',{'t':'pachy','dome':'spiky'},'rust:stripes:#2a1a10','plains'),
('dracorex','드라코렉스','용의 왕','머리에 돔 대신 용처럼 뾰족한 가시와 혹이 가득했어요.',{'t':'pachy','dome':'flat'},'teal:stripes:#d0a040','plains'),
('stegoceras','스테고케라스','뿔 지붕','작은 박치기 공룡으로, 단단한 돔 머리를 가졌어요.',{'t':'pachy','dome':'small'},'sand:spots:#6a4a2a','plains'),
])
KOREA=[
dict(id='koreaceratops',ko='코리아케라톱스',en='Koreaceratops',cat='korea',meaning='한국의 뿔 얼굴',fact='경기도 화성에서 발견된 뿔 공룡의 조상이에요. 꼬리뼈가 높이 솟아 있어서 헤엄을 쳤을지도 모른대요.',period='백악기 전기',ma='1억 1300만~1억 50만 년 전',found=['대한민국 경기도 화성'],diet='초식',body={'t':'cera','frill':'small','brow':0,'nose':0,'small':1,'tailfin':1},col='ochre:mottle:#6a4020',hab='river',src='PBDB (Lee et al. 2011)'),
dict(id='koreanosaurus',ko='코리아노사우루스',en='Koreanosaurus',cat='korea',meaning='한국 도마뱀',fact='전라남도 보성에서 발견됐어요. 앞다리가 튼튼해서 굴을 팠을지도 모른대요.',period='백악기 후기',ma='8360만~7220만 년 전',found=['대한민국 전라남도 보성'],diet='초식',body={'t':'orni','stance':'biped','head':'small','strongarms':1},col='brown:stripes:#e0c8a0',hab='forest',src='PBDB (Huh et al. 2011)'),
dict(id='pukyongosaurus',ko='부경고사우루스',en='Pukyongosaurus',cat='korea',meaning='부경(부경대학교) 도마뱀',fact='경상남도 하동에서 발견된, 우리나라에서 처음 이름이 붙은 목 긴 공룡이에요.',period='백악기 전기',ma='',found=['대한민국 경상남도 하동'],diet='초식',body={'t':'sauro','neck':'mid','head':'camara'},col='grey:mottle:#4a4a40',hab='forest',src='Dong et al. 2001'),
]
PER={'Late Cretaceous':'백악기 후기','Early Cretaceous':'백악기 전기','Late Jurassic':'쥐라기 후기','Mid Jurassic':'쥐라기 중기','Early Jurassic':'쥐라기 전기','Late Triassic':'트라이아스기 후기'}
def ma(n):
    n=int(n); e,r=divmod(n,100)
    if e==0: return f"{r*100}만"
    return f"{e}억 {r*100}만" if r else f"{e}억"
def when(s):
    m=re.match(r'(.*?),\s*([\d–]+) million',s)
    per=PER.get(m.group(1).strip(),m.group(1))
    nums=m.group(2).split('–')
    return per, '~'.join(ma(x) for x in nums)+' 년 전'
DIET={'carnivorous':'육식','herbivorous':'초식','omnivorous':'잡식','unknown':'잘 몰라요'}
out=[]
for slug,(cat,ko,mean,fact,body,col,hab) in K.items():
    x=d[slug]; per,mas=when(x['when'])
    L=float(x['length'].split()[0]) if x.get('length') else None
    W=float(x['weight'].split()[0]) if x.get('weight') else None
    out.append(dict(id=slug,ko=ko,en=x['name'],cat=cat,meaning=mean,fact=fact,period=per,ma=mas,found=countries(x['found']),diet=DIET.get(x.get('diet'),'잘 몰라요'),len=L,wt=W,body=body,col=col,hab=hab,src='NHM Dino Directory'))
for k in KOREA: k.update(len=None,wt=None); out.append(k)
assert len(out)==100, len(out)
for o in out:
    if not o['found']: print('NO FOUND',o['id'])
CATS=[
 dict(id='carn',ko='육식 공룡',emoji='🦖',color='#E76F51',rep='tyrannosaurus',intro='날카로운 이빨과 튼튼한 뒷다리로 다른 동물을 사냥한 공룡들이에요. 물가에서 물고기를 잡던 공룡도 있어요.'),
 dict(id='feath',ko='깃털 공룡',emoji='🪶',color='#9B5DE5',rep='velociraptor',intro='몸에 깃털이 있었던 작고 날쌘 공룡들이에요. 지금의 새들은 바로 이 공룡들의 후손이에요!'),
 dict(id='sauro',ko='목이 긴 공룡',emoji='🦕',color='#2A9D8F',rep='brachiosaurus',intro='아주 긴 목과 꼬리를 가진 거대한 초식 공룡들이에요. 땅 위에 살았던 동물 중 가장 컸어요.'),
 dict(id='cera',ko='뿔 공룡',emoji='🦏',color='#F4A261',rep='triceratops',intro='머리에 뿔과 커다란 프릴이 있는 초식 공룡들이에요. 앵무새 같은 부리로 식물을 먹었어요.'),
 dict(id='armor',ko='갑옷 공룡',emoji='🛡️',color='#8D99AE',rep='ankylosaurus',intro='등에 골판이나 단단한 뼈 갑옷, 가시를 달고 몸을 지킨 초식 공룡들이에요.'),
 dict(id='orni',ko='오리주둥이·초식 공룡',emoji='🦆',color='#90BE6D',rep='parasaurolophus',intro='오리 같은 넓은 주둥이나 부리로 식물을 먹은 공룡들이에요. 머리에 멋진 볏이 있는 친구도 많아요.'),
 dict(id='pachy',ko='박치기 공룡',emoji='💥',color='#F15BB5',rep='pachycephalosaurus',intro='머리뼈가 두껍고 단단한 공룡들이에요. 돔처럼 둥근 머리와 가시가 특징이에요.'),
 dict(id='korea',ko='우리나라 공룡',emoji='🇰🇷',color='#4361EE',rep='koreaceratops',intro='우리나라에서도 공룡 화석이 발견됐어요! 경상남도 고성에는 공룡 발자국 화석도 아주 많답니다.'),
]
js='/* 자동 생성: NHM Dino Directory(런던 자연사박물관) + PBDB 자료 */\nwindow.DINO_CATS='+json.dumps(CATS,ensure_ascii=False)+';\nwindow.DINOS='+json.dumps(out,ensure_ascii=False,indent=0)+';\n'
open('app/src/main/assets/www/data.js','w').write(js)
import collections;print(collections.Counter(o['cat'] for o in out)); print(out[0]); print([ (o['id'],o['ma']) for o in out if o['id'] in ('patagotitan','supersaurus','tyrannosaurus','herrerasaurus')])
