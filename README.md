# 김레오가 좋아하는 게임들 (레오의 게임들)

레오를 위한 터치형 그림책 게임 모음 Android 앱입니다.

| 시리즈 | 친구 수 | 분류 |
|---|---|---|
| 🦕 공룡 대탐험 | 100 | 육식, 깃털, 목이 긴, 뿔, 갑옷, 오리주둥이·초식, 박치기, 우리나라 공룡 |
| 🐞 곤충 대탐험 | 50 | 딱정벌레, 나비와 나방, 잠자리, 벌과 개미, 풀숲 곤충, 매미·물가 곤충 |
| 🐳 바다 대탐험 | 52 | 상어와 가오리, 고래와 바다 포유류, 바닷물고기, 문어와 오징어, 게와 새우, 해파리와 바다 바닥 친구들, 바다거북과 친구들 |
| 🌱 식물 대탐험 | 준비 중 | |

모든 시리즈 공통: 표지(알 깨기) → 게임 고르기 → 시리즈 지도 → 무리별 페이지 → 도감(스티커) · 퀴즈.
친구를 누르면 몸 구조에 맞게 움직이고 소리 내며 레오에게 말을 걸어요. 한국어 읽어주기(기기 TTS).

## 자료 출처
- 공룡: 런던 자연사박물관 Dino Directory, Paleobiology Database (`tools/nhm_fetch.py`, `tools/build_data.py`)
- 곤충: 국립생물자원관(한반도의 생물다양성), 런던 자연사박물관, UF/IFAS, Animal Diversity Web 등 (`tools/data/insect.json`의 `src`)
- 바다생물: NOAA Fisheries, FishBase, SeaLifeBase, 플로리다 자연사박물관, 호주 박물관 등 (`tools/data/sea.json`의 `src`)

## 구조 (`app/src/main/assets/www/`)
- `app.js` 공통 엔진(페이지, 터치, 읽어주기, 스티커, 퀴즈, 도감)
- `packs/*.js` 시리즈 등록 (`window.PACKS`), `packs/creature.js`는 생물 시리즈 공통 틀
- 그림: `dinoart.js`(공룡, 공통 붓), `insectart.js`, `seaart.js`, `art.js`(콩이, 알)
- 데이터: `data.js`(공룡), `insectdata.js`, `seadata.js` ← `python3 tools/build_packs.py`

### 새 시리즈 추가하기 (예: 식물)
1. `tools/data/<id>.json`(조사 자료: ko, sci, measure, len_cm, diet, habitat, range, fact, src) 와
   `tools/data/<id>_meta.json`(분류 + 종별 그림 정보) 작성 → `build_packs.py`에 등록 후 실행
2. `<id>art.js`에 `draw/place/mini/scene` 구현
3. `packs/<id>.js`에서 `makeCreaturePack({...})` 호출, `index.html`에 스크립트 추가
4. `app.js`의 `SOON` 목록에서 준비 중 카드 제거

## 설치 / 빌드
- 설치: `dist/LeoGames-3.0.apk`
- 빌드: `./gradlew assembleRelease`
- 미리보기: 브라우저로 `app/src/main/assets/www/index.html`

글꼴: Jua (SIL Open Font License, `OFL-Jua.txt`).
