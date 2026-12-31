/* ─────────────────────────────────────────────────────────────
   cavinty1216 · LINKS — data.js
   이 파일 하나만 고치면 링크트리 내용이 바뀝니다.

   · 링크 추가   : links 배열에 { ... } 한 덩어리를 복사해 붙여넣기
   · 링크 숨기기 : visible: false
   · 순서         : 배열에 적힌 순서 그대로 화면에 나옵니다
   · 아이콘       : icon 은 swing | drive | aura | gravity | clash | link

   페이지 오른쪽 위 '편집' 버튼에서도 고칠 수 있고, 거기의
   'data.js 복사' 로 지금 내용을 이 형식 그대로 다시 만들 수 있습니다.
   ───────────────────────────────────────────────────────────── */
window.LINKS_CONFIG = {
  // Google 시트 + Apps Script 웹 앱 주소 (설정은 gas/README.md 참고)
  // · 비워 두면: data.js + 이 브라우저의 localStorage 만 사용 (로컬 모드)
  // · 주소를 넣으면: 페이지를 열 때마다 시트에서 최신 프로필·링크를 불러와
  //   모든 방문자에게 똑같이 보여줍니다 (못 불러오면 data.js 값으로 폴백)
  // 편집 → 원격 동기화 에서 연결한 URL 도 같은 역할을 해요 (그 브라우저에만 저장).
  // 지금은 cavinty1216 links 시트(gas/Code.gs 배포 v1)가 연결되어 있습니다.
  remoteEndpoint: "https://script.google.com/macros/s/AKfycbzFhXRyWHVwkP8UiGZ3ior7PRR-Hlx3FqpcTwWEwSnbafVIo38UYxAVLtiwj79_FdEy/exec",

  profile: {
    name: "cavinty1216",
    role: "AI · Web · Game Builder",
    bio: {
      ko: "웹 앱, 3D 게임, AI 실험을 만듭니다.",
      en: "Building web apps, 3D games & AI experiments."
    },
    status: "Open to build · 2027"
  },

  // 상단 빠른 버튼 (icon: github | itch | link)
  socials: [
    { id: "github", label: "GitHub", url: "https://github.com/cavinty1216", icon: "github" },
    { id: "itch", label: "itch.io", url: "https://cavinty1216.itch.io", icon: "itch" }
  ],

  links: [
    {
      id: "web-swinger",
      title: "WEB SWINGER",
      tag: "3D Game",
      icon: "swing",
      url: "https://cavinty1216.github.io/web-swinger/",
      desc: {
        ko: "골든아워 도시를 가로지르는 3D 웹스윙 아케이드 — 로프 물리, 부스트 링, 웹 짚.",
        en: "Golden-hour 3D web-swinging arcade — rope physics, boost rings and web zip."
      },
      visible: true
    },
    {
      id: "manual-clutch-drive",
      title: "MANUAL CLUTCH DRIVE",
      tag: "3D · AI Sim",
      icon: "drive",
      url: "https://cavinty1216.github.io/manual-clutch-drive/",
      desc: {
        ko: "반클러치 수동변속 3D 드라이빙 — 실시간 AI 코치와 라이벌 배틀.",
        en: "3D manual-clutch driving sim with a live AI coach and an adaptive rival."
      },
      visible: true
    },
    {
      id: "aura-lyrics",
      title: "Aura Lyrics",
      tag: "Web App",
      icon: "aura",
      url: "https://cavinty1216.github.io/aura-lyrics/",
      desc: {
        ko: "실시간 발광 가사와 테두리 앰비언트 조명이 흐르는 음악 웹앱.",
        en: "Real-time glowing lyrics and ambient rim light for your music."
      },
      visible: true
    },
    {
      id: "gravity-shift",
      title: "Gravity Shift",
      tag: "Game Jam",
      icon: "gravity",
      url: "https://cavinty1216.itch.io/gravity-shift",
      desc: {
        ko: "중력을 뒤집는 퍼즐 아케이드 — GitHub Game Off 2026 출품작.",
        en: "Gravity-flipping arcade — a GitHub Game Off 2026 entry."
      },
      visible: true
    },
    {
      id: "crimson-clash",
      title: "CRIMSON CLASH",
      tag: "2D Game",
      icon: "clash",
      url: "https://cavinty1216.github.io/crimson-clash/",
      desc: {
        ko: "합(Clash) 코인 토스로 맞붙는 턴제 보스 러시 프로토타입.",
        en: "Turn-based boss rush prototype built around Clash coin tosses."
      },
      visible: true
    }
  ]
};
