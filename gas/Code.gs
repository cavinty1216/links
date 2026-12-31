/**
 * ════════════════════════════════════════════════════════════════════
 *  cavinty1216 · links — Google Apps Script 백엔드
 *  Google 시트 ↔ 링크트리(https://cavinty1216.github.io/links/) 실시간 동기화
 *
 *  · doGet  : 시트(profile / links / socials / config 탭)를 JSON 으로 공개 반환
 *  · doPost : { pin, profile, socials, links } 를 PIN 검증 후 시트에 통째로 저장
 *
 *  설정 방법은 같은 폴더의 README.md (1분 가이드)를 보세요.
 *  PIN 은 코드에 없습니다 — 처음 실행될 때 무작위 6자리가 만들어져
 *  시트의 config 탭 B2 칸과 스크립트 속성(ADMIN_PIN)에 저장됩니다.
 * ════════════════════════════════════════════════════════════════════
 */

const SHEET_PROFILE = 'profile';
const SHEET_LINKS = 'links';
const SHEET_SOCIALS = 'socials';
const SHEET_CONFIG = 'config';

const PROFILE_HEADER = ['key', 'value'];
const LINKS_HEADER = ['id', 'title', 'tag', 'icon', 'url', 'desc_ko', 'desc_en', 'visible'];
const SOCIALS_HEADER = ['id', 'label', 'url', 'icon'];
const CONFIG_HEADER = ['key', 'value'];

/* ───────────────────────────── 웹 API ───────────────────────────── */

/** 공개 조회: 링크트리 페이지가 열릴 때 호출 */
function doGet(e) {
  try {
    const data = readAll_();
    return json_(Object.assign({ ok: true }, data));
  } catch (err) {
    return json_({ ok: false, error: 'server_error', message: errMsg_(err) });
  }
}

/** 관리자 저장: 편집 화면의 "시트에 저장 (전체 공개)" 버튼이 호출 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return json_({ ok: false, error: 'busy' });
  try {
    let body;
    try {
      body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    } catch (err) {
      return json_({ ok: false, error: 'bad_json' });
    }
    if (!body || typeof body !== 'object') return json_({ ok: false, error: 'bad_json' });

    const expected = ensurePin_();
    if (!expected) return json_({ ok: false, error: 'pin_not_set' });
    const given = String(body.pin == null ? '' : body.pin).trim();
    if (!given || !safeEqual_(given, expected)) return json_({ ok: false, error: 'bad_pin' });

    const clean = validatePayload_(body);
    if (!clean) return json_({ ok: false, error: 'bad_payload' });

    const updatedAt = writeAll_(clean);
    return json_({ ok: true, updatedAt: updatedAt, count: clean.links.length });
  } catch (err) {
    return json_({ ok: false, error: 'server_error', message: errMsg_(err) });
  } finally {
    try { lock.releaseLock(); } catch (err) {}
  }
}

/* ─────────────────────────── PIN (관리자 비밀번호) ─────────────────────────── */

/**
 * PIN 을 찾아옵니다.
 *   1) 시트 config 탭의 pin 값 (시트에서 직접 바꿀 수 있음)
 *   2) 스크립트 속성 ADMIN_PIN
 *   3) 둘 다 없으면(최초 실행) 무작위 6자리를 만들어 두 곳에 저장
 * 코드에는 어떤 PIN 도 적혀 있지 않습니다.
 */
function ensurePin_() {
  const props = PropertiesService.getScriptProperties();
  const cfg = sheet_(SHEET_CONFIG, CONFIG_HEADER);
  const map = kvRead_(cfg);

  let pin = String(map.pin || '').trim();
  if (pin) return pin;

  pin = String(props.getProperty('ADMIN_PIN') || '').trim();
  if (pin) {
    kvWrite_(cfg, 'pin', pin);
    return pin;
  }

  pin = String(Math.floor(100000 + Math.random() * 900000));
  props.setProperty('ADMIN_PIN', pin);
  kvWrite_(cfg, 'pin', pin);
  return pin;
}

/**
 * PIN 을 잊었을 때: Apps Script 편집기에서 이 함수를 한 번 실행하면
 * 새 무작위 6자리를 만들어 시트 config 탭과 실행 로그에 남깁니다.
 */
function resetAdminPin() {
  const pin = String(Math.floor(100000 + Math.random() * 900000));
  PropertiesService.getScriptProperties().setProperty('ADMIN_PIN', pin);
  kvWrite_(sheet_(SHEET_CONFIG, CONFIG_HEADER), 'pin', pin);
  Logger.log('새 관리자 PIN: ' + pin);
  return pin;
}

