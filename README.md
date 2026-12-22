# Stance Studio 포트폴리오

## 사진 올리는 법
1. `photos/` 안의 카테고리 폴더에 사진을 넣는다
   (`still-life`, `cosmetics`, `fashion`, `personal/tokyo`, `personal/seongnam`)
2. GitHub에 push → Netlify가 자동으로 `node build.js`를 실행해 갤러리에 반영
   (직접 확인하려면 컴퓨터에서 `node build.js` 후 `python3 -m http.server`)
- 표시 순서는 파일 이름 순서입니다 → `01.jpg`, `02.jpg`, `03.jpg` …
- 사진은 긴 변 2000px 이하, 한 장 500KB~1MB 이하로 줄여서 넣으면 빠릅니다.
- `photos/` 안의 `sample-*.jpg`는 예시이니 삭제하세요.

## 이름·연락처·지도 수정
`site.config.js` 하나만 수정하면 됩니다. (이름, 소개 문구, 메뉴, 이메일, 인스타, 주소, 지도 좌표)

## 하위 메뉴 추가
`site.config.js`의 `children`에 `{ folder: "폴더이름", label: "화면 이름" }`을 추가하고,
`photos/상위폴더/폴더이름/` 폴더를 만들어 사진을 넣으면 됩니다. 다른 메뉴에도 같은 방식으로 `children`을 붙일 수 있어요.

## 네이버지도
- 네이버 클라우드 플랫폼 > Maps > Application > "Web 서비스 URL"에 실제 사이트 주소를 모두 등록
  (예: https://leeyongin.com, https://www.leeyongin.com, https://내사이트.netlify.app)
- 주소는 자동으로 좌표 변환됩니다 (`geocodeQuery`). 네이버 클라우드 Application에서 Maps의 Web Dynamic Map과 Geocoding을 모두 체크해야 합니다.
- 자동 변환이 실패하면 `lat`, `lng`의 좌표가 대신 쓰입니다.
- Client Secret은 사이트 코드에 넣지 않습니다.
