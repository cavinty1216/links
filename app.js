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
  const FALLBACK_NAME = 'cavinty1216';
  const TAG_SUGGESTIONS = ['3D Game', 'Web App', 'Game Jam', 'AI · Sim', '2D Game', 'Social', 'Link'];

  /* ── i18n ─────────────────────────────────────────────────── */
  const I18N = {
    ko: {
      edit: '편집',
      share: '링크 복사',
      shareDone: '링크를 복사했어요',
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
      resetDone: '기본값으로 되돌렸어요'
    },
    en: {
      edit: 'Edit',
      share: 'Copy link',
      shareDone: 'Link copied',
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
      resetDone: 'Defaults restored'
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
    x: { body: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>' }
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
  let baseConfig = null;      // defaults from data.js (or remoteEndpoint when set)
  let state = null;           // working copy: { profile, socials, links }
  let editingId = null;       // link id expanded in the editor
  let lastFocus = null;
  let confirmCtx = null;
  let toastTimer = null;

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
    const shareBtn = h('button', { type: 'button', class: 'action', id: 'btn-share', 'aria-label': t('share') },
      svgIcon('share', 17), h('span', { text: t('share') }));
    shareBtn.addEventListener('click', onShare);
    nav.append(shareBtn);
  }

  function renderLinks() {
    const wrap = $('#links');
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
      card.style.setProperty('--i', String(i));
      wrap.append(card);
    });
  }

  function renderAll() {
    renderProfile();
    renderSocials();
    renderLinks();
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
    });
  }

  /* ── export formats ───────────────────────────────────────── */
  function buildDataJs() {
    const out = {
      remoteEndpoint: (baseConfig && baseConfig.remoteEndpoint) || '',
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
      $('#confirm-title').textContent = opts.title;
      $('#confirm-msg').textContent = opts.message;
      $('#confirm-ok').textContent = opts.okLabel;
      $('#confirm-cancel').textContent = opts.cancelLabel || t('btnCancel');
      $('#confirm').hidden = false;
      confirmCtx = { resolve: resolve, prev: prev };
      requestAnimationFrame(function () { $('#confirm-cancel').focus(); });
    });
  }

  function closeConfirm(result) {
    if (!confirmCtx) return;
    const ctx = confirmCtx;
    confirmCtx = null;
    $('#confirm').hidden = true;
    if (ctx.prev && typeof ctx.prev.focus === 'function') {
      try { ctx.prev.focus(); } catch (err) {}
    }
    ctx.resolve(result);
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
      const i = state.links.findIndex(function (x) { return x.id === id; });
      if (i < 0) return;
      state.links.splice(i, 1);
      if (editingId === id) editingId = null;
      saveState();
      renderAll();
      renderTagList();
      renderEditList();
      toast(t('deleted'));
    });
  }

  function resetToDefaults() {
    const n = baseConfig.links.length;
    confirmDialog({
      title: t('resetTitle'),
      message: t('resetMsg', n),
      okLabel: t('resetOk')
    }).then(function (ok) {
      if (!ok) return;
      try { localStorage.removeItem(STATE_KEY); } catch (err) {}
      state = clone(baseConfig);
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
    list.replaceChildren();
    if (!state.links.length) {
      list.append(h('li', { class: 'edit-empty', text: t('empty') }));
      return;
    }
    state.links.forEach(function (l, i) {
      const li = h('li', {
        class: 'edit-item' + (l.visible ? '' : ' is-hidden') + (editingId === l.id ? ' is-editing' : '')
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
        editingId = editingId === l.id ? null : l.id;
        renderEditList();
        if (editingId) {
          const first = $('#edit-list li[data-id="' + l.id + '"] .lform input');
          if (first) first.focus();
        }
      });

      const tools = h('div', { class: 'edit-tools' },
        iconBtn(l.visible ? 'eye' : 'eyeOff', t(l.visible ? 'hide' : 'show'), function () { toggleVisible(l.id); }),
        iconBtn('arrowUp', t('moveUp'), function () { moveLink(l.id, -1); }, { disabled: i === 0 }),
        iconBtn('arrowDown', t('moveDown'), function () { moveLink(l.id, 1); }, { disabled: i === state.links.length - 1 }),
        iconBtn('trash', t('deleteLink'), function () { removeLink(l.id); }, { danger: true })
      );

      li.append(h('div', { class: 'edit-row' }, info, tools));

      if (editingId === l.id) {
        li.append(buildLinkForm({
          idPrefix: 'edit-' + l.id,
          submitKey: 'btnSave',
          initial: l,
          onSubmit: function (value) { updateLink(l.id, value); },
          onCancel: function () { editingId = null; renderEditList(); }
        }));
      }
      list.append(li);
    });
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
    lastFocus = document.activeElement;
    editingId = null;
    fillProfileInputs();
    renderTagList();
    renderAddForm();
    renderEditList();
    $('#editor').hidden = false;
    document.body.classList.add('locked');
    $('#sheet-body').scrollTop = 0;
    requestAnimationFrame(function () {
      const sheet = $('#editor-sheet');
      if (sheet) sheet.focus({ preventScroll: true });
    });
  }

  function closeEditor() {
    $('#editor').hidden = true;
    document.body.classList.remove('locked');
    editingId = null;
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (err) {}
    }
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
    if (!$('#editor').hidden) {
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
    $('#btn-reset').addEventListener('click', resetToDefaults);

    document.addEventListener('keydown', function (e) {
      const confirmEl = $('#confirm');
      const editorEl = $('#editor');
      if (e.key === 'Escape') {
        if (!confirmEl.hidden) { e.preventDefault(); closeConfirm(false); return; }
        if (!editorEl.hidden) { e.preventDefault(); closeEditor(); return; }
        return;
      }
      if (e.key === 'Tab') {
        if (!confirmEl.hidden) trap(e, $('.dialog', confirmEl));
        else if (!editorEl.hidden) trap(e, $('#editor-sheet'));
      }
    });
  }

  /* ── boot ─────────────────────────────────────────────────── */
  async function boot() {
    LANG = loadLang();

    const cfg = (typeof window.LINKS_CONFIG === 'object' && window.LINKS_CONFIG) || {};
    baseConfig = configToState(cfg);
    baseConfig.remoteEndpoint = typeof cfg.remoteEndpoint === 'string' ? cfg.remoteEndpoint.trim() : '';

    // Optional remote JSON (Google Sheet / Apps Script). Empty by default.
    if (baseConfig.remoteEndpoint && /^https?:\/\//i.test(baseConfig.remoteEndpoint)) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(function () { ctrl.abort(); }, 4500);
        const res = await fetch(baseConfig.remoteEndpoint, { signal: ctrl.signal, cache: 'no-store' });
        clearTimeout(timer);
        if (res.ok) {
          const remote = normalizeState(await res.json());
          if (remote) { remote.remoteEndpoint = baseConfig.remoteEndpoint; baseConfig = remote; }
        }
      } catch (err) { /* remote is optional — keep data.js as the base */ }
    }

    const saved = loadSaved();
    state = saved || clone(baseConfig);
    state.socials = state.socials || [];
    state.links = state.links || [];

    applyStaticI18n();
    $('#year').textContent = String(Math.max(2027, new Date().getFullYear()));
    bindStaticEvents();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