/* ───────────────────────────── 읽기 ───────────────────────────── */

function readAll_() {
  ensurePin_();

  const pSh = sheet_(SHEET_PROFILE, PROFILE_HEADER);
  const kv = kvRead_(pSh);
  const profile = {
    name: str_(kv.name, 40),
    role: str_(kv.role, 60),
    bio: { ko: str_(kv.bio_ko, 120), en: str_(kv.bio_en, 160) },
    status: str_(kv.status, 60)
  };

  const lSh = sheet_(SHEET_LINKS, LINKS_HEADER);
  const rows = lSh.getDataRange().getValues();
  const links = [];
  const seen = {};
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const title = str_(r[1], 60);
    const url = safeUrl_(r[4]);
    if (!title || !url) continue; // 제목이나 http(s) 주소가 없는 행은 건너뜀
    let id = str_(r[0], 60).replace(/[^a-zA-Z0-9_-]/g, '');
    if (!id || seen[id]) id = 'l' + (links.length + 1);
    seen[id] = true;
    links.push({
      id: id,
      title: title,
      tag: str_(r[2], 24) || 'Link',
      icon: str_(r[3], 20) || 'link',
      url: url,
      desc: { ko: str_(r[5], 120), en: str_(r[6], 160) },
      visible: parseVisible_(r[7])
    });
  }

  const sSh = sheet_(SHEET_SOCIALS, SOCIALS_HEADER);
  const sRows = sSh.getDataRange().getValues();
  const socials = [];
  for (let j = 1; j < sRows.length; j++) {
    const s = sRows[j];
    const label = str_(s[1], 24);
    const url = safeUrl_(s[2]);
    if (!label || !url) continue;
    socials.push({
      id: str_(s[0], 30) || ('s' + (socials.length + 1)),
      label: label,
      url: url,
      icon: str_(s[3], 20) || 'link'
    });
  }

  const cfg = kvRead_(sheet_(SHEET_CONFIG, CONFIG_HEADER));
  return { profile: profile, socials: socials, links: links, updatedAt: cfg.updated_at || '' };
}

/* ───────────────────────────── 쓰기 ───────────────────────────── */

function writeAll_(data) {
  const text = '@'; // 수식으로 해석되지 않게 전부 텍스트 서식으로 기록

  const pSh = sheet_(SHEET_PROFILE, PROFILE_HEADER);
  pSh.clearContents();
  pSh.getRange(1, 1, 1, 2).setNumberFormat(text).setValues([PROFILE_HEADER]).setFontWeight('bold');
  pSh.getRange(2, 1, 5, 2).setNumberFormat(text).setValues([
    ['name', data.profile.name],
    ['role', data.profile.role],
    ['bio_ko', data.profile.bio.ko],
    ['bio_en', data.profile.bio.en],
    ['status', data.profile.status]
  ]);

  const lSh = sheet_(SHEET_LINKS, LINKS_HEADER);
  lSh.clearContents();
  lSh.getRange(1, 1, 1, LINKS_HEADER.length).setNumberFormat(text).setValues([LINKS_HEADER]).setFontWeight('bold');
  if (data.links.length) {
    const lRows = data.links.map(function (l) {
      return [l.id, l.title, l.tag, l.icon, l.url, l.desc.ko, l.desc.en, l.visible ? 'TRUE' : 'FALSE'];
    });
    lSh.getRange(2, 1, lRows.length, LINKS_HEADER.length).setNumberFormat(text).setValues(lRows);
  }

  const sSh = sheet_(SHEET_SOCIALS, SOCIALS_HEADER);
  sSh.clearContents();
  sSh.getRange(1, 1, 1, SOCIALS_HEADER.length).setNumberFormat(text).setValues([SOCIALS_HEADER]).setFontWeight('bold');
  if (data.socials.length) {
    const sRows = data.socials.map(function (s) { return [s.id, s.label, s.url, s.icon]; });
    sSh.getRange(2, 1, sRows.length, SOCIALS_HEADER.length).setNumberFormat(text).setValues(sRows);
  }

  const updatedAt = new Date().toISOString();
  kvWrite_(sheet_(SHEET_CONFIG, CONFIG_HEADER), 'updated_at', updatedAt);
  return updatedAt;
}

/* ───────────────────────── 검증·정리 ───────────────────────── */

