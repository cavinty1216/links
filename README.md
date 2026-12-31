# cavinty1216 · links

다크 미니멀 개발자 포트폴리오 겸 링크트리 — 정적 페이지, 외부 라이브러리·추적 스크립트 0.
**라이브:** https://cavinty1216.github.io/links/
**Google 시트 연결됨:** `data.js` 의 `remoteEndpoint` 가 `cavinty1216 links` 시트의 Apps Script 웹 앱(v1)을 가리킵니다. 이제 이 시트가 공개 내용의 원본이에요 — 편집 → 관리자 PIN(시트 `config` 탭 B2, 저장소에는 없음) → **시트에 저장 (전체 공개)** 로 반영합니다. 연결 없이도 로컬 모드로 똑같이 동작합니다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 마크업 |
| `style.css` | 다크 미니멀 스타일 |
| `data.js` | **기본 데이터** — 프로필·소셜·링크 목록 (여기만 고치면 됩니다) |
| `app.js` | 렌더링 + 편집 모드(localStorage) + 내보내기/가져오기 + Google 시트 동기화 |
| `gas/Code.gs` | Google Apps Script 백엔드 (시트 읽기/쓰기, PIN 검증) |
| `gas/README.md` | Google 시트 연동 1분 설정 가이드 |
| `.nojekyll` | GitHub Pages Jekyll 처리 건너뛰기 |

## 링크 추가·수정 — 방법 두 가지

### 1) 페이지에서 직접 (편집 모드)
오른쪽 위 연필 아이콘(`편집`) → 패널에서
- **프로필**: 표시 이름 · 부제 · 한 줄 소개(KO/EN) · 상태 뱃지
- **링크**: 탭해서 수정 / 눈 아이콘으로 숨김·보이기 / `↑` `↓` 로 순서 변경 / 휴지통으로 삭제
- **새 링크 추가**: 제목 · URL(`http://`/`https://`만) · 한 줄 설명(KO/EN) · 카테고리 태그
- **기본값 복원** (확인 대화상자 후 `data.js` 기본값으로 되돌림)

바꾼 내용은 **이 브라우저의 localStorage에만** 즉시 저장되고, 새로고침해도 유지돼요.
**다른 방문자 화면에는 자동 반영되지 않습니다** — 그건 아래 두 방법 중 하나로 반영하세요.

### 2) `data.js` 를 저장소에 반영 (모든 방문자에게 보이기)
편집 → `내보내기 · 가져오기` 에서
- `data.js 복사` / `data.js 다운로드` → 받은 내용을 저장소 루트의 `data.js` 에 그대로 덮어쓰기 → commit & push
- `JSON 내보내기` / `JSON 가져오기` → 편집 내용을 파일로 백업하거나 다른 기기로 옮기기

또는 `data.js` 를 직접 열어 `links` 배열에 항목을 복사해 넣어도 됩니다:

```js
{
  id: "my-new-link",
  title: "MY NEW APP",
  tag: "Web App",
  icon: "link",            // swing | drive | aura | gravity | clash | link
  url: "https://example.com/",
  desc: { ko: "한 줄 설명", en: "One-line description" },
  visible: true            // false 면 숨김
}
```

### 3) Google 시트 + Apps Script — 실시간 공개 (선택)
`gas/Code.gs` 를 Google Apps Script(deployment: 웹 앱 / 모든 사용자)에 붙이고 배포한 뒤,
편집 → **원격 동기화 (Google 시트)** 에서 웹 앱 URL을 연결하면:

- 페이지를 열 때마다 시트에서 최신 프로필·링크를 불러와 **모든 방문자가 같은 내용**을 봅니다 (실패하면 `data.js` 폴백)
- 관리자 PIN(시트 `config` 탭에 최초 실행 시 무작위 6자리로 자동 생성, 코드에 하드코딩 없음)을 넣고
  **시트에 저장 (전체 공개)** 를 누르면 `doPost` → 시트 전체 덮어쓰기 → 다른 사람 화면에도 즉시 반영
- 배지: **● 로컬 모드** / **● 시트 연결됨**
- 모두에게 기본으로 시트를 보여주려면 `data.js` 의 `remoteEndpoint` 에 그 URL을 적어 두면 됩니다
  (연결한 뒤 `data.js 복사` 를 하면 이 값이 함께 찍혀 나옵니다)

설정 방법(시트 만들기 → Apps Script 붙여넣기 → 배포 → URL 복사 → 연결 → PIN → 저장)은 **[gas/README.md](gas/README.md)** 에 있습니다.
연결하지 않아도 아래 로컬 모드가 그대로 오늘 완벽히 동작합니다.

## 보안·접근성

- 사용자 입력 텍스트는 전부 `textContent` / DOM 노드 생성으로만 그립니다 (innerHTML은 코드에 박힌 SVG 아이콘 전용).
- 링크 URL은 `http:` / `https:` 프로토콜만 허용하고, `javascript:` · `data:` 등은 거부합니다 (프런트·Apps Script 양쪽 검증).
- Google 시트 백엔드는 PIN이 맞을 때만 쓰기(doPost)를 허용하고, `LockService`로 동시 쓰기를 막으며, 셀을 텍스트 서식으로 써서 수식 삽입을 막습니다. 관리자 PIN은 브라우저에 저장하지 않습니다.
- `prefers-reduced-motion: reduce` 존중, 모달 포커스 트랩·Esc 닫기, 버튼 `aria-label`, 카드 `target="_blank" rel="noopener noreferrer"`.
- 공개 페이지에는 실명·학교·전화번호·이메일·생년월일 등 개인정보를 넣지 않았습니다 (표시 이름 `cavinty1216` 만).
