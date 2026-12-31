# cavinty1216 · links

다크 미니멀 개발자 포트폴리오 겸 링크트리 — 정적 페이지, 외부 라이브러리·추적 스크립트 0.
**라이브:** https://cavinty1216.github.io/links/

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 마크업 |
| `style.css` | 다크 미니멀 스타일 |
| `data.js` | **기본 데이터** — 프로필·소셜·링크 목록 (여기만 고치면 됩니다) |
| `app.js` | 렌더링 + 편집 모드(localStorage) + 내보내기/가져오기 |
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

### 3) 원격 JSON (선택 — Google 시트 연동 슬롯)
`data.js` 상단의 `remoteEndpoint` 에 `https://...` 주소(Google Apps Script 웹앱 JSON 등)를 넣으면
페이지가 시작할 때 그 주소에서 같은 모양의 JSON을 불러와 기본값으로 사용합니다.
비어 있으면 `data.js` + 브라우저 저장만 사용합니다. (현재 빈 값 · 미연동)

## 보안·접근성

- 사용자 입력 텍스트는 전부 `textContent` / DOM 노드 생성으로만 그립니다 (innerHTML은 코드에 박힌 SVG 아이콘 전용).
- 링크 URL은 `http:` / `https:` 프로토콜만 허용하고, `javascript:` · `data:` 등은 거부합니다.
- `prefers-reduced-motion: reduce` 존중, 모달 포커스 트랩·Esc 닫기, 버튼 `aria-label`, 카드 `target="_blank" rel="noopener noreferrer"`.
- 공개 페이지에는 실명·학교·전화번호·이메일·생년월일 등 개인정보를 넣지 않았습니다 (표시 이름 `cavinty1216` 만).
