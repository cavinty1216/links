/* ═══════════════════════════════════════════════════════════════
   cavinty1216 · LINKS — app.js
   Renders the link tree from data.js, plus a local edit mode
   (localStorage) with JSON / data.js export & import.
   No dependencies. All user text is rendered via textContent.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const STATE_KEY = 'cavinty1216.links.state.v1';
  const LANG_KEY = 'cavinty1216.links.lang';
  const REMOTE_KEY = 'cavinty1216.links.remote.v1';
  const FALLBACK_NAME = 'cavinty1216';
  const TAG_SUGGESTIONS = ['3D Game', 'Web App', 'Game Jam', 'AI · Sim', '2D Game', 'Social', 'Link'];

  /* ── i18n ─────────────────────────────────────────────────── */
  const I18N = {
    ko: {
      edit: '편집',
      share: '링크 복사',
      shareDone: '링크를 복사했어요',
      shareDoneShort: '복사됨',
      shareFail: '복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요.',
      empty: '보이는 링크가 아직 없어요.',
      emptyCta: '편집에서 링크 추가하기',
      editorTitle: '링크 편집',
      editorSub: '이 브라우저에만 저장돼요 · 바꾸면 바로 반영',
      close: '닫기',
      secProfile: '프로필',
      lblName: '표시 이름',
      lblRole: '부제 · 역할',
      lblBioKo: '한 줄 소개 (한국어)',
      lblBioEn: '한 줄 소개 (English)',
      lblStatus: '상태 뱃지',
      secLinks: '링크 (탭해서 수정 · ↑↓로 순서)',
      secAdd: '새 링크 추가',
      lblTitle: '제목',
      lblUrl: 'URL (http:// 또는 https://)',
      lblDescKo: '한 줄 설명 (한국어)',
      lblDescEn: '한 줄 설명 (English, 선택)',
      lblTag: '카테고리 태그 (선택)',
      phTitle: '예: MY NEW APP',
      phUrl: 'https://...',
      phDesc: '짧게 한 줄로',
      phDescEn: 'One short line (optional)',
      phTag: '예: Web App',
      btnAdd: '추가',
      btnSave: '저장',
      btnCancel: '취소',
      errTitle: '제목을 입력해 주세요.',
      errUrl: 'http:// 또는 https:// 주소만 넣을 수 있어요.',
      added: '링크를 추가했어요',
      saved: '저장했어요',
      deleted: '링크를 삭제했어요',
      hide: '숨기기',
      show: '보이기',
      hideDone: '숨겼어요 — 방문자 화면에서 빠져요',
      showDone: '다시 보이게 했어요',
      moveUp: '위로',
      moveDown: '아래로',
      deleteLink: '삭제',
      deleteTitle: '이 링크를 삭제할까요?',
      deleteMsg: function (title) { return '“' + title + '” 을(를) 목록에서 뺍니다.'; },
      deleteOk: '삭제',
      secData: '내보내기 · 가져오기',
      dataNote: '이 기기 브라우저에 즉시 저장됩니다. 모든 방문자에게 보이게 하려면 아래 data.js 복사/다운로드로 저장소 파일에 반영하거나 Google 시트를 연결하세요.',
      btnCopyDataJs: 'data.js 복사',
      btnDownloadDataJs: 'data.js 다운로드',
      btnExportJson: 'JSON 내보내기',
      btnImportJson: 'JSON 가져오기',
      copiedDataJs: 'data.js를 복사했어요 — 저장소의 data.js에 붙여넣으면 돼요',
      downloadedDataJs: 'data.js 파일을 내려받았어요',
      exportedJson: 'JSON 파일을 내려받았어요',
      imported: function (n) { return '가져왔어요 · 링크 ' + n + '개'; },
      importFailed: 'JSON을 읽지 못했어요. 내보낸 파일인지 확인해 주세요.',
      copyFail: '복사하지 못했어요.',
      secReset: '초기화',
      btnReset: '기본값 복원',
      resetTitle: '기본값으로 되돌릴까요?',
      resetMsg: function (n) { return '이 기기에 저장된 편집 내용이 사라지고, 처음 링크 ' + n + '개와 프로필로 돌아갑니다.'; },
      resetOk: '복원',
      resetDone: '기본값으로 되돌렸어요',
      secSync: '원격 동기화 (Google 시트)',
      badgeLocal: '로컬 모드',
      badgeRemote: '시트 연결됨',
      badgeConnecting: '연결 중…',
      detailLocal: '이 브라우저에만 저장돼요 — 방문자에게 공개하려면 data.js로 내보내세요',
      detailRemote: 'Google 시트에서 불러왔어요 · 방문자 모두 같은 내용을 봐요',
      detailEmpty: '시트가 연결됐지만 아직 비어 있어요 — 편집 후 "시트에 저장"을 누르면 공개돼요',
      detailLoading: 'Google 시트에서 불러오는 중…',
      detailFail: '시트에 연결하지 못했어요 — data.js 기본값을 보여줘요',
      lblSyncUrl: 'Apps Script 웹 앱 URL',
      phSyncUrl: 'https://script.google.com/macros/s/.../exec',
      btnSyncConnect: '연결하고 불러오기',
      btnSyncDisconnect: '연결 해제',
      btnSyncPush: '시트에 저장 (전체 공개)',
      lblPin: '관리자 PIN (Google 시트 config 탭에 있어요)',
      phPin: 'PIN',
      syncNote: '시트를 연결하면 방문자 모두가 같은 내용을 봐요. PIN은 시트 config 탭에 자동으로 만들어지고, PIN을 넣고 저장을 누르면 지금 화면이 모든 방문자에게 바로 공개됩니다.',
      syncUrlInvalid: 'https://script.google.com/macros/s/.../exec 주소를 넣어 주세요.',
      syncConnected: '시트에 연결됐어요 — 불러왔어요',
      syncConnectedEmpty: '연결됐어요. 시트가 비어 있어 data.js 값을 보여줘요',
      syncConnectFail: '불러오지 못했어요 — URL과 배포 설정("모든 사용자")을 확인해 주세요',
      syncDisconnected: '연결을 해제했어요 — 로컬 모드로 돌아왔어요',
      syncNoUrl: '먼저 Apps Script URL을 연결해 주세요',
      syncPinNeeded: '관리자 PIN을 입력해 주세요',
      syncPushed: '시트에 저장했어요 — 이제 모든 방문자가 봐요',
      syncBadPin: 'PIN이 시트 값과 달라요',
      syncPinNotSet: '시트에 PIN이 아직 없어요 — 시트 config 탭을 확인해 주세요',
      syncFail: '저장하지 못했어요 — 연결과 PIN을 확인해 주세요',
      resetTitleRemote: '시트에 공개된 내용으로 되돌릴까요?',
      resetMsgRemote: '이 기기에 저장된 편집 내용이 사라지고, 지금 시트에 공개된 프로필·링크로 돌아갑니다.'
    },
    en: {
      edit: 'Edit',
      share: 'Copy link',
      shareDone: 'Link copied',
      shareDoneShort: 'Copied',
      shareFail: "Couldn't copy — copy the link from the address bar instead.",
      empty: 'No visible links yet.',
      emptyCta: 'Add one in Edit',
      editorTitle: 'Edit links',
      editorSub: 'Saved in this browser only · changes apply live',
      close: 'Close',
      secProfile: 'Profile',
      lblName: 'Display name',
      lblRole: 'Role line',
      lblBioKo: 'Short bio (Korean)',
      lblBioEn: 'Short bio (English)',
      lblStatus: 'Status badge',
      secLinks: 'Links (tap to edit · ↑↓ to reorder)',
      secAdd: 'Add a link',
      lblTitle: 'Title',
      lblUrl: 'URL (http:// or https://)',
      lblDescKo: 'One-line description (Korean)',
      lblDescEn: 'One-line description (English, optional)',
      lblTag: 'Category tag (optional)',
      phTitle: 'e.g. MY NEW APP',
      phUrl: 'https://...',
      phDesc: 'One short line',
      phDescEn: 'One short line (optional)',
      phTag: 'e.g. Web App',
      btnAdd: 'Add',
      btnSave: 'Save',
      btnCancel: 'Cancel',
      errTitle: 'Please enter a title.',
      errUrl: 'Only http:// or https:// addresses are allowed.',
      added: 'Link added',
      saved: 'Saved',
      deleted: 'Link removed',
      hide: 'Hide',
      show: 'Show',
      hideDone: 'Hidden — gone from the public page',
      showDone: 'Visible again',
      moveUp: 'Move up',
      moveDown: 'Move down',
      deleteLink: 'Delete',
      deleteTitle: 'Delete this link?',
      deleteMsg: function (title) { return '“' + title + '” will be removed from the list.'; },
      deleteOk: 'Delete',
      secData: 'Export · import',
      dataNote: 'Saved to this browser right away. To show your changes to every visitor, paste the copied/downloaded data.js over the repository file, or connect a Google Sheet.',
      btnCopyDataJs: 'Copy data.js',
      btnDownloadDataJs: 'Download data.js',
      btnExportJson: 'Export JSON',
      btnImportJson: 'Import JSON',
      copiedDataJs: 'data.js copied — paste it over data.js in the repo',
      downloadedDataJs: 'data.js downloaded',
      exportedJson: 'JSON file downloaded',
      imported: function (n) { return 'Imported · ' + n + ' links'; },
      importFailed: "Couldn't read that JSON — use a file exported from here.",
      copyFail: "Couldn't copy.",
      secReset: 'Reset',
      btnReset: 'Restore defaults',
      resetTitle: 'Restore the defaults?',
      resetMsg: function (n) { return 'Edits saved in this browser are cleared and the original ' + n + ' links and profile come back.'; },
      resetOk: 'Restore',
      resetDone: 'Defaults restored',
      secSync: 'Remote sync (Google Sheet)',
      badgeLocal: 'Local mode',
      badgeRemote: 'Sheet connected',
      badgeConnecting: 'Connecting…',
      detailLocal: 'Saved in this browser only — export data.js to publish',
      detailRemote: 'Loaded from Google Sheets · every visitor sees the same',
      detailEmpty: 'Sheet connected but empty — edit, then press "Save to sheet" to publish',
      detailLoading: 'Loading from Google Sheets…',
      detailFail: "Couldn't reach the sheet — showing data.js defaults",
      lblSyncUrl: 'Apps Script web app URL',
      phSyncUrl: 'https://script.google.com/macros/s/.../exec',
      btnSyncConnect: 'Connect & load',
      btnSyncDisconnect: 'Disconnect',
      btnSyncPush: 'Save to sheet (publish)',
      lblPin: 'Admin PIN (in the Google Sheet config tab)',
      phPin: 'PIN',
      syncNote: 'Once connected, every visitor sees the same content. The PIN is created automatically in the sheet config tab — enter it and save to publish this screen to everyone right away.',
      syncUrlInvalid: 'Enter the https://script.google.com/macros/s/.../exec address.',
      syncConnected: 'Connected — loaded from the sheet',
      syncConnectedEmpty: 'Connected. The sheet is empty, showing data.js values',
      syncConnectFail: 'Couldn\'t load — check the URL and the "Anyone" deployment access',
      syncDisconnected: 'Disconnected — back to local mode',
      syncNoUrl: 'Connect an Apps Script URL first',
      syncPinNeeded: 'Enter the admin PIN',
      syncPushed: 'Saved to the sheet — now visible to every visitor',
      syncBadPin: 'That PIN doesn\'t match the sheet',
      syncPinNotSet: 'No PIN on the sheet yet — check the config tab',
      syncFail: 'Couldn\'t save — check the connection and PIN',
      resetTitleRemote: 'Revert to what the sheet shows?',
      resetMsgRemote: 'Edits saved in this browser are cleared and the profile & links currently published on the sheet come back.'
    }
  };

  /* ── inline SVG icon set (static, trusted) ────────────────── */
  const ICONS = {
    swing: { body: '<path d="M5 4h14"/><path d="M12 4v5"/><path d="M12 9l-5 6"/><circle cx="6.5" cy="17.5" r="1.8"/>' },
    drive: { body: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1.1"/>' },
    aura: { body: '<path d="M5 10v4"/><path d="M9 6v12"/><path d="M13 3v18"/><path d="M17 8v8"/><path d="M21 11v2"/>' },
    gravity: { body: '<path d="M12 3v18"/><path d="M8 7l4-4 4 4"/><path d="M8 17l4 4 4-4"/>' },
    clash: { body: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>' },
    link: { body: '<path d="M10.5 13.5a4 4 0 0 0 5.66 0l2.6-2.6a4 4 0 0 0-5.66-5.66l-1.3 1.3"/><path d="M13.5 10.5a4 4 0 0 0-5.66 0l-2.6 2.6a4 4 0 0 0 5.66 5.66l1.3-1.3"/>' },
    github: { fill: true, body: '<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>' },
    itch: { strokeWidth: '1.5', body: '<rect x="2.5" y="7.5" width="19" height="10" rx="5"/><path d="M7 10.5v4"/><path d="M5 12.5h4"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="14" r="1"/>' },
    share: { body: '<path d="M9.5 14.5l5-5"/><path d="M12.5 6.5l1.4-1.4a3.8 3.8 0 0 1 5.4 5.4L17.9 12"/><path d="M11.5 17.5l-1.4 1.4a3.8 3.8 0 0 1-5.4-5.4L6.1 12"/>' },
    arrowUpRight: { body: '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>' },
    pencil: { body: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>' },
    eye: { body: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>' },
    eyeOff: { body: '<path d="M3.5 3.5l17 17"/><path d="M10.6 6.1c.46-.1.93-.15 1.4-.15 6 0 9.5 6.05 9.5 6.05a17.6 17.6 0 0 1-3 3.7"/><path d="M6.4 7.7A16.9 16.9 0 0 0 2.5 12S6 18.2 12 18.2c1.4 0 2.7-.3 3.9-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>' },
    arrowUp: { body: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>' },
    arrowDown: { body: '<path d="M12 5v14"/><path d="M6 13l6 6 6-6"/>' },
    trash: { body: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l.9 12.5h9.2L17.5 7"/>' },
    x: { body: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>' },
    check: { body: '<path d="M5 12.5l4.3 4.3L19 7"/>' }
  };

  /* ── tiny DOM helpers ─────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function h(tag, attrs) {
    const node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'dataset') Object.keys(v).forEach(function (d) { node.dataset[d] = v[d]; });
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : String(v));
    });
    for (let i = 2; i < arguments.length; i++) {
      const kid = arguments[i];
      if (kid === null || kid === undefined || kid === false) continue;
      const list = Array.isArray(kid) ? kid : [kid];
      list.forEach(function (k2) {
        if (k2 === null || k2 === undefined || k2 === false) return;
        node.append(k2.nodeType ? k2 : document.createTextNode(String(k2)));
      });
    }
    return node;
  }

  function svgIcon(name, size) {
    const def = ICONS[name] || ICONS.link;
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size || 20));
    svg.setAttribute('height', String(size || 20));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (def.fill) {
      svg.setAttribute('fill', 'currentColor');
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', def.strokeWidth || '1.6');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
    }
    svg.innerHTML = def.body;
    return svg;
  }

  /* ── data helpers ─────────────────────────────────────────── */
  function t(key) {
    const dict = I18N[LANG] || I18N.ko;
    let v = dict[key];
    if (v === undefined) v = I18N.ko[key];
    if (v === undefined) return key;
    if (typeof v === 'function') {
      return v.apply(null, Array.prototype.slice.call(arguments, 1));
    }
    return v;
  }

  function str(v, max) {
    if (typeof v !== 'string') return '';
    const s = v.trim();
    return max && s.length > max ? s.slice(0, max) : s;
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function uid() {
    return 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  /* Only http(s) URLs are ever accepted. Returns a normalised href or ''. */
  function normalizeUrl(input) {
    let s = typeof input === 'string' ? input.trim() : '';
    if (!s) return '';
    if (!/^[a-zA-Z][a-zA-Z0-9+.\-]*:/.test(s)) s = 'https://' + s;
    let u;
    try { u = new URL(s); } catch (err) { return ''; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
    if (!u.hostname || u.hostname.indexOf('.') === -1) return '';
    if (!/^[a-z0-9.\-]+$/i.test(u.hostname)) return '';
    return u.href;
  }

  function normalizeLink(item) {
    if (!item || typeof item !== 'object') return null;
    const url = normalizeUrl(item.url);
    if (!url) return null;
    const title = str(item.title, 60) || 'Untitled';
    let desc = item.desc;
    if (typeof desc === 'string') desc = { ko: desc, en: '' };
    if (!desc || typeof desc !== 'object') desc = {};
    let id = typeof item.id === 'string' ? item.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60) : '';
    if (!id || id.length < 1) id = uid();
    return {
      id: id,
      title: title,
      tag: str(item.tag, 24) || 'Link',
      icon: str(item.icon, 20) || 'link',
      url: url,
      desc: { ko: str(desc.ko, 120), en: str(desc.en, 160) },
      visible: item.visible !== false
    };
  }

  function normalizeProfile(raw) {
    raw = raw && typeof raw === 'object' ? raw : {};
    let bio = raw.bio;
    if (typeof bio === 'string') bio = { ko: bio, en: '' };
    if (!bio || typeof bio !== 'object') bio = {};
    return {
      name: str(raw.name, 40),
      role: str(raw.role, 60),
      bio: { ko: str(bio.ko, 120), en: str(bio.en, 160) },
      status: str(raw.status, 60)
    };
  }

  function normalizeSocials(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    raw.forEach(function (s) {
      if (!s || typeof s !== 'object') return;
      const url = normalizeUrl(s.url);
      if (!url) return;
      out.push({
        id: str(s.id, 30) || uid(),
        label: str(s.label, 24) || 'Link',
        url: url,
        icon: str(s.icon, 20) || 'link'
      });
    });
    return out;
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.links)) return null;
    const used = {};
    const links = [];
    raw.links.forEach(function (item) {
      const l = normalizeLink(item);
      if (!l) return;
      if (used[l.id]) l.id = uid();
      used[l.id] = true;
      links.push(l);
    });
    return {
      profile: normalizeProfile(raw.profile),
      socials: normalizeSocials(raw.socials),
      links: links
    };
  }

  function configToState(cfg) {
    cfg = cfg && typeof cfg === 'object' ? cfg : {};
    return normalizeState({
      profile: cfg.profile,
      socials: cfg.socials,
      links: Array.isArray(cfg.links) ? cfg.links : []
    });
  }

  /* ── app state ────────────────────────────────────────────── */
  let LANG = 'ko';
  let dataDefaults = null;    // data.js 기본값 { profile, socials, links }
  let dataEndpoint = '';      // data.js 에 적힌 remoteEndpoint
  let remoteBase = null;      // Google 시트에서 불러온 기본값 (연결됐을 때)
  let remoteUrl = '';         // 지금 쓰는 Apps Script 웹 앱 URL
  let remoteStatus = 'off';   // off | idle | loading | ok | empty | fail
  let pushBusy = false;
  let state = null;           // 작업 사본(draft): { profile, socials, links }
  let editingId = null;       // link id expanded in the editor
  let lastFocus = null;
  let confirmCtx = null;
  let toastTimer = null;
  let editorOpen = false;
  let confirmSeq = 0;
  let shareTimer = null;
  let newItemId = null;     // edit-list item to animate in on the next render
  let pulseToggleId = null; // eye button to pop on the next render
  let formOpenId = null;    // inline form that just opened (plays its entrance once)

  /* ── motion helpers (interaction-driven only, reduced-motion aware) ── */
  const MQ_REDUCED = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const MQ_HOVER = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  const FLIP_MS = 280;

  function reducedMotion() { return !!(MQ_REDUCED && MQ_REDUCED.matches); }
  function hoverCapable() { return !!(MQ_HOVER && MQ_HOVER.matches); }

  /* Run fn once el's transition ends (immediately when motion is reduced). */
  function afterMotion(el, ms, fn) {
    let done = false;
    function finish() {
      if (done) return;
      done = true;
      if (el) el.removeEventListener('transitionend', onEnd);
      fn();
    }
    function onEnd(e) { if (e.target === el) finish(); }
    if (!el || reducedMotion() || ms <= 0) { finish(); return; }
    el.addEventListener('transitionend', onEnd);
    setTimeout(finish, ms + 90);
  }

  function measureItems(root, selector) {
    const map = {};
    $$(selector, root).forEach(function (el) {
      const id = el.getAttribute('data-id');
      if (!id) return;
      const r = el.getBoundingClientRect();
      map[id] = { top: r.top, height: r.height };
    });
    return map;
  }

  /* FLIP: glide items from where they were to where they now sit. */
  function flipItems(root, selector, prev) {
    if (reducedMotion()) return;
    $$(selector, root).forEach(function (el) {
      const id = el.getAttribute('data-id');
      if (!id || !prev[id]) return;
      const r = el.getBoundingClientRect();
      const dy = prev[id].top - r.top;
      const dh = r.height - prev[id].height;
      const move = Math.abs(dy) > 0.5;
      const size = Math.abs(dh) > 1 && Math.abs(dh) < 1200;
      if (!move && !size) return;
      if (size) {
        el.style.height = prev[id].height + 'px';
        el.style.overflow = 'hidden';
      }
      if (move) {
        el.style.transition = 'none';
        el.style.transform = 'translateY(' + dy + 'px)';
      }
      void el.offsetHeight;
      requestAnimationFrame(function () {
        el.style.transition = 'height ' + FLIP_MS + 'ms cubic-bezier(.22,1,.36,1),transform ' + FLIP_MS + 'ms cubic-bezier(.22,1,.36,1)';
        if (size) el.style.height = r.height + 'px';
        if (move) el.style.transform = '';
        afterMotion(el, FLIP_MS, function () {
          el.style.transition = '';
          el.style.height = '';
          el.style.overflow = '';
          el.style.transform = '';
        });
      });
    });
  }

  /* Collapse an edit-list row, then run done(). */
  function collapseItem(li, done) {
    if (!li || reducedMotion()) { done(); return; }
    li.style.height = li.offsetHeight + 'px';
    void li.offsetHeight;
    li.classList.add('is-leaving');
    let fired = false;
    function fin() {
      if (fired) return;
      fired = true;
      li.removeEventListener('transitionend', onEnd);
      done();
    }
    function onEnd(e) { if (e.target === li && e.propertyName === 'height') fin(); }
    li.addEventListener('transitionend', onEnd);
    setTimeout(fin, 340);
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        v: 1, profile: state.profile, socials: state.socials, links: state.links
      }));
    } catch (err) { /* storage unavailable — this visit still works in memory */ }
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return null;
      return normalizeState(JSON.parse(raw));
    } catch (err) { return null; }
  }

  function loadLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      if (v === 'ko' || v === 'en') return v;
    } catch (err) {}
    return 'ko';
  }

  function saveLang() {
    try { localStorage.setItem(LANG_KEY, LANG); } catch (err) {}
  }

  /* ── static i18n ──────────────────────────────────────────── */
  function applyStaticI18n() {
    document.documentElement.lang = LANG;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === LANG ? 'true' : 'false');
    });
    positionLangPill();
  }

  /* ── sliding language pill ────────────────────────────────── */
  function positionLangPill() {
    const group = $('#lang-switch');
    if (!group) return;
    const pill = $('.lang-pill', group);
    const active = $('button[aria-pressed="true"]', group);
    if (!pill || !active || !active.offsetWidth) return;
    pill.style.width = active.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  /* Place the pill once layout is measurable, then enable its slide transition. */
  function primeLangPill() {
    const group = $('#lang-switch');
    const active = group && $('button[aria-pressed="true"]', group);
    if (!group || !active || !active.offsetWidth) return;
    positionLangPill();
    requestAnimationFrame(function () { group.classList.add('is-ready'); });
  }

  /* Very faint pointer-following sheen on link cards (mouse hover only). */
  function bindCardSheen() {
    const wrap = $('#links');
    if (!wrap) return;
    let raf = 0;
    let px = 0, py = 0, card = null;
    wrap.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || !hoverCapable()) return;
      const c = e.target && e.target.closest ? e.target.closest('.card') : null;
      if (!c) return;
      card = c; px = e.clientX; py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (px - r.left).toFixed(1) + 'px');
        card.style.setProperty('--my', (py - r.top).toFixed(1) + 'px');
      });
    });
  }

  /* ── rendering: main page ─────────────────────────────────── */
  function bioText(bio) {
    if (!bio) return '';
    if (typeof bio === 'string') return bio.trim();
    const ko = (bio.ko || '').trim();
    const en = (bio.en || '').trim();
    return LANG === 'ko' ? (ko || en) : (en || ko);
  }

  function renderProfile() {
    const p = state.profile;

    const role = (p.role || '').trim();
    const roleEl = $('#profile-role');
    roleEl.textContent = role;
    roleEl.hidden = !role;

    const name = (p.name || '').trim() || FALLBACK_NAME;
    $('#profile-name').textContent = name;
    $('#foot-name').textContent = name;
    document.title = name + ' — Links';

    const bio = bioText(p.bio);
    const bioEl = $('#profile-bio');
    bioEl.textContent = bio;
    bioEl.hidden = !bio;

    const st = (p.status || '').trim();
    $('#profile-status').textContent = st;
    $('#profile-status-wrap').hidden = !st;
  }

  function renderSocials() {
    const nav = $('#actions');
    nav.replaceChildren();
    (state.socials || []).forEach(function (s) {
      const url = normalizeUrl(s.url);
      if (!url) return;
      nav.append(h('a', {
        class: 'action', href: url, target: '_blank', rel: 'noopener noreferrer',
        'aria-label': s.label || 'Link'
      }, svgIcon(s.icon || 'link', 17), h('span', { text: s.label || 'Link' })));
    });
    const shareIco = h('span', { class: 'swap-ico', 'aria-hidden': 'true' }, svgIcon('share', 17), svgIcon('check', 17));
    const shareBtn = h('button', { type: 'button', class: 'action', id: 'btn-share', 'aria-label': t('share') },
      shareIco, h('span', { class: 'action-label', text: t('share') }));
    shareBtn.addEventListener('click', onShare);
    nav.append(shareBtn);
  }

  function renderLinks(opts) {
    opts = opts || {};
    const wrap = $('#links');
    const prev = measureItems(wrap, '.card');
    wrap.replaceChildren();
    const visible = state.links.filter(function (l) { return l.visible; });
    $('#count').textContent = String(visible.length).padStart(2, '0');
    $('#empty').hidden = visible.length > 0;

    visible.forEach(function (l, i) {
      const desc = LANG === 'ko'
        ? (l.desc.ko || l.desc.en)
        : (l.desc.en || l.desc.ko);
      const card = h('a', {
        class: 'card', href: l.url, target: '_blank', rel: 'noopener noreferrer'
      },
        h('span', { class: 'card-icon', 'aria-hidden': 'true' }, svgIcon(l.icon || 'link', 20)),
        h('span', { class: 'card-main' },
          h('span', { class: 'card-meta' }, h('span', { class: 'tag', text: l.tag })),
          h('span', { class: 'card-title', text: l.title }),
          desc ? h('span', { class: 'card-desc', text: desc }) : null
        ),
        h('span', { class: 'card-arrow', 'aria-hidden': 'true' }, svgIcon('arrowUpRight', 16))
      );
      card.setAttribute('data-id', l.id);
      if (opts.enter) {
        card.classList.add('enter');
        card.style.setProperty('--i', String(i));
      } else if (!prev[l.id]) {
        card.classList.add('appear');
      }
      wrap.append(card);
    });
    if (!opts.enter) flipItems(wrap, '.card', prev);
  }

  function renderAll(opts) {
    renderProfile();
    renderSocials();
    renderLinks(opts);
  }

  /* ── toast ────────────────────────────────────────────────── */
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ── clipboard & download ─────────────────────────────────── */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.left = '-1000px';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch (err) { return false; }
  }

  function downloadFile(name, text, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function onShare() {
    const url = location.origin && location.origin !== 'null'
      ? location.origin + location.pathname
      : location.href;
    copyText(url).then(function (ok) {
      toast(ok ? t('shareDone') : t('shareFail'));
      if (!ok) return;
      const btn = $('#btn-share');
      if (!btn) return;
      const label = $('.action-label', btn);
      btn.classList.add('is-copied');
      if (label) label.textContent = t('shareDoneShort');
      if (shareTimer) clearTimeout(shareTimer);
      shareTimer = setTimeout(function () {
        btn.classList.remove('is-copied');
        if (label) label.textContent = t('share');
      }, 1800);
    });
  }

  /* ── export formats ───────────────────────────────────────── */
  function buildDataJs() {
    const out = {
      remoteEndpoint: remoteUrl || '',
      profile: state.profile,
      socials: state.socials,
      links: state.links
    };
    return '/* cavinty1216 · links — data.js\n' +
      '   저장소의 data.js 에 이 내용을 그대로 덮어쓰면 모든 방문자에게 반영돼요.\n' +
      '   (페이지의 편집 → data.js 복사 로 언제든 다시 만들 수 있어요.) */\n' +
      'window.LINKS_CONFIG = ' + JSON.stringify(out, null, 2) + ';\n';
  }

  function buildJson() {
    return JSON.stringify({
      v: 1,
      profile: state.profile,
      socials: state.socials,
      links: state.links
    }, null, 2);
  }

  /* ── confirm dialog ───────────────────────────────────────── */
  function confirmDialog(opts) {
    return new Promise(function (resolve) {
      const prev = document.activeElement;
      const ov = $('#confirm');
      $('#confirm-title').textContent = opts.title;
      $('#confirm-msg').textContent = opts.message;
      $('#confirm-ok').textContent = opts.okLabel;
      $('#confirm-cancel').textContent = opts.cancelLabel || t('btnCancel');
      confirmSeq += 1;
      const seq = confirmSeq;
      ov.hidden = false;
      ov.classList.remove('is-open');
      void ov.offsetWidth;
      confirmCtx = { resolve: resolve, prev: prev, seq: seq };
      requestAnimationFrame(function () {
        if (!confirmCtx || confirmCtx.seq !== seq) return;
        ov.classList.add('is-open');
        $('#confirm-cancel').focus();
      });
    });
  }

  function closeConfirm(result) {
    if (!confirmCtx) return;
    const ctx = confirmCtx;
    confirmCtx = null;
    const ov = $('#confirm');
    ov.classList.remove('is-open');
    afterMotion($('.dialog', ov), 280, function () {
      if (!confirmCtx && ctx.seq === confirmSeq) ov.hidden = true;
      if (ctx.prev && typeof ctx.prev.focus === 'function') {
        try { ctx.prev.focus(); } catch (err) {}
      }
      ctx.resolve(result);
    });
  }

  /* ── link CRUD ────────────────────────────────────────────── */
  function validateLinkFields(v) {
    const title = String(v.title || '').trim().slice(0, 60);
    if (!title) return { error: 'errTitle', field: 'title' };
    const url = normalizeUrl(v.url);
    if (!url) return { error: 'errUrl', field: 'url' };
    return {
      value: {
        title: title,
        url: url,
        tag: String(v.tag || '').trim().slice(0, 24) || 'Link',
        desc: {
          ko: String(v.descKo || '').trim().slice(0, 120),
          en: String(v.descEn || '').trim().slice(0, 160)
        }
      }
    };
  }

  function fieldEl(labelKey, input) {
    return h('label', { class: 'field' }, h('span', { text: t(labelKey) }), input);
  }

  /* Shared form for "add" and inline "edit". */
  function buildLinkForm(opts) {
    const prefix = opts.idPrefix || 'lf';
    const init = opts.initial || {};
    const desc = init.desc && typeof init.desc === 'object' ? init.desc : { ko: '', en: '' };

    const fTitle = h('input', { type: 'text', id: prefix + '-title', maxlength: '60', autocomplete: 'off', spellcheck: 'false' });
    const fUrl = h('input', { type: 'url', id: prefix + '-url', inputmode: 'url', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    const fDescKo = h('input', { type: 'text', id: prefix + '-desc-ko', maxlength: '120', autocomplete: 'off' });
    const fDescEn = h('input', { type: 'text', id: prefix + '-desc-en', maxlength: '160', autocomplete: 'off', spellcheck: 'false' });
    const fTag = h('input', { type: 'text', id: prefix + '-tag', maxlength: '24', autocomplete: 'off', list: 'tag-list' });

    fTitle.value = init.title || '';
    fUrl.value = init.url || '';
    fDescKo.value = desc.ko || '';
    fDescEn.value = desc.en || '';
    fTag.value = init.tag || '';

    fTitle.placeholder = t('phTitle');
    fUrl.placeholder = t('phUrl');
    fDescKo.placeholder = t('phDesc');
    fDescEn.placeholder = t('phDescEn');
    fTag.placeholder = t('phTag');

    [fTitle, fUrl].forEach(function (inp) {
      inp.addEventListener('input', function () { inp.classList.remove('invalid'); });
    });

    const err = h('p', { class: 'form-err', role: 'alert', hidden: true });
    const submit = h('button', { type: 'submit', class: 'btn primary', text: t(opts.submitKey || 'btnAdd') });
    const actions = h('div', { class: 'form-actions' }, submit);

    if (opts.onCancel) {
      const cancel = h('button', { type: 'button', class: 'btn', text: t('btnCancel') });
      cancel.addEventListener('click', function () { opts.onCancel(); });
      actions.append(cancel);
    }

    const form = h('form', { class: 'lform', novalidate: true, autocomplete: 'off' },
      fieldEl('lblTitle', fTitle),
      fieldEl('lblUrl', fUrl),
      fieldEl('lblDescKo', fDescKo),
      fieldEl('lblDescEn', fDescEn),
      fieldEl('lblTag', fTag),
      err,
      actions
    );

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      fTitle.classList.remove('invalid');
      fUrl.classList.remove('invalid');
      const res = validateLinkFields({
        title: fTitle.value, url: fUrl.value,
        descKo: fDescKo.value, descEn: fDescEn.value, tag: fTag.value
      });
      if (res.error) {
        err.textContent = t(res.error);
        err.hidden = false;
        if (res.field === 'title') { fTitle.classList.add('invalid'); fTitle.focus(); }
        else { fUrl.classList.add('invalid'); fUrl.focus(); }
        return;
      }
      err.hidden = true;
      opts.onSubmit(res.value, form);
    });

    return form;
  }

  function renderTagList() {
    const dl = $('#tag-list');
    dl.replaceChildren();
    const seen = {};
    TAG_SUGGESTIONS.concat(state.links.map(function (l) { return l.tag; })).forEach(function (tag) {
      if (!tag || seen[tag]) return;
      seen[tag] = true;
      dl.append(h('option', { value: tag }));
    });
  }

  function renderAddForm() {
    const slot = $('#add-form-slot');
    slot.replaceChildren();
    slot.append(buildLinkForm({
      idPrefix: 'add',
      submitKey: 'btnAdd',
      onSubmit: function (value, form) {
        addLink(value);
        $$('input', form).forEach(function (i) { i.value = ''; });
        const first = $('input', form);
        if (first) first.focus();
      }
    }));
  }

  function addLink(value) {
    const link = {
      id: uid(),
      title: value.title,
      tag: value.tag,
      icon: 'link',
      url: value.url,
      desc: value.desc,
      visible: true
    };
    state.links.push(link);
    saveState();
    renderAll();
    renderTagList();
    newItemId = link.id;
    renderEditList();
    const li = $('#edit-list li[data-id="' + link.id + '"]');
    if (li && typeof li.scrollIntoView === 'function') {
      li.scrollIntoView({ block: 'nearest' });
    }
    toast(t('added'));
  }

  function updateLink(id, value) {
    const l = state.links.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    l.title = value.title;
    l.url = value.url;
    l.tag = value.tag;
    l.desc = value.desc;
    editingId = null;
    saveState();
    renderAll();
    renderTagList();
    renderEditList();
    toast(t('saved'));
  }

  function toggleVisible(id) {
    const l = state.links.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    l.visible = !l.visible;
    saveState();
    renderAll();
    pulseToggleId = id;
    renderEditList();
    toast(t(l.visible ? 'showDone' : 'hideDone'));
  }

  function moveLink(id, dir) {
    const i = state.links.findIndex(function (x) { return x.id === id; });
    const j = i + dir;
    if (i < 0 || j < 0 || j >= state.links.length) return;
    const tmp = state.links[i];
    state.links[i] = state.links[j];
    state.links[j] = tmp;
    saveState();
    renderAll();
    renderEditList();
    const li = $('#edit-list li[data-id="' + id + '"]');
    if (li) {
      const btns = $$('.edit-tools .icon-btn', li);
      const target = btns[dir < 0 ? 1 : 2];
      if (target && !target.disabled) target.focus();
    }
  }

  function removeLink(id) {
    const l = state.links.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    confirmDialog({
      title: t('deleteTitle'),
      message: t('deleteMsg', l.title),
      okLabel: t('deleteOk')
    }).then(function (ok) {
      if (!ok) return;
      if (editingId === id) editingId = null;
      const li = $('#edit-list li[data-id="' + id + '"]');
      const finish = function () {
        const i = state.links.findIndex(function (x) { return x.id === id; });
        if (i < 0) return;
        state.links.splice(i, 1);
        saveState();
        renderAll();
        renderTagList();
        renderEditList();
        toast(t('deleted'));
      };
      if (li) collapseItem(li, finish);
      else finish();
    });
  }

  function resetToDefaults() {
    const truth = sourceOfTruth();
    const usingRemote = !!remoteBase;
    confirmDialog({
      title: usingRemote ? t('resetTitleRemote') : t('resetTitle'),
      message: usingRemote ? t('resetMsgRemote') : t('resetMsg', truth.links.length),
      okLabel: t('resetOk')
    }).then(function (ok) {
      if (!ok) return;
      try { localStorage.removeItem(STATE_KEY); } catch (err) {}
      state = clone(truth);
      editingId = null;
      fillProfileInputs();
      renderAll();
      renderTagList();
      renderEditList();
      toast(t('resetDone'));
    });
  }

  /* ── editor list ──────────────────────────────────────────── */
  function iconBtn(iconName, label, onClick, opts) {
    opts = opts || {};
    const b = h('button', {
      type: 'button',
      class: 'icon-btn' + (opts.danger ? ' danger' : ''),
      'aria-label': label,
      title: label
    });
    if (opts.disabled) b.disabled = true;
    b.append(svgIcon(iconName, 17));
    b.addEventListener('click', onClick);
    return b;
  }

  function prettyUrl(u) {
    return String(u || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }

  function renderEditList() {
    const list = $('#edit-list');
    const prev = measureItems(list, '.edit-item');
    list.replaceChildren();
    const newId = newItemId; newItemId = null;
    const pulseId = pulseToggleId; pulseToggleId = null;
    if (!state.links.length) {
      list.append(h('li', { class: 'edit-empty', text: t('empty') }));
      return;
    }
    state.links.forEach(function (l, i) {
      const li = h('li', {
        class: 'edit-item' + (l.visible ? '' : ' is-hidden') + (editingId === l.id ? ' is-editing' : '') + (newId === l.id ? ' is-new' : '')
      });
      li.dataset.id = l.id;

      const info = h('button', {
        type: 'button', class: 'edit-info',
        'aria-label': t('edit') + ' — ' + l.title
      },
        h('span', { class: 'edit-title', text: l.title }),
        h('span', { class: 'edit-url', text: prettyUrl(l.url) })
      );
      info.addEventListener('click', function () {
        const opening = editingId !== l.id;
        editingId = opening ? l.id : null;
        if (opening) formOpenId = l.id;
        renderEditList();
        if (editingId) {
          const first = $('#edit-list li[data-id="' + l.id + '"] .lform input');
          if (first) first.focus();
        }
      });

      const eye = iconBtn(l.visible ? 'eye' : 'eyeOff', t(l.visible ? 'hide' : 'show'), function () { toggleVisible(l.id); });
      if (pulseId === l.id) eye.classList.add('is-pop');

      const tools = h('div', { class: 'edit-tools' },
        eye,
        iconBtn('arrowUp', t('moveUp'), function () { moveLink(l.id, -1); }, { disabled: i === 0 }),
        iconBtn('arrowDown', t('moveDown'), function () { moveLink(l.id, 1); }, { disabled: i === state.links.length - 1 }),
        iconBtn('trash', t('deleteLink'), function () { removeLink(l.id); }, { danger: true })
      );

      li.append(h('div', { class: 'edit-row' }, info, tools));

      if (editingId === l.id) {
        const form = buildLinkForm({
          idPrefix: 'edit-' + l.id,
          submitKey: 'btnSave',
          initial: l,
          onSubmit: function (value) { updateLink(l.id, value); },
          onCancel: function () { editingId = null; renderEditList(); }
        });
        if (formOpenId === l.id) { form.classList.add('is-opening'); formOpenId = null; }
        li.append(form);
      }
      list.append(li);
    });
    flipItems(list, '.edit-item', prev);
  }

  /* ── profile form ─────────────────────────────────────────── */
  function fillProfileInputs() {
    const p = state.profile;
    $('#f-name').value = p.name || '';
    $('#f-role').value = p.role || '';
    $('#f-bio-ko').value = (p.bio && p.bio.ko) || '';
    $('#f-bio-en').value = (p.bio && p.bio.en) || '';
    $('#f-status').value = p.status || '';
  }

  function bindProfileInputs() {
    $('#f-name').addEventListener('input', function (e) {
      state.profile.name = e.target.value; saveState(); renderProfile();
    });
    $('#f-role').addEventListener('input', function (e) {
      state.profile.role = e.target.value; saveState(); renderProfile();
    });
    $('#f-bio-ko').addEventListener('input', function (e) {
      state.profile.bio.ko = e.target.value; saveState(); renderProfile();
    });
    $('#f-bio-en').addEventListener('input', function (e) {
      state.profile.bio.en = e.target.value; saveState(); renderProfile();
    });
    $('#f-status').addEventListener('input', function (e) {
      state.profile.status = e.target.value; saveState(); renderProfile();
    });
  }

  /* ── editor open / close ──────────────────────────────────── */
  function openEditor() {
    if (editorOpen) return;
    editorOpen = true;
    lastFocus = document.activeElement;
    editingId = null;
    fillProfileInputs();
    renderTagList();
    renderAddForm();
    renderEditList();
    updateSyncUi();
    const ov = $('#editor');
    ov.hidden = false;
    ov.classList.remove('is-open');
    void ov.offsetWidth;
    document.body.classList.add('locked');
    $('#sheet-body').scrollTop = 0;
    requestAnimationFrame(function () {
      if (!editorOpen) return;
      ov.classList.add('is-open');
      const sheet = $('#editor-sheet');
      if (sheet) sheet.focus({ preventScroll: true });
    });
  }

  function closeEditor() {
    if (!editorOpen) return;
    editorOpen = false;
    const ov = $('#editor');
    ov.classList.remove('is-open');
    document.body.classList.remove('locked');
    editingId = null;
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (err) {}
    }
    afterMotion($('#editor-sheet'), 360, function () {
      if (!editorOpen) ov.hidden = true;
    });
  }

  /* ── focus trap ───────────────────────────────────────────── */
  function focusables(root) {
    return $$('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function trap(e, root) {
    if (!root) return;
    const f = focusables(root);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0];
    const last = f[f.length - 1];
    const active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || !root.contains(active) || active === root) { e.preventDefault(); last.focus(); }
    } else if (active === last || !root.contains(active)) {
      e.preventDefault(); first.focus();
    }
  }

  /* ── language switch ──────────────────────────────────────── */
  function setLang(next) {
    if (next !== 'ko' && next !== 'en') return;
    LANG = next;
    saveLang();
    applyStaticI18n();
    renderAll();
    updateSyncUi();
    if (editorOpen) {
      renderTagList();
      renderAddForm();
      renderEditList();
    }
  }

  /* ── import ───────────────────────────────────────────────── */
  function readFileText(file) {
    if (typeof file.text === 'function') return file.text();
    return new Promise(function (resolve, reject) {
      const r = new FileReader();
      r.onload = function () { resolve(String(r.result || '')); };
      r.onerror = reject;
      r.readAsText(file);
    });
  }

  function onImportFile(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    readFileText(file).then(function (text) {
      let parsed;
      try { parsed = JSON.parse(text); } catch (err) { throw new Error('parse'); }
      const next = normalizeState(parsed);
      if (!next) throw new Error('shape');
      state = next;
      editingId = null;
      saveState();
      fillProfileInputs();
      renderAll();
      renderTagList();
      renderEditList();
      toast(t('imported', state.links.length));
    }).catch(function () {
      toast(t('importFailed'));
    });
  }

  /* ── remote sync: Google Sheet via Apps Script ────────────── */
  function storedRemoteUrl() {
    try {
      const v = localStorage.getItem(REMOTE_KEY);
      return v === null ? null : v;
    } catch (err) { return null; }
  }

  function setStoredRemoteUrl(url) {
    try { localStorage.setItem(REMOTE_KEY, url || ''); } catch (err) {}
  }

  /* 기본값 복원의 기준: 시트에서 불러온 값 > data.js 값 */
  function sourceOfTruth() { return remoteBase || dataDefaults; }

  /* { ok, profile, socials, links, updatedAt } → { profile, socials, links } */
  function normalizeRemote(j) {
    if (!j || typeof j !== 'object') return null;
    if (j.ok === false) return null;
    return normalizeState({ profile: j.profile, socials: j.socials, links: j.links });
  }

  function remoteTimeout() {
    return typeof AbortController === 'function' ? new AbortController() : null;
  }

  async function fetchRemote(url) {
    let timer = null;
    try {
      const ctrl = remoteTimeout();
      if (ctrl) timer = setTimeout(function () { ctrl.abort(); }, 12000);
      const res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (!res.ok) return null;
      const j = await res.json();
      return normalizeRemote(j);
    } catch (err) {
      if (timer) clearTimeout(timer);
      return null;
    }
  }

  function isRemoteEmpty(remote) {
    const p = remote.profile || {};
    const hasProfile = !!(p.name || p.role || p.status || (p.bio && (p.bio.ko || p.bio.en)));
    return !remote.links.length && !hasProfile;
  }

  /* 시트에서 받은 값을 remoteBase 로 반영. 'ok' 또는 'empty' 반환 */
  function applyRemote(remote) {
    if (isRemoteEmpty(remote)) {
      remoteBase = null;
      remoteStatus = 'empty';
      return 'empty';
    }
    if (!remote.socials.length) remote.socials = clone(dataDefaults.socials);
    remoteBase = remote;
    remoteStatus = 'ok';
    return 'ok';
  }

  /* 페이지 열 때(또는 연결 버튼) 시트에서 불러오기. 'ok'|'empty'|'fail'|'off' 반환 */
  async function refreshRemote() {
    if (!remoteUrl) {
      remoteBase = null;
      remoteStatus = 'off';
      updateSyncUi();
      return 'off';
    }
    remoteStatus = 'loading';
    updateSyncUi();
    const remote = await fetchRemote(remoteUrl);
    if (!remote) {
      remoteStatus = 'fail';
      updateSyncUi();
      return 'fail';
    }
    const mode = applyRemote(remote);
    // 이 브라우저에 저장된 draft 가 없을 때만 화면을 시트 내용으로 바꿔요
    if (!loadSaved()) {
      const next = clone(sourceOfTruth());
      if (JSON.stringify(next) !== JSON.stringify(state)) {
        state = next;
        renderAll();
        if (editorOpen) fillProfileInputs();
      }
    }
    updateSyncUi();
    return mode;
  }

  async function onSyncConnect() {
    const input = $('#sync-url');
    input.classList.remove('invalid');
    const url = normalizeUrl(input.value);
    if (!url) {
      input.classList.add('invalid');
      input.focus();
      toast(t('syncUrlInvalid'));
      return;
    }
    $('#btn-sync-connect').disabled = true;
    remoteUrl = url;
    setStoredRemoteUrl(url);
    $('#sync-pin').classList.remove('invalid');
    const mode = await refreshRemote();
    $('#btn-sync-connect').disabled = false;
    if (mode === 'ok') toast(t('syncConnected'));
    else if (mode === 'empty') toast(t('syncConnectedEmpty'));
    else if (mode === 'fail') toast(t('syncConnectFail'));
  }

  function onSyncDisconnect() {
    remoteUrl = '';
    setStoredRemoteUrl('');
    remoteBase = null;
    remoteStatus = 'off';
    updateSyncUi();
    toast(t('syncDisconnected'));
  }

  async function onSyncPush() {
    if (pushBusy) return;
    if (!remoteUrl) { toast(t('syncNoUrl')); return; }
    const pinInput = $('#sync-pin');
    pinInput.classList.remove('invalid');
    const pin = pinInput.value.trim();
    if (!pin) {
      pinInput.classList.add('invalid');
      pinInput.focus();
      toast(t('syncPinNeeded'));
      return;
    }
    pushBusy = true;
    updateSyncUi();
    try {
      const res = await fetch(remoteUrl, {
        method: 'POST',
        redirect: 'follow',
        cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ pin: pin, profile: state.profile, socials: state.socials, links: state.links })
      });
      let j = null;
      try { j = await res.json(); } catch (err) { j = null; }
      if (j && j.ok) {
        remoteBase = clone(state);
        remoteStatus = 'ok';
        // 시트가 이제 진짜 내용이 됐으니 이 기기의 draft 는 비웁니다 (다음에 열면 시트에서 불러옴)
        try { localStorage.removeItem(STATE_KEY); } catch (err) {}
        pinInput.value = '';
        toast(t('syncPushed'));
      } else if (j && j.error === 'bad_pin') {
        pinInput.classList.add('invalid');
        toast(t('syncBadPin'));
      } else if (j && j.error === 'pin_not_set') {
        toast(t('syncPinNotSet'));
      } else {
        toast(t('syncFail'));
      }
    } catch (err) {
      toast(t('syncFail'));
    }
    pushBusy = false;
    updateSyncUi();
  }

  function updateSyncUi() {
    const badge = $('#sync-badge');
    const detail = $('#sync-detail');
    const urlInput = $('#sync-url');
    const pinInput = $('#sync-pin');

    const on = remoteStatus === 'ok' || remoteStatus === 'empty';
    badge.className = 'sync-badge' +
      (remoteStatus === 'ok' ? ' is-on' :
       remoteStatus === 'empty' || remoteStatus === 'loading' || remoteStatus === 'idle' ? ' is-wait' :
       remoteStatus === 'fail' ? ' is-fail' : '');
    badge.textContent = on ? t('badgeRemote')
      : (remoteStatus === 'loading' || remoteStatus === 'idle') ? t('badgeConnecting')
      : t('badgeLocal');

    detail.textContent =
      remoteStatus === 'ok' ? t('detailRemote') :
      remoteStatus === 'empty' ? t('detailEmpty') :
      remoteStatus === 'loading' || remoteStatus === 'idle' ? t('detailLoading') :
      remoteStatus === 'fail' ? t('detailFail') : t('detailLocal');

    if (document.activeElement !== urlInput) urlInput.value = remoteUrl || '';
    urlInput.placeholder = t('phSyncUrl');
    pinInput.placeholder = t('phPin');
    $('#btn-sync-connect').disabled = remoteStatus === 'loading';
    $('#btn-sync-disconnect').hidden = !remoteUrl;
    $('#btn-sync-push').disabled = !remoteUrl || pushBusy;
    pinInput.disabled = !remoteUrl;
  }

  /* ── wiring ───────────────────────────────────────────────── */
  function bindStaticEvents() {
    $('#btn-edit').append(svgIcon('pencil', 17));
    $('#btn-edit').addEventListener('click', openEditor);
    $('#empty-edit').addEventListener('click', openEditor);
    $('#editor-close').append(svgIcon('x', 18));
    $('#editor-close').addEventListener('click', closeEditor);

    $('#editor').addEventListener('click', function (e) {
      if (e.target === $('#editor')) closeEditor();
    });
    $('#confirm').addEventListener('click', function (e) {
      if (e.target === $('#confirm')) closeConfirm(false);
    });
    $('#confirm-ok').addEventListener('click', function () { closeConfirm(true); });
    $('#confirm-cancel').addEventListener('click', function () { closeConfirm(false); });

    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    bindProfileInputs();

    $('#btn-copy-datapreview').addEventListener('click', function () {
      copyText(buildDataJs()).then(function (ok) { toast(ok ? t('copiedDataJs') : t('copyFail')); });
    });
    $('#btn-download-datapreview').addEventListener('click', function () {
      downloadFile('data.js', buildDataJs(), 'text/javascript;charset=utf-8');
      toast(t('downloadedDataJs'));
    });
    $('#btn-export-json').addEventListener('click', function () {
      downloadFile(FALLBACK_NAME + '-links.json', buildJson(), 'application/json;charset=utf-8');
      toast(t('exportedJson'));
    });
    $('#btn-import-json').addEventListener('click', function () { $('#file-import').click(); });
    $('#file-import').addEventListener('change', onImportFile);
    $('#btn-sync-connect').addEventListener('click', onSyncConnect);
    $('#btn-sync-disconnect').addEventListener('click', onSyncDisconnect);
    $('#btn-sync-push').addEventListener('click', onSyncPush);
    $('#sync-pin').addEventListener('input', function () { $('#sync-pin').classList.remove('invalid'); });
    $('#sync-url').addEventListener('input', function () { $('#sync-url').classList.remove('invalid'); });
    $('#btn-reset').addEventListener('click', resetToDefaults);

    document.addEventListener('keydown', function (e) {
      const confirmEl = $('#confirm');
      if (e.key === 'Escape') {
        if (confirmCtx) { e.preventDefault(); closeConfirm(false); return; }
        if (editorOpen) { e.preventDefault(); closeEditor(); return; }
        return;
      }
      if (e.key === 'Tab') {
        if (confirmCtx) trap(e, $('.dialog', confirmEl));
        else if (editorOpen) trap(e, $('#editor-sheet'));
      }
    });

    bindCardSheen();
    window.addEventListener('resize', positionLangPill);
    window.addEventListener('load', primeLangPill);
  }

  /* ── boot ─────────────────────────────────────────────────── */
  async function boot() {
    LANG = loadLang();

    const cfg = (typeof window.LINKS_CONFIG === 'object' && window.LINKS_CONFIG) || {};
    dataDefaults = configToState(cfg);
    dataEndpoint = normalizeUrl(cfg.remoteEndpoint || '');

    const stored = storedRemoteUrl();
    remoteUrl = stored !== null ? stored : dataEndpoint;
    remoteBase = null;
    remoteStatus = remoteUrl ? 'idle' : 'off';
    pushBusy = false;

    // 먼저 data.js(또는 이 브라우저 draft)로 바로 그려서 화면이 비는 시간이 없어요
    const saved = loadSaved();
    state = saved || clone(dataDefaults);
    state.socials = state.socials || [];
    state.links = state.links || [];

    applyStaticI18n();
    $('#year').textContent = String(Math.max(2027, new Date().getFullYear()));
    bindStaticEvents();
    renderAll({ enter: true });
    primeLangPill();
    updateSyncUi();

    // remoteEndpoint 가 있으면 시트에서 최신 내용을 불러와 교체합니다 (실패하면 data.js 유지)
    if (remoteUrl) refreshRemote();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
