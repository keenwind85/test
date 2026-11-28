# 콩이와 공룡 친구들 (공룡 동화책)

아이와 함께 보는 터치형 공룡 동화책 Android 앱입니다.

- 표지: 커다란 알을 세 번 톡톡 → 아기 공룡 '콩이' 탄생
- 공룡 8마리 페이지: 티라노사우루스, 트리케라톱스, 브라키오사우루스, 스테고사우루스, 프테라노돈(익룡), 안킬로사우루스, 파라사우롤로푸스, 마이아사우라
- 공룡/나무/풀/해/바다/알 등을 누르면 움직이고 소리 내고 말해요
- 한국어 읽어주기(기기 TTS), 스티커북, 마지막에 공룡 퀴즈
- 넘기기: 화살표 버튼 또는 좌우로 밀기

## 설치
`dist/DinoStory-1.0.apk` 를 태블릿에서 열어 설치 (출처를 알 수 없는 앱 허용 필요).

## 빌드
```
./gradlew assembleRelease   # app/build/outputs/apk/release/app-release.apk
```
화면은 `app/src/main/assets/www/` 의 HTML/JS(SVG 그림, Web Audio 효과음)로 되어 있어 브라우저로 `index.html`을 열어 미리 볼 수도 있습니다.

글꼴: Jua (SIL Open Font License, `OFL-Jua.txt`).
