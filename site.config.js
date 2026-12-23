// ============================================================
//  사이트 설정 — 여기만 고치면 됩니다
// ============================================================
window.SITE = {
  name: "Stance Studio",
  tagline: "Still-Life Photography",

  copyright: "© 2019 Stance Studio. All rights reserved.",
  // 사진 표시 순서(기본값): "desc" = 번호가 높은 것부터(10, 9, 8 …), "asc" = 낮은 것부터(1, 2, 3 …)
  // 메뉴마다 따로 정하려면 아래 categories 항목에 photoOrder를 넣으면 그 값이 우선합니다.
  photoOrder: "desc",

  // 메뉴 (folder = photos/ 아래 폴더 이름, label = 화면에 보이는 이름, children = 하위 메뉴)
  categories: [
    { folder: "still-life", label: "Still Life" },
    { folder: "cosmetics",  label: "Cosmetics"  },
    { folder: "fashion",    label: "Fashion"    },
    { folder: "personal",   label: "Personal",
      photoOrder: "asc",   // 이 메뉴만 번호 낮은 것부터 (메뉴별로 "asc"/"desc" 지정 가능)
      // 하위 메뉴: photos/personal/tokyo, photos/personal/seongnam 폴더와 연결됩니다
      children: [
        { folder: "tokyo",    label: "Tokyo"    },
        { folder: "seongnam", label: "Seongnam" }
      ]
    }
  ],

  contact: {
    email: "stancestudio2019@gmail.com",
    instagram: "https://www.instagram.com/stance_studio_/",
    instagramLabel: "@stance_studio_",

    // 스튜디오 주소 (화면에 표시, 비워두면 숨김)
    address: "서울특별시 강남구 언주로150길 48-2 지하 1층",

    // 네이버지도 — 지도에 표시할 위치 (네이버지도에서 장소 우클릭 → 좌표 복사)
    map: {
      // 주소를 좌표로 자동 변환해서 표시합니다 (지하 1층 같은 상세 표기는 뺀 주소)
      geocodeQuery: "서울특별시 강남구 언주로150길 48-2",
      // 자동 변환이 실패할 때 대신 쓰는 좌표 (임시값: 서울 시청) — 필요하면 실제 좌표로 교체
      lat: 37.5666103,
      lng: 126.9783882,
      zoom: 16,
      markerTitle: "Stance Studio"
    }
  },

  // 네이버 클라우드 플랫폼 Maps의 Client ID (공개되어도 되는 값)
  // ※ Client Secret은 절대 여기에 넣지 마세요.
  naverClientId: "wlhmzfqapt"
};