function validatePayload_(body) {
  if (!body || typeof body !== 'object' || !Array.isArray(body.links)) return null;

  const p = body.profile && typeof body.profile === 'object' ? body.profile : {};
  const bio = p.bio && typeof p.bio === 'object' ? p.bio : {};
  const clean = {
    profile: {
      name: str_(p.name, 40),
      role: str_(p.role, 60),
      bio: { ko: str_(bio.ko, 120), en: str_(bio.en, 160) },
      status: str_(p.status, 60)
    },
    socials: [],
    links: []
  };

  const rawSocials = Array.isArray(body.socials) ? body.socials : [];
  rawSocials.slice(0, 12).forEach(function (s) {
    if (!s || typeof s !== 'object') return;
    const url = safeUrl_(s.url);
    if (!url) return;
    clean.socials.push({
      id: str_(s.id, 30) || ('s' + (clean.socials.length + 1)),
      label: str_(s.label, 24) || 'Link',
      url: url,
      icon: str_(s.icon, 20) || 'link'
    });
  });

  body.links.slice(0, 100).forEach(function (l) {
    if (!l || typeof l !== 'object') return;
    const url = safeUrl_(l.url);
    if (!url) return;
    const title = str_(l.title, 60);
    if (!title) return;
    const desc = l.desc && typeof l.desc === 'object' ? l.desc : {};
    clean.links.push({
      id: str_(l.id, 60).replace(/[^a-zA-Z0-9_-]/g, '') || ('l' + (clean.links.length + 1)),
      title: title,
      tag: str_(l.tag, 24) || 'Link',
      icon: str_(l.icon, 20) || 'link',
      url: url,
      desc: { ko: str_(desc.ko, 120), en: str_(desc.en, 160) },
      visible: l.visible !== false
    });
  });

  return clean;
}

/** http:// 또는 https:// 주소만 통과 (javascript:, data: 등 차단) */
function safeUrl_(v) {
  let s = String(v == null ? '' : v).trim();
  if (!s) return '';
  if (!/^[a-zA-Z][a-zA-Z0-9+.\-]*:/.test(s)) s = 'https://' + s;
  const m = /^https?:\/\/([a-z0-9.\-]+)(:\d+)?(\/[^\s]*)?$/i.exec(s);
  if (!m) return '';
  if (m[1].indexOf('.') === -1) return '';
  return s;
}

function parseVisible_(v) {
  if (v === null || v === undefined || v === '') return true;
  const s = String(v).trim().toLowerCase();
  return !(s === 'false' || s === '0' || s === 'no' || s === 'n' || s === '숨김' || s === 'x');
}

function str_(v, max) {
  return String(v == null ? '' : v).trim().slice(0, max || 500);
}

function safeEqual_(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function errMsg_(err) {
  return String((err && err.message) || err || 'unknown');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ───────────────────────── 시트 도우미 ───────────────────────── */

function ss_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('스프레드시트에 연결된 스크립트가 아니에요. Google 시트에서 [확장 프로그램 → Apps Script]로 여세요.');
  }
  return ss;
}

function sheet_(name, header) {
  const ss = ss_();
  let sh = ss.getSheetByName(name);

  if (!sh && name === SHEET_PROFILE) {
    // 첫 실행이면 기본 시트(시트1 / Sheet1)를 profile 탭으로 재사용
    const plain = ss.getSheets().filter(function (s) {
      return ['Sheet1', '시트1', 'Sheet 1', '시트 1'].indexOf(s.getName()) !== -1;
    });
    if (plain.length === 1) sh = plain[0].setName(name);
  }
  if (!sh) sh = ss.insertSheet(name);

  if (header && header.length) {
    const first = sh.getRange(1, 1, 1, header.length).getValues()[0];
    const isEmpty = first.every(function (c) { return String(c == null ? '' : c).trim() === ''; });
    if (isEmpty) {
      sh.getRange(1, 1, 1, header.length).setNumberFormat('@').setValues([header]).setFontWeight('bold');
      try { sh.setFrozenRows(1); } catch (err) {}
    }
  }
  return sh;
}

function kvRead_(sh) {
  const rows = sh.getDataRange().getValues();
  const map = {};
  for (let i = 1; i < rows.length; i++) {
    const k = String(rows[i][0] == null ? '' : rows[i][0]).trim();
    if (!k) continue;
    map[k] = rows[i][1] == null ? '' : String(rows[i][1]);
  }
  return map;
}

function kvWrite_(sh, key, value) {
  const rows = sh.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === key) {
      sh.getRange(i + 1, 2).setNumberFormat('@').setValue(String(value));
      return;
    }
  }
  sh.getRange(rows.length + 1, 1, 1, 2).setNumberFormat('@').setValues([[key, String(value)]]);
}
