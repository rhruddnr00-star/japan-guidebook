/* 일본여행 가이드북 - 화면 스크립트 */
(() => {
'use strict';
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FIELDS = ['task', 'title', 'jp', 'region', 'catch', 'body', 'points', 'access', 'hours', 'tip', 'phrase', 'src', 'map', 'mission', 'after', 'compare'];

/* ---------- 코너 유형: 유형마다 학생이 쓰는 칸과 책자 제목이 달라집니다 ----------
   [칸 이름, 작은 설명, 예시, 책자에 찍히는 제목] · 적지 않은 칸은 학생 화면과 책자에서 숨깁니다 */
const PHRASE_OPT = ['쓸모 있는 일본어', '선택 · 한 줄에 하나씩: 일본어 | 읽는 법 | 뜻', 'これはいくらですか | 코레와 이쿠라데스카 | 이거 얼마예요?', '쓸모 있는 일본어'];
const TYPES = {
  place: { name: '장소형', fields: {
    title: ['장소 이름', '', '예: 후시미 이나리 신사'],
    jp: ['일본어 표기', '선택', '예: 伏見稲荷大社'],
    region: ['지역', '도시나 동네', '예: 교토 · 후시미'],
    catch: ['한 줄 소개', '', '예: 끝없이 이어지는 주황빛 도리이 터널'],
    body: ['소개 글', '어떤 곳인지, 왜 가 볼 만한지', ''],
    points: ['꼭 해 볼 것', '한 줄에 하나씩', '여우 모양 에마에 소원 쓰기\n정상까지 올라가 교토 시내 보기', '꼭 해 볼 것'],
    access: ['가는 법', '', '예: JR 이나리역에서 걸어서 1분', '가는 법'],
    hours: ['시간·요금', '', '예: 24시간 / 무료', '시간·요금'],
    map: ['지도 링크', '구글 지도에서 장소를 찾고 [공유 → 링크 복사]한 주소', 'https://maps.app.goo.gl/...'],
    tip: ['여행 꿀팁·주의할 점', '', '예: 낮에는 붐비니 아침 일찍 가면 사진 찍기 좋아요', '여행 꿀팁'],
    phrase: PHRASE_OPT } },
  info: { name: '정보형', fields: {
    title: ['주제 이름', '', '예: 교통카드 쓰는 법'],
    jp: ['일본어 표기', '선택', '예: 交通系ICカード'],
    catch: ['한 줄 소개', '', '예: 카드 한 장으로 전철도 편의점도 해결'],
    body: ['소개 글', '무엇인지, 여행에서 왜 필요한지', ''],
    points: ['추천 목록 또는 순서', '한 줄에 하나씩', '역 기계에서 카드 사기\n현금으로 충전하기\n개찰구에 카드 대기', '추천·순서'],
    hours: ['가격·비용', '', '예: 한 그릇에 900엔 안팎', '가격·비용'],
    tip: ['꿀팁·주의할 점', '', '예: 카드 잔액은 역 기계에서 확인할 수 있어요', '꿀팁·주의할 점'],
    phrase: PHRASE_OPT } },
  culture: { name: '문화형', fields: {
    title: ['주제 이름', '', '예: 일본 고등학생의 하루'],
    jp: ['일본어 표기', '선택', '예: 高校生の一日'],
    catch: ['한 줄 소개', '', '예: 닮은 듯 다른 두 나라의 학교생활'],
    body: ['소개 글', '어떤 문화인지, 무엇이 흥미로운지', ''],
    compare: ['한국과 일본 비교', '한 줄에 하나씩: 항목 | 한국 | 일본', '식사할 때 | 숟가락과 젓가락을 쓴다 | 주로 젓가락을 쓴다', '한국과 일본 비교'],
    points: ['지켜야 할 예절', '한 줄에 하나씩', '전철에서는 통화하지 않기\n신발을 벗으면 가지런히 놓기', '지켜야 할 예절'],
    access: ['일본 친구에게 할 질문', '한 줄에 하나씩', '학교 끝나면 보통 뭐 해?\n요즘 인기 있는 노래는 뭐야?', '일본 친구에게 물어보기'],
    phrase: PHRASE_OPT } },
  phrase: { name: '표현형', fields: {
    title: ['주제 이름', '', '예: 이것만 알면 통한다! 여행 일본어'],
    catch: ['한 줄 소개', '', '예: 인사부터 길 묻기까지 아홉 마디'],
    body: ['소개 글', '어떤 표현을 골랐는지, 언제 쓰는지', ''],
    phrase: ['상황별 표현', '# 뒤에 상황을 쓰고, 그 아래에 한 줄에 하나씩: 일본어 | 읽는 법 | 뜻', '# 인사와 자기소개\nはじめまして | 하지메마시테 | 처음 뵙겠습니다\n# 식당에서\nおすすめは何ですか | 오스스메와 난데스카 | 추천 메뉴가 뭐예요?', '상황별 표현'],
    tip: ['말할 때 주의할 점', '', '예: 처음 만난 사람에게는 です·ます로 끝나는 말을 써요', '말할 때 주의할 점'] } }
};
const COMMON = ['task', 'src', 'mission', 'after'];
const guessType = n => /표현|일본어|회화/.test(n) ? 'phrase' : /문화|예절|매너|학교/.test(n) ? 'culture' : /맛집|음식|쇼핑|기념품|교통|이동|준비/.test(n) ? 'info' : 'place';
const typeOf = t => !t ? 'place' : TYPES[t.type] ? t.type : guessType(String(t.name || ''));
// 코너 유형에서 쓰지 않는 칸은 빈 값으로 봅니다 (저장된 내용은 지우지 않음)
function shown(e, t) {
  const f = TYPES[typeOf(t)].fields, o = Object.assign({}, e);
  FIELDS.forEach(k => { if (!f[k] && !COMMON.includes(k)) o[k] = ''; });
  return o;
}
const INFO_KEYS = ['title', 'sub', 'date', 'place', 'intro', 'notice'];
const S = { role: '', me: null, info: {}, tasks: [], entries: [], schedule: [], notices: [], missions: [], subs: [], feed: [], progress: [], students: [], status: {} };
let teacher = false;

/* ---------- Supabase 연결 ---------- */
const C = window.GUIDE_CONFIG || {};
const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY, { auth: { storageKey: 'japan-guidebook', detectSessionInUrl: false } });
function msgOf(e) {
  const m = String((e && e.message) || e || '');
  if (/fetch|network|load failed/i.test(m)) return '서버에 연결하지 못했습니다. 인터넷 연결을 확인하세요.';
  if (/invalid login/i.test(m)) return '이메일이나 비밀번호가 맞지 않습니다.';
  if (/rate limit/i.test(m)) return '접속이 한꺼번에 몰렸습니다. 잠시 뒤에 다시 해 주세요.';
  if (/anonymous/i.test(m)) return '학생 입장 설정이 꺼져 있습니다. 선생님께 알려 주세요.';
  if (/row-level security|permission denied|jwt/i.test(m)) return '권한이 없습니다. 나갔다가 다시 들어와 주세요.';
  if (/check constraint/i.test(m)) return '너무 길거나 형식이 맞지 않는 칸이 있습니다.';
  return m || '오류가 났습니다.';
}
async function ok(q) { const { data, error } = await q; if (error) throw new Error(msgOf(error)); return data; }
const T = n => sb.from(n);

/* 비공개 사진은 한 시간짜리 임시 주소로 봅니다 */
const urls = new Map();
async function sign(paths) {
  const now = Date.now(), need = [...new Set(paths.filter(p => p && !(urls.has(p) && urls.get(p).t > now)))];
  for (let i = 0; i < need.length; i += 100) {
    const { data } = await sb.storage.from('photos').createSignedUrls(need.slice(i, i + 100), 3600);
    (data || []).forEach(d => { if (d.signedUrl) urls.set(d.path, { u: d.signedUrl, t: now + 50 * 60000 }); });
  }
}
const photoUrl = p => (urls.get(p) || {}).u || '';
async function upload(folder, blob) {
  const id = crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  const path = `${folder}/${id}.jpg`;
  await ok(sb.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg' }));
  return path;
}
async function dropPhotos(paths) { paths = paths.filter(Boolean); if (paths.length) { try { await sb.storage.from('photos').remove(paths); } catch (_) {} } }

const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
const clock = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' });
const dayName = d => { const [, m, n] = d.split('-').map(Number); return `${m}월 ${n}일(${'일월화수목금토'[new Date(d + 'T12:00:00Z').getUTCDay()]})`; };
const tripDays = () => [...new Set(S.schedule.map(x => x.day))].sort();

/* ---------- 데이터 불러오기 ---------- */
let loading = false, again = false;
async function loadAll(quiet) {
  if (loading) { again = true; return; }
  loading = true;
  if (!quiet) status('불러오는 중…');
  try {
    const { data: { session: s } } = await sb.auth.getSession();
    const who = s ? await ok(sb.rpc('who_am_i')) : {};
    S.role = who.teacher ? 'teacher' : who.student ? 'student' : who.viewer ? 'viewer' : '';
    S.me = who.student || null; teacher = S.role === 'teacher';
    if (S.role) S.feed = await ok(sb.rpc('gallery_feed'));
    if (S.role === 'teacher' || S.role === 'student') {
      const [bi, sc, no, co, pa, mi, su, pr] = await Promise.all([
        ok(T('book_info').select('*').maybeSingle()), ok(T('schedule_items').select('*').order('day').order('start_time').order('id')),
        ok(T('notices').select('*').order('created_at', { ascending: false })), ok(T('corners').select('*').order('sort').order('id')),
        ok(T('pages').select('*')), ok(T('missions').select('*').order('sort').order('id')),
        ok(T('submissions').select('*').order('created_at', { ascending: false })), ok(sb.rpc('mission_progress'))]);
      const b = bi || {};
      S.schedule = sc; S.notices = no; S.missions = mi; S.subs = su; S.progress = pr;
      S.info = { title: b.title, sub: b.subtitle, date: b.dates, place: b.place, intro: b.intro, notice: b.promises };
      const vis = sc.filter(x => !x.is_hidden);
      S.info.schedule = [...new Set(vis.map(x => x.day))].map((d, i) => `# ${i + 1}일차 · ${dayName(d)}\n` + vis.filter(x => x.day === d).map(x => [x.start_time, x.title, x.place || ''].map(v => v.replace(/\|/g, '/')).join(' | ')).join('\n')).join('\n');
      S.tasks = co.map(c => ({ id: String(c.id), name: c.name, guide: c.guide || '', type: c.type, order: c.sort }));
      S.entries = pa.map(toEntry);
      if (teacher) {
        const [st, ts] = await Promise.all([ok(T('students').select('*').order('sid')), ok(sb.rpc('teacher_status'))]);
        S.students = st; S.status = ts || {};
      }
    }
    await sign([...S.feed.map(x => x.photo_path), ...S.subs.map(x => x.photo_path), ...S.entries.map(x => x.photo)]);
    status(''); renderAll();
  } catch (e) { if (!quiet || !S.role) status('불러오지 못했습니다: ' + msgOf(e), true); if (!S.role) route(); }
  loading = false;
  if (again) { again = false; loadAll(true); }
}
const toEntry = p => Object.assign({}, p, { name: p.author, task: p.corner_id == null ? '' : String(p.corner_id), photo: p.photo_path || '' });

/* ---------- 입장 ---------- */
const WHY = { code: '참가자 코드가 맞지 않습니다.', not_found: '학번과 이름을 다시 확인해 주세요. 명단에 없으면 선생님께 말씀해 주세요.', pin: '비밀번호가 맞지 않습니다. 5번 틀리면 10분 동안 잠깁니다.', locked: '비밀번호를 여러 번 틀려 잠시 잠겼습니다. 10분 뒤에 다시 하거나 선생님께 초기화를 부탁하세요.', pin_format: '비밀번호는 숫자 4자리입니다.', pin_mismatch: '두 번 넣은 비밀번호가 다릅니다.', no_session: '다시 한 번 눌러 주세요.' };
async function guest() {
  const { data: { session: s } } = await sb.auth.getSession();
  if (!s) await ok(sb.auth.signInAnonymously());
}
$('g-student').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('g-ok'); b.disabled = true; say('g-msg', '확인하는 중…');
  try {
    await guest();
    const r = await ok(sb.rpc('student_login', { p_code: $('g-code').value.trim(), p_sid: $('g-sid').value.trim(), p_name: $('g-name').value.trim(), p_pin: $('g-pin').value.trim(), p_confirm: $('g-new').hidden ? null : $('g-pin2').value.trim() }));
    if (r.ok) { say('g-msg', ''); $('g-student').reset(); $('g-new').hidden = true; location.hash = 'trip'; await loadAll(); }
    else if (r.reason === 'new_pin') { $('g-new').hidden = false; $('g-pin2').focus(); say('g-msg', '처음 들어오셨네요. 방금 쓴 비밀번호를 한 번 더 넣어 주세요. 꼭 기억해 두세요!', true); }
    else say('g-msg', WHY[r.reason] || '들어가지 못했습니다.', false);
  } catch (err) { say('g-msg', msgOf(err), false); }
  b.disabled = false;
});
$('g-teacher').addEventListener('submit', async e => {
  e.preventDefault(); say('t-msg', '확인하는 중…');
  try {
    await ok(sb.auth.signInWithPassword({ email: $('t-mail').value.trim(), password: $('t-pass').value }));
    $('t-pass').value = ''; location.hash = 'manage'; await loadAll();
    say('t-msg', teacher ? '' : '교사로 등록되지 않은 계정입니다.', false);
  } catch (err) { say('t-msg', msgOf(err), false); }
});
$('g-clark').addEventListener('submit', async e => {
  e.preventDefault(); say('k-msg', '確認しています…');
  try {
    await guest();
    const r = await ok(sb.rpc('gallery_login', { p_code: $('k-code').value.trim() }));
    if (r.ok) { say('k-msg', ''); $('k-code').value = ''; await loadAll(); }
    else say('k-msg', r.reason === 'closed' ? 'ギャラリーの公開期間は終了しました。' : 'コードが正しくありません。', false);
  } catch (err) { say('k-msg', '接続できませんでした。もう一度お試しください。', false); }
});
$('leave').addEventListener('click', async () => {
  if (S.me) { try { localStorage.removeItem('gb-draft-' + S.me.sid); } catch (_) {} }
  const jp = S.role === 'viewer';
  await sb.auth.signOut({ scope: 'local' });
  Object.assign(S, { role: '', me: null, info: {}, tasks: [], entries: [], schedule: [], notices: [], missions: [], subs: [], feed: [], progress: [], students: [], status: {} });
  teacher = false; urls.clear(); closeEdit(); closeSub(); location.hash = jp ? 'clark' : ''; renderAll(); route();
});

/* ---------- 도움 함수 ---------- */
function status(t, err) { const e = $('st'); e.textContent = t || ''; e.className = 'status' + (err ? ' err' : ''); }
const say = (id, t, ok) => { const m = $(id); m.className = ok === undefined ? '' : ok ? 'ok' : 'bad'; m.textContent = t || ''; };
const tasksSorted = () => [...S.tasks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
const eid = e => String(e.sid || e.id || '');   // 학번은 교사에게만 오므로 공개 화면에서는 id를 씁니다
const bySid = (a, b) => eid(a).localeCompare(eid(b), 'ko', { numeric: true });
const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const safeUrl = u => /^https:\/\//.test(String(u || '')) ? String(u) : '';
const armed = new Set();
function twice(btn, k, label) {
  if (armed.has(k)) { armed.delete(k); return true; }
  armed.add(k); btn.textContent = '한 번 더 누르면 실행';
  setTimeout(() => { if (armed.delete(k)) btn.textContent = label; }, 4000);
  return false;
}
/* ---------- 표지 ---------- */
function renderCover() {
  const i = S.info;
  const jp = S.role === 'viewer' || (!S.role && location.hash === '#clark');
  $('c-title').textContent = i.title || (jp ? '日韓交流ギャラリー 2027' : '2027 일본 여행 가이드북');
  $('c-sub').textContent = i.sub || (jp ? 'シンソン高等学校 × クラーク記念国際高等学校' : '신성고등학교 X 클라크기념국제고');
  $('c-kick').hidden = jp; $('c-meta').hidden = !i.date; $('c-stats').hidden = !i.date;
  $('c-date').textContent = i.date || '미정'; $('c-place').textContent = i.place || '미정';
  $('s-tasks').textContent = S.tasks.length;
  $('s-entries').textContent = S.entries.filter(e => e.approved).length;
  document.title = $('c-title').textContent;
}

/* ---------- 디지털북 ---------- */
let P = [], cur = 0;
const PG = $('pages');

function guidePage(p, n, total) {
  const F = TYPES[typeOf(p.g.t)].fields, e = shown(p.e, p.g.t), H = k => esc((F[k] || [])[3] || '');
  const pts = lines(e.points), cmp = lines(e.compare), img = photoUrl(e.photo), map = safeUrl(e.map);
  const box = (k, arr) => arr.length ? `<div class="box"><h3>${H(k)}</h3><ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const ask = typeOf(p.g.t) === 'culture';
  const info = [['access', ask ? '' : e.access], ['hours', e.hours]].filter(r => r[1]);
  const side = box('points', pts) + (ask ? box('access', lines(e.access)) : '') +
    (info.length || map ? `<div class="box">${info.length ? `<dl>${info.map(r => `<div><dt>${H(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>` : ''}${map ? `<p style="margin:${info.length ? '12px' : '0'} 0 0"><a class="maplink" href="${esc(map)}" target="_blank" rel="noopener">지도에서 보기 ↗</a></p>` : ''}</div>` : '');
  return `<article class="sheet gp">${e.approved ? '' : '<span class="badge wait pend">선생님 확인 전</span>'}
  <div class="run"><b>${esc(p.g.t.name)}</b>${e.region ? `<span class="tag">${esc(e.region)}</span>` : ''}</div>
  ${img ? `<figure class="gphoto"><img src="${esc(img)}" alt="${esc(e.title)} 사진" loading="lazy"></figure>` : ''}
  <h2 class="nm">${esc(e.title || '제목 없음')}</h2>${e.jp ? `<p class="jp" lang="ja">${esc(e.jp)}</p>` : ''}${e.catch ? `<p class="catch">${esc(e.catch)}</p>` : ''}
  <div class="gcols${side ? '' : ' one'}"><p class="body">${esc(e.body)}</p>${side ? `<div>${side}</div>` : ''}</div>
  ${cmp.length ? `<table class="cmp"><caption>${H('compare')}</caption><thead><tr><th scope="col">항목</th><th scope="col">한국</th><th scope="col">일본</th></tr></thead><tbody>${cmp.map(l => { const c = l.split('|').map(x => x.trim()); return `<tr><th scope="row">${esc(c[0])}</th><td>${esc(c[1] || '')}</td><td>${esc(c[2] || '')}</td></tr>`; }).join('')}</tbody></table>` : ''}
  ${lines(e.phrase).length ? `<div class="phr"><h3>${H('phrase')}</h3>${lines(e.phrase).map(l => l.startsWith('#') ? `<p class="sit">${esc(l.replace(/^#+\s*/, ''))}</p>` : phraseRow(l)).join('')}</div>` : ''}
  ${e.tip ? `<div class="tip"><b>${H('tip')}</b>${esc(e.tip)}</div>` : ''}
  ${e.mission ? `<div class="mission"><b>현장 미션</b><span>${esc(e.mission)}</span></div>` : ''}
  ${e.after ? `<div class="after"><b>다녀와서 한 줄</b>${esc(e.after)}</div>` : ''}
  ${e.src ? `<p class="src">참고: ${esc(e.src)}</p>` : ''}
  <div class="pfoot"><span>글 · ${esc(e.name)}</span><span class="num">${n} / ${total}</span></div></article>`;
}
function phraseRow(l, from) {
  const c = l.split('|').map(x => x.trim());
  return `<div class="pr"><span class="j" lang="ja">${esc(c[0])}</span><span class="r">${esc(c[1] || '')}</span><span>${esc(c[2] || '')}</span>${typeof from === 'string' ? `<span class="from">${esc(from)}</span>` : ''}</div>`;
}
function scheduleHtml(text) {
  let html = '', open = false;
  lines(text).forEach(l => {
    if (l.startsWith('#')) { if (open) html += '</div>'; html += `<div class="day"><h3>${esc(l.replace(/^#+\s*/, ''))}</h3>`; open = true; return; }
    if (!open) { html += '<div class="day">'; open = true; }
    const c = l.split('|').map(x => x.trim());
    html += `<div class="slot"><span class="tm">${esc(c[0])}</span><span>${esc(c[1] || '')}</span><span class="wh">${esc(c[2] || '')}</span></div>`;
  });
  return html + (open ? '</div>' : '');
}

function buildPages() {
  const i = S.info, title = i.title || '일본여행 가이드북';
  const tasks = tasksSorted(), ids = new Set(tasks.map(t => t.id));
  const groups = tasks.map(t => ({ t, list: S.entries.filter(e => e.task === t.id).sort(bySid) }));
  const orphan = S.entries.filter(e => !ids.has(e.task)).sort(bySid);
  if (orphan.length) groups.push({ t: { id: 'none', name: '코너 미지정', guide: '삭제되었거나 고르지 않은 코너의 페이지입니다.' }, list: orphan });
  const out = [{ key: 'cover', label: '표지', text: title }, { key: 'toc', label: '차례·여는 글', text: [i.intro, i.notice].join(' ') }];
  if (lines(i.schedule).length) out.push({ key: 'schedule', label: '여행 일정표', text: i.schedule, kind: 'schedule' });
  groups.forEach((g, n) => {
    out.push({ key: 't-' + g.t.id, label: `${n + 1}. ${g.t.name}`, text: g.t.name, g, n });
    g.list.forEach(e => out.push({ key: 'e-' + eid(e), label: `　${e.title || '제목 없음'} · ${e.name || ''}`, text: [e.sid, e.name, g.t.name, ...FIELDS.filter(k => k !== 'task').map(k => shown(e, g.t)[k])].join(' '), e, g }));
  });
  const phrases = [];
  const seen = new Set();
  groups.forEach(g => g.list.forEach(e => lines(e.phrase).forEach(l => {
    if (l.startsWith('#')) return;
    const k = l.split('|')[0].trim(); if (!k || seen.has(k)) return; seen.add(k); phrases.push([l, `${e.title} · ${e.name}`]);
  })));
  if (phrases.length) out.push({ key: 'phrasebook', label: '여행 일본어 모음', text: phrases.map(p => p.join(' ')).join(' '), kind: 'phrases', phrases });

  const total = out.length, foot = n => `<div class="pfoot"><span>${esc(title)}</span><span class="num">${n} / ${total}</span></div>`;
  out.forEach((p, k) => {
    const n = k + 1;
    if (p.key === 'cover') p.html = `<div class="sheet cover-p"><div class="sun"></div><div class="run"><span>우리가 만든 여행 안내 책자</span><span>표지</span></div>
      <h2>${esc(title)}</h2>${i.sub ? `<p class="csub">${esc(i.sub)}</p>` : ''}
      <div class="cmeta"><span><b>일정</b>${esc(i.date || '미정')}</span><span><b>여행지</b>${esc(i.place || '미정')}</span><span><b>만든 사람</b>${S.entries.length}명</span></div><div class="cbar"></div>${foot(n)}</div>`;
    else if (p.key === 'toc') p.html = `<div class="sheet"><div class="run"><span>${esc(title)}</span><b>차례</b></div>
      ${i.intro ? `<div class="block"><h3>여는 글</h3>${esc(i.intro)}</div>` : ''}${i.notice ? `<div class="block notice"><h3>함께 지킬 약속</h3>${esc(i.notice)}</div>` : ''}
      <h2 class="ph">차례</h2>${out.length > 2 ? `<ul class="tocl">${out.slice(2).map(x => `<li class="${x.e ? 's' : ''}"><button type="button" data-goto="${esc(x.key)}"><span class="t">${esc(x.e ? (x.e.title || '제목 없음') : x.label)}</span>${x.g && !x.e ? `<span class="c">${x.g.list.length}쪽</span>` : ''}<span class="dots"></span><span class="n">${out.indexOf(x) + 1}</span></button></li>`).join('')}</ul>` : `<p class="empty">아직 코너가 없습니다.${teacher ? ' 교사 탭에서 코너를 추가하세요.' : ''}</p>`}${foot(n)}</div>`;
    else if (p.kind === 'schedule') p.html = `<div class="sheet"><div class="run"><span>${esc(title)}</span><b>여행 일정표</b></div><h2 class="ph">여행 일정표</h2>${scheduleHtml(i.schedule)}${foot(n)}</div>`;
    else if (p.kind === 'phrases') p.html = `<div class="sheet"><div class="run"><span>${esc(title)}</span><b>부록</b></div><h2 class="ph">여행 일본어 모음</h2><p class="lead">친구들이 각 페이지에 적은 표현을 한곳에 모았습니다.</p><div class="phr"><h3>일본어 · 읽는 법 · 뜻</h3>${p.phrases.map(x => phraseRow(x[0], x[1])).join('')}</div>${foot(n)}</div>`;
    else if (!p.e) p.html = `<div class="sheet div-p"><p class="tno">코너 ${p.n + 1}</p><h2>${esc(p.g.t.name)}</h2>${p.g.t.guide ? `<p class="guide">${esc(p.g.t.guide)}</p>` : ''}
      <div class="mem">${p.g.list.length ? p.g.list.map(e => `<span>${esc(e.title || '제목 없음')} · ${esc(e.name)}</span>`).join('') : '<span>아직 실린 페이지가 없습니다</span>'}</div>${foot(n)}</div>`;
    else p.html = guidePage(p, n, total);
  });
  return out;
}
function renderBook() {
  const keep = P[cur] && P[cur].key;
  P = buildPages();
  PG.innerHTML = P.map(p => `<section class="page" data-key="${esc(p.key)}" aria-roledescription="페이지">${p.html}</section>`).join('');
  $('jump').innerHTML = P.map((p, k) => `<option value="${k}">${k + 1}쪽 · ${esc(p.label)}</option>`).join('');
  const k = P.findIndex(p => p.key === keep);
  go(k < 0 ? Math.min(cur, P.length - 1) : k, true);
}
function go(k, instant) {
  k = Math.max(0, Math.min(P.length - 1, k)); cur = k;
  PG.scrollTo({ left: k * PG.clientWidth, behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  if (!instant) toPageTop();
  showNo();
}
// 페이지를 넘기면 새 페이지의 맨 위부터 보이게
function toPageTop() {
  const pg = PG.children[cur]; if (pg) pg.scrollTop = 0;
  const top = PG.getBoundingClientRect().top;
  if (top < 0) window.scrollTo({ top: window.scrollY + top - 8 });
}

/* 화면 크기: 자동 / 휴대폰 / PC */
let viewMode = 'auto'; try { viewMode = localStorage.getItem('gb-view') || 'auto'; } catch (_) {}
function applyMode() {
  const small = window.innerWidth < 700;
  const phone = viewMode === 'phone' || (viewMode === 'auto' && small);
  document.body.classList.toggle('phone', phone);
  document.body.classList.toggle('framed', phone && !small);
  $('vm').value = viewMode;
  requestAnimationFrame(() => PG.scrollTo({ left: cur * PG.clientWidth }));
}
$('vm').addEventListener('change', e => { viewMode = e.target.value; try { localStorage.setItem('gb-view', viewMode); } catch (_) {} applyMode(); });
addEventListener('resize', applyMode);
applyMode();
function showNo() { $('pno').textContent = `${cur + 1} / ${P.length}`; $('jump').value = String(cur); $('prev').disabled = cur <= 0; $('next').disabled = cur >= P.length - 1; }
let scrollT;
PG.addEventListener('scroll', () => { clearTimeout(scrollT); scrollT = setTimeout(() => { const k = Math.round(PG.scrollLeft / (PG.clientWidth || 1)); if (k !== cur) { cur = k; showNo(); toPageTop(); } }, 120); });
const pgObs = new ResizeObserver(() => PG.scrollTo({ left: cur * PG.clientWidth })); pgObs.observe(PG);
$('prev').addEventListener('click', () => go(cur - 1));
$('next').addEventListener('click', () => go(cur + 1));
$('jump').addEventListener('change', e => go(+e.target.value));
PG.addEventListener('click', e => { const a = e.target.closest('[data-goto]'); if (a) go(P.findIndex(p => p.key === a.dataset.goto)); });
addEventListener('keydown', e => {
  if ($('v-book').hidden || e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
  else if (e.key === 'Home') { e.preventDefault(); go(0); } else if (e.key === 'End') { e.preventDefault(); go(P.length - 1); }
});
function find(from) {
  const q = $('q').value.trim().toLowerCase(); if (!q) { $('qn').textContent = ''; return; }
  const hits = P.map((p, k) => String(p.text || '').toLowerCase().includes(q) ? k : -1).filter(k => k >= 0);
  if (!hits.length) { $('qn').textContent = '찾는 내용이 없습니다.'; return; }
  const k = hits.find(k => k >= from) ?? hits[0];
  $('qn').textContent = `${hits.length}쪽에서 찾음 · ${hits.indexOf(k) + 1}번째 (Enter: 다음)`; go(k);
}
$('q').addEventListener('input', () => find(0));
$('q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); find(cur + 1); } });
$('big').addEventListener('click', () => { const on = document.body.classList.toggle('big'); $('big').setAttribute('aria-pressed', on); $('big').textContent = on ? '기본 크기' : '크게 보기'; try { localStorage.setItem('gb-big', on ? '1' : ''); } catch (_) {} });
try { if (localStorage.getItem('gb-big')) { document.body.classList.add('big'); $('big').textContent = '기본 크기'; $('big').setAttribute('aria-pressed', 'true'); } } catch (_) {}
$('print').addEventListener('click', () => window.print());
$('reload').addEventListener('click', () => loadAll());

/* ---------- 오늘·미션 ---------- */
let day = null, dayPicked = false;
const fresh = x => x.changed_at && Date.now() - new Date(x.changed_at) < 3 * 864e5;
const ST = { pending: ['확인 대기', 'wait'], approved: ['갤러리에 실림', 'done'], hidden: ['실리지 않음', ''] };
function missionCard(m) {
  const mine = S.subs.filter(s => s.mission_id === m.id && (teacher || s.sid === (S.me || {}).sid));
  const team = m.scope === 'team' && S.me && S.me.team ? S.progress.filter(p => p.mission_id === m.id && p.team === S.me.team) : [];
  const done = teacher ? '' : mine.length ? '<span class="badge done">올렸어요</span>' : team.length ? '<span class="badge done">우리 조가 올렸어요</span>' : m.is_required ? '<span class="badge wait">필수</span>' : '<span class="badge">선택</span>';
  return `<div class="mcard"><div class="row"><b>${esc(m.title_ko)}</b><span class="badge">${m.scope === 'team' ? '조별 1명' : '각자'}</span>${done}</div><p class="ja" lang="ja">${esc(m.title_ja)}</p>${m.guide ? `<p>${esc(m.guide)}</p>` : ''}${teacher ? `<p class="lead">올린 글 ${mine.length}개</p>` : `<button class="sm pri" type="button" data-sub="${m.id}">올리기</button>`}</div>`;
}
function renderTrip() {
  const days = tripDays(), t = today(), now = clock();
  if (!dayPicked || !days.includes(day)) day = days.includes(t) ? t : days.find(d => d > t) || days[days.length - 1];
  const left = days.length ? Math.round((new Date(days[0]) - new Date(t)) / 864e5) : 0;
  $('t-notices').innerHTML = S.notices.filter(n => n.is_active).map(n => `<div class="nbox">${esc(n.body)}</div>`).join('');
  $('t-dday').textContent = left > 0 ? `출발까지 ${left}일 남았습니다.` : '';
  $('t-days').innerHTML = days.map((d, i) => `<button type="button" class="sm${d === day ? ' pri' : ''}" data-day="${d}" aria-pressed="${d === day}">${i + 1}일차 · ${dayName(d)}</button>`).join('');
  const list = S.schedule.filter(x => x.day === day && !x.is_hidden), act = S.missions.filter(m => m.is_active);
  const cur = day === t ? list.filter(x => x.start_time <= now).pop() : null;
  $('t-list').innerHTML = list.map(x => `<div class="titem${cur === x ? ' now' : ''}"><span class="tm">${esc(x.start_time)}</span><div><b>${esc(x.title)}</b>${cur === x ? ' <span class="badge done">지금</span>' : ''}${fresh(x) ? ' <span class="badge wait">변경됨</span>' : ''}<p class="wh">${esc(x.place || '')}</p>${fresh(x) && x.before_change ? `<p class="was">변경 전: ${esc(x.before_change)}</p>` : ''}${act.filter(m => m.schedule_id === x.id).map(missionCard).join('')}</div></div>`).join('') || '<p class="empty">일정이 없습니다.</p>';
  const shownIds = new Set(S.schedule.filter(x => !x.is_hidden).map(x => x.id)), loose = act.filter(m => !shownIds.has(m.schedule_id));
  $('t-loose').innerHTML = loose.length ? '<h3>그 밖의 미션</h3>' + loose.map(missionCard).join('') : '';
  $('t-free').hidden = teacher;
  const mine = S.me ? S.subs.filter(s => s.sid === S.me.sid) : [];
  $('t-mine').innerHTML = mine.length ? '<h3>내가 올린 것</h3><div class="cards">' + mine.map(s => subCard(s, `<button class="sm del" type="button" data-sdel="${s.id}">삭제</button>`)).join('') + '</div>' : '';
}
function subCard(s, btns, who) {
  const m = S.missions.find(m => m.id === s.mission_id), u = photoUrl(s.photo_path);
  return `<article class="card">${u ? `<img src="${esc(u)}" alt="${esc(m ? m.title_ko : '오늘의 사진')}" loading="lazy">` : ''}<div><div class="row"><b>${esc(m ? m.title_ko : '오늘의 사진')}</b><span class="badge ${ST[s.status][1]}">${ST[s.status][0]}</span></div>${who ? `<p class="lead">${esc(who)}</p>` : ''}${s.body ? `<p>${esc(s.body)}</p>` : ''}<div class="row">${btns}</div></div></article>`;
}
$('t-days').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) { day = b.dataset.day; dayPicked = true; renderTrip(); } });

/* 올리기 창 */
let subFor = null, subBlob = null;
function openSub(id) {
  const m = S.missions.find(m => m.id === id); subFor = m ? m.id : null; subBlob = null;
  $('sf').reset(); $('sf-title').textContent = m ? m.title_ko : '오늘의 사진 올리기'; $('sf-guide').textContent = m ? m.guide || '' : '교류 활동이나 여행 중에 찍은 사진을 올려 주세요.';
  $('sf-prev').innerHTML = '<span>사진 없음</span>'; $('sf-con').hidden = true; say('sf-msg', ''); $('sub').showModal();
}
function closeSub() { subBlob = null; if ($('sub').open) $('sub').close(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-sub]'); if (b) openSub(+b.dataset.sub); });
$('sf-x').addEventListener('click', closeSub);
$('sf-photo').addEventListener('change', async e => {
  const f = e.target.files[0]; subBlob = null; $('sf-con').hidden = true; if (!f) { $('sf-prev').innerHTML = '<span>사진 없음</span>'; return; }
  say('sf-msg', '사진을 줄이는 중…');
  try { subBlob = await shrink(f, 1600, .82); preview('sf-prev', subBlob); $('sf-con').hidden = false; say('sf-msg', ''); }
  catch (_) { e.target.value = ''; say('sf-msg', '이 사진은 읽을 수 없습니다. JPG나 PNG 사진을 골라 주세요.', false); }
});
$('sf').addEventListener('submit', async e => {
  e.preventDefault(); const body = $('sf-body').value.trim();
  if (!subBlob && !body) { say('sf-msg', '사진이나 글을 넣어 주세요.', false); return; }
  if (subBlob && !$('sf-ok').checked) { say('sf-msg', '사진에 나온 사람에게 허락을 받았는지 확인해 주세요.', false); return; }
  $('sf-send').disabled = true; say('sf-msg', '올리는 중…'); let path = null;
  try {
    if (subBlob) path = await upload(S.me.folder, subBlob);
    await ok(T('submissions').insert({ sid: S.me.sid, mission_id: subFor, body: body || null, photo_path: path, consent: !!path }));
    closeSub(); status('올렸습니다. 선생님이 확인하면 갤러리에 실립니다.'); await loadAll(true); status('올렸습니다. 선생님이 확인하면 갤러리에 실립니다.');
  } catch (err) { if (path) dropPhotos([path]); say('sf-msg', '올리지 못했습니다: ' + msgOf(err), false); }
  $('sf-send').disabled = false;
});
$('t-mine').addEventListener('click', async e => {
  const b = e.target.closest('[data-sdel]'); if (!b || !twice(b, 's' + b.dataset.sdel, '삭제')) return;
  try { await delSub(+b.dataset.sdel); } catch (err) { status('삭제하지 못했습니다: ' + msgOf(err), true); }
});
async function delSub(id) { const s = S.subs.find(s => s.id === id); await ok(T('submissions').delete().eq('id', id)); if (s) await dropPhotos([s.photo_path]); await loadAll(true); }

/* ---------- 갤러리 ---------- */
function renderGallery() {
  const jp = S.role === 'viewer', k = jp ? 'title_ja' : 'title_ko', sel = $('ga-f'), c = sel.value;
  $('ga-h').textContent = jp ? '交流ギャラリー' : '갤러리';
  $('ga-lead').textContent = jp ? '写真やコメントの保存・SNSへの転載はご遠慮ください。' : '선생님이 확인한 사진과 글입니다. 다른 사람의 사진을 저장하거나 SNS에 올리지 마세요.';
  const names = [...new Set(S.feed.map(x => x[k]))];
  sel.innerHTML = `<option value="">${jp ? 'すべて' : '전체 보기'}</option>` + names.map(n => `<option>${esc(n)}</option>`).join('');
  sel.value = names.includes(c) ? c : ''; sel.setAttribute('aria-label', jp ? '活動を選ぶ' : '활동 고르기');
  const list = S.feed.filter(x => !sel.value || x[k] === sel.value);
  $('ga-list').innerHTML = list.map(x => { const u = photoUrl(x.photo_path); return `<article class="card">${u ? `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="${esc(x[k])}" loading="lazy"></a>` : ''}<div><b>${esc(x[k])}</b>${x.body ? `<p>${esc(x.body)}</p>` : ''}</div></article>`; }).join('') || `<p class="empty">${jp ? 'まだ写真がありません。' : '아직 실린 사진이 없습니다.'}</p>`;
}
$('ga-f').addEventListener('change', renderGallery);

/* ---------- 내 페이지 쓰기 ---------- */
let session = null;   // {sid,name,folder,entry}
let photoBlob = null, removePhoto = false, dirty = false;
const dkey = () => 'gb-draft-' + session.sid;

function renderTaskSelect() {
  const sel = $('w-task'), c = sel.value;
  sel.innerHTML = '<option value="">코너를 고르세요</option>' + tasksSorted().map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');
  sel.value = c; showHint();
}
function showHint() { const t = S.tasks.find(t => t.id === $('w-task').value); $('w-hint').textContent = t && t.guide ? '쓰기 안내 · ' + t.guide : ''; $('w-hint').hidden = !(t && t.guide); applyType(t); }
function applyType(t) {
  const f = TYPES[typeOf(t)].fields;
  $('w-rest').hidden = !t;                       // 코너를 골라야 나머지 칸이 보입니다
  document.querySelectorAll('#wf label[data-k]').forEach(l => {
    const d = f[l.dataset.k]; l.hidden = !d; if (!d) return;
    l.querySelector('.lt').textContent = d[0]; l.querySelector('small').textContent = d[1];
    $('w-' + l.dataset.k).placeholder = d[2];
  });
  $('w-phrase').rows = typeOf(t) === 'phrase' ? 12 : 3;
  countBody();
}
function countBody() { const n = $('w-body').value.trim().length; $('w-count').textContent = `${n}자 · 300자 안팎이면 한 쪽에 알맞아요`; $('w-count').classList.toggle('bad', n > 400); }
$('w-body').addEventListener('input', countBody);
$('w-task').addEventListener('change', showHint);

function startEdit(who, entry) {
  session = { sid: who.sid, name: who.name, folder: who.folder, entry: entry || null };
  photoBlob = null; removePhoto = false; dirty = false; $('w-photo').value = '';
  FIELDS.forEach(k => $('w-' + k).value = entry ? entry[k] || '' : '');
  say('w-msg', ''); say('ph-msg', '');
  try { // 저장하지 못하고 닫은 글 되살리기
    const d = JSON.parse(localStorage.getItem(dkey()) || 'null');
    if (d && !teacher) { FIELDS.forEach(k => { if (d[k] !== undefined) $('w-' + k).value = d[k]; }); dirty = true; say('w-msg', '저장하지 않은 글을 되살렸습니다. 확인하고 저장해 주세요.', true); }
  } catch (_) {}
  showHint(); preview('ph-prev', entry ? photoUrl(entry.photo) : ''); $('ph-del').hidden = !(entry && entry.photo);
  $('w-who').textContent = `${who.sid} ${who.name}${teacher ? ' · 교사 권한' : ''}`;
  showState(); $('wf').hidden = false; $('w-none').hidden = true; $('w-del').hidden = !entry; $('w-close').hidden = !teacher;
}
function showState() {
  const e = session && session.entry, b = $('w-state');
  b.className = 'badge' + (e ? e.approved ? ' done' : ' wait' : '');
  b.textContent = !e ? '새 페이지' : e.approved ? '가이드북에 실림' : '선생님 확인 대기';
}
function closeEdit() { session = null; photoBlob = null; removePhoto = false; dirty = false; $('wf').reset(); $('wf').hidden = true; $('w-none').hidden = false; }
// 쓰는 중에는 자동 새로고침이 입력한 내용을 바꾸지 않습니다
function renderWrite() {
  if (S.role === 'student' && (!session || (!dirty && !photoBlob && !removePhoto && !$('wf').contains(document.activeElement)))) startEdit(S.me, S.entries.find(e => e.sid === S.me.sid));
}
$('w-close').addEventListener('click', () => { closeEdit(); location.hash = 'manage'; });
$('wf').addEventListener('input', e => {
  if (!session || e.target.type === 'file') return; dirty = true; if (teacher) return;
  const d = {}; FIELDS.forEach(k => d[k] = $('w-' + k).value); try { localStorage.setItem(dkey(), JSON.stringify(d)); } catch (_) {}
});

function preview(id, src) {
  const box = $(id), old = box.dataset.blob; if (old) { URL.revokeObjectURL(old); delete box.dataset.blob; }
  if (src instanceof Blob) { src = URL.createObjectURL(src); box.dataset.blob = src; }
  box.innerHTML = src ? `<img src="${esc(src)}" alt="고른 사진 미리보기">` : '<span>사진 없음</span>';
}
$('w-photo').addEventListener('change', async e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  say('ph-msg', '사진을 줄이는 중…');
  try { photoBlob = await shrink(f, 1600, .82); removePhoto = false; preview('ph-prev', photoBlob); $('ph-del').hidden = false; say('ph-msg', '저장하면 사진이 올라갑니다.', true); }
  catch (err) { say('ph-msg', '이 사진은 읽을 수 없습니다. JPG나 PNG 사진을 골라 주세요.', false); e.target.value = ''; }
});
$('ph-del').addEventListener('click', () => { photoBlob = null; removePhoto = true; $('w-photo').value = ''; preview('ph-prev', ''); $('ph-del').hidden = true; say('ph-msg', '저장하면 사진이 빠집니다.', true); });
// 사진을 줄여 다시 저장하므로 촬영 위치(GPS) 정보도 함께 지워집니다
function shrink(file, max, q) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); c.toBlob(b => b ? res(b) : rej(new Error('bad image')), 'image/jpeg', q);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}

$('wf').addEventListener('submit', async e => {
  e.preventDefault(); if (!session) return;
  const f = {}; FIELDS.forEach(k => f[k] = $('w-' + k).value.trim());
  if (!f.task || !f.title || !f.body) { say('w-msg', '코너, 장소·주제 이름, 소개 글은 꼭 써 주세요.', false); return; }
  if (f.map && !/^https:\/\//.test(f.map)) { say('w-msg', '지도 링크는 https:// 로 시작하는 주소를 붙여 넣어 주세요.', false); return; }
  $('w-save').disabled = true; say('w-msg', photoBlob ? '사진과 함께 저장하는 중…' : '저장하는 중…');
  const old = session.entry && session.entry.photo || null; let path = null;
  try {
    if (photoBlob) path = await upload(session.folder, photoBlob);
    const row = Object.assign({}, f, { corner_id: +f.task, photo_path: path || (removePhoto ? null : old) }); delete row.task;
    const q = session.entry ? T('pages').update(row).eq('sid', session.sid) : T('pages').insert(Object.assign(row, { sid: session.sid }));
    const p = await ok(q.select().single());
    if (old && old !== p.photo_path) dropPhotos([old]);
    session.entry = toEntry(p); photoBlob = null; removePhoto = false; dirty = false; $('w-photo').value = '';
    try { localStorage.removeItem(dkey()); } catch (_) {}
    showState(); $('w-del').hidden = false; say('ph-msg', '');
    say('w-msg', p.approved ? '저장했습니다.' : '저장했습니다. 선생님이 확인하면 가이드북에 실립니다.', true);
    document.activeElement.blur(); const keep = $('w-msg').textContent; await loadAll(true); say('w-msg', keep, true);
  } catch (err) { if (path) dropPhotos([path]); say('w-msg', '저장하지 못했습니다: ' + msgOf(err) + (teacher ? '' : ' 쓴 글은 이 기기에 남아 있습니다.'), false); }
  $('w-save').disabled = false;
});
$('w-del').addEventListener('click', async e => {
  if (!session) return; if (!twice(e.target, 'mine', '내 페이지 삭제')) return;
  try {
    await delPage(session.sid); try { localStorage.removeItem(dkey()); } catch (_) {}
    e.target.textContent = '내 페이지 삭제'; closeEdit(); await loadAll(true); status('페이지를 삭제했습니다.');
  } catch (err) { e.target.textContent = '내 페이지 삭제'; say('w-msg', '삭제하지 못했습니다: ' + msgOf(err), false); }
});
async function delPage(sid) { const p = S.entries.find(x => x.sid === sid); await ok(T('pages').delete().eq('sid', sid)); if (p) await dropPhotos([p.photo]); }

/* ---------- 교사 ---------- */
let infoTouched = false, mtab = 'check';
const busy = id => $(id).contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || $(id).dataset.touched === '1';
['m-sched', 'm-miss', 'm-tasks', 'm-roster'].forEach(id => $(id).addEventListener('input', () => $(id).dataset.touched = '1'));
const untouch = id => { $(id).dataset.touched = ''; };
$('m-nav').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { mtab = b.dataset.m; showTab(); } });
function showTab() { document.querySelectorAll('[data-m]').forEach(b => { b.classList.toggle('pri', b.dataset.m === mtab); b.setAttribute('aria-pressed', b.dataset.m === mtab); }); document.querySelectorAll('[data-mp]').forEach(p => p.hidden = p.dataset.mp !== mtab); }
// 교사 화면의 저장·삭제 공통 처리
async function act(btn, fn, done) {
  btn.disabled = true;
  try { await fn(); btn.blur(); await loadAll(true); status(done || '저장했습니다.'); }
  catch (err) { status('실패: ' + msgOf(err), true); }
  btn.disabled = false;
}

function renderManage() {
  if (!teacher) return;
  showTab();
  if (!infoTouched) INFO_KEYS.forEach(k => $('m-' + k).value = S.info[k] || '');
  const nm = Object.fromEntries(S.students.map(s => [s.sid, s.name])), tn = Object.fromEntries(S.tasks.map(t => [t.id, t.name]));
  // 사진·미션 확인
  const wait = S.subs.filter(s => s.status === 'pending').length, all = $('m-all').checked;
  $('m-scount').className = 'badge ' + (wait ? 'wait' : 'done'); $('m-scount').textContent = `전체 ${S.subs.length} · 확인 대기 ${wait}`;
  $('m-subs').innerHTML = S.subs.filter(s => all || s.status === 'pending').map(s => subCard(s,
    (s.status !== 'approved' ? `<button class="sm ok-b" type="button" data-st="approved" data-id="${s.id}">싣기</button>` : '') + (s.status !== 'hidden' ? `<button class="sm" type="button" data-st="hidden" data-id="${s.id}">${s.status === 'approved' ? '내리기' : '싣지 않기'}</button>` : '') + `<button class="sm del" type="button" data-del="${s.id}">삭제</button>`,
    `${s.sid} ${nm[s.sid] || ''}${s.team ? ' · ' + s.team : ''}`)).join('') || `<p class="empty">${all ? '아직 올린 사진이 없습니다.' : '확인할 사진이 없습니다.'}</p>`;
  // 학생 페이지
  const pending = S.entries.filter(e => !e.approved).length, wrote = new Set(S.entries.map(e => e.sid)), none = S.students.filter(s => !wrote.has(s.sid));
  $('m-count').className = 'badge' + (pending ? ' wait' : ' done'); $('m-count').textContent = `전체 ${S.entries.length} · 확인 대기 ${pending}`;
  $('m-none').textContent = S.students.length ? none.length ? `아직 쓰지 않은 학생 ${none.length}명: ${none.map(s => s.name).join(', ')}` : '모든 학생이 페이지를 썼습니다.' : '';
  const list = S.entries.filter(e => !$('m-pending').checked || !e.approved).sort(bySid);
  $('m-students').innerHTML = list.length ? `<table class="stack"><thead><tr><th>학번</th><th>이름</th><th>코너 · 제목</th><th>상태</th><th>관리</th></tr></thead><tbody>${list.map(e => `<tr>
    <td data-l="학번">${esc(e.sid)}</td><td data-l="이름">${esc(e.name)}</td><td data-l="제목">${esc(tn[e.task] || '미지정')} · ${esc(e.title)}${e.photo ? ' 📷' : ''}</td>
    <td data-l="상태"><span class="badge ${e.approved ? 'done' : 'wait'}">${e.approved ? '실림' : '확인 대기'}</span></td>
    <td data-l="관리"><div class="row"><button class="sm ${e.approved ? '' : 'ok-b'}" data-appr="${esc(e.sid)}" data-v="${e.approved ? '' : '1'}" type="button">${e.approved ? '확인 취소' : '확인 완료'}</button><button class="sm" data-view="${esc(e.sid)}" type="button">보기</button><button class="sm" data-edit="${esc(e.sid)}" type="button">고치기</button><button class="sm del" data-mdel="${esc(e.sid)}" type="button">삭제</button></div></td></tr>`).join('')}</tbody></table>` : `<p class="empty">${$('m-pending').checked ? '확인 대기 중인 페이지가 없습니다.' : '아직 학생이 쓴 페이지가 없습니다.'}</p>`;
  // 공지
  $('m-notices').innerHTML = S.notices.map(n => `<div class="mtask"><p class="nb">${esc(n.body)}</p><div class="row"><button class="sm" type="button" data-non="${n.id}" data-v="${n.is_active ? '' : '1'}">${n.is_active ? '내리기' : '다시 띄우기'}</button><button class="sm del" type="button" data-ndel="${n.id}">삭제</button><span class="badge ${n.is_active ? 'done' : ''}">${n.is_active ? '표시 중' : '내림'}</span></div></div>`).join('');
  // 일정
  if (!busy('m-sched')) $('m-sched').innerHTML = tripDays().map((d, i) => `<h3>${i + 1}일차 · ${dayName(d)}</h3>` + S.schedule.filter(x => x.day === d).map(x => `<div class="srow${x.is_hidden ? ' off' : ''}" data-id="${x.id}"><input data-f="start_time" value="${esc(x.start_time)}" aria-label="시간" maxlength="5"><input data-f="title" value="${esc(x.title)}" aria-label="할 일"><input data-f="place" value="${esc(x.place)}" aria-label="장소"><div class="row"><button class="sm pri" type="button" data-a="save">저장</button><button class="sm" type="button" data-a="hide">${x.is_hidden ? '다시 보이기' : '숨기기'}</button><button class="sm del" type="button" data-a="del">삭제</button></div></div>`).join('')).join('');
  if (!$('n-day').value) $('n-day').value = tripDays()[0] || '';
  // 미션
  const opts = v => '<option value="">연결 안 함</option>' + S.schedule.map(x => `<option value="${x.id}"${x.id === v ? ' selected' : ''}>${dayName(x.day)} ${esc(x.start_time)} ${esc(x.title)}</option>`).join('');
  if (!busy('m-miss')) $('m-miss').innerHTML = S.missions.map(m => `<div class="mtask${m.is_active ? '' : ' off'}" data-id="${m.id}"><div class="grid2"><label>제목<input data-f="title_ko" value="${esc(m.title_ko)}"></label><label>일본어 제목 <small>클라크 갤러리에 표시</small><input data-f="title_ja" lang="ja" value="${esc(m.title_ja)}"></label></div><label>안내<textarea data-f="guide" rows="2">${esc(m.guide)}</textarea></label><label>연결할 일정<select data-f="schedule_id">${opts(m.schedule_id)}</select></label><div class="row"><label class="check"><input type="checkbox" data-f="is_required"${m.is_required ? ' checked' : ''}> 필수</label><label class="check"><input type="checkbox" data-f="team"${m.scope === 'team' ? ' checked' : ''}> 조별로 한 명만</label></div><div class="row"><button class="sm pri" type="button" data-a="save">저장</button><button class="sm" type="button" data-a="hide">${m.is_active ? '숨기기' : '다시 보이기'}</button><button class="sm del" type="button" data-a="del">삭제</button></div></div>`).join('');
  // 학생 명단
  const pins = new Set(S.status.pins || []);
  $('m-rcount').textContent = S.students.length + '명';
  if (!busy('m-roster')) $('m-roster').innerHTML = S.students.length ? `<table class="stack"><thead><tr><th>학번</th><th>이름</th><th>조</th><th>입장</th><th>관리</th></tr></thead><tbody>${S.students.map(s => `<tr data-id="${esc(s.sid)}"><td data-l="학번">${esc(s.sid)}</td><td data-l="이름">${esc(s.name)}</td><td data-l="조"><input data-f="team" value="${esc(s.team)}" aria-label="${esc(s.name)} 조" maxlength="10" class="tin"></td><td data-l="입장">${pins.has(s.sid) ? '입장함' : '아직'}</td><td data-l="관리"><div class="row"><button class="sm" type="button" data-a="pin" ${pins.has(s.sid) ? '' : 'disabled'}>비번 초기화</button><button class="sm del" type="button" data-a="del">삭제</button></div></td></tr>`).join('')}</tbody></table><div class="row" style="margin-top:12px"><button class="pri" type="button" data-a="teams">조 저장</button></div>` : '<p class="empty">아직 명단이 없습니다. 위 칸에 붙여 넣어 주세요.</p>';
  $('m-cstate').textContent = `학생 코드: ${S.status.join ? '정해짐' : '아직 없음'} · 클라크 코드: ${S.status.gallery ? '정해짐' : '아직 없음'} · 갤러리 공개: ${S.status.until ? S.status.until + '까지' : '날짜 없음'}`;
  $('k-link').textContent = location.origin + location.pathname + '#clark';
  // 코너
  const box = $('m-tasks'); if (busy('m-tasks')) return;
  const ts = tasksSorted();
  box.innerHTML = ts.map((t, n) => `<div class="mtask" data-id="${esc(t.id)}">
    <input data-f="name" value="${esc(t.name)}" aria-label="코너 이름">
    <label class="tysel">입력 칸 유형<select data-f="type">${Object.keys(TYPES).map(k => `<option value="${k}"${k === typeOf(t) ? ' selected' : ''}>${TYPES[k].name}</option>`).join('')}</select></label>
    <textarea data-f="guide" rows="2" aria-label="쓰기 안내">${esc(t.guide)}</textarea>
    <div class="row"><button class="sm" data-a="up" type="button" ${n ? '' : 'disabled'}>위로</button><button class="sm" data-a="down" type="button" ${n < ts.length - 1 ? '' : 'disabled'}>아래로</button><button class="sm pri" data-a="save" type="button">저장</button><button class="sm del" data-a="del" type="button">삭제</button></div></div>`).join('') || '<p class="empty">코너가 없습니다. 아래에서 추가하세요.</p>';
}
$('m-pending').addEventListener('change', renderManage); $('m-all').addEventListener('change', renderManage);
$('m-subs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.st) act(b, () => ok(T('submissions').update({ status: b.dataset.st }).eq('id', +b.dataset.id)), b.dataset.st === 'approved' ? '갤러리에 실었습니다.' : '갤러리에 싣지 않습니다.');
  else if (twice(b, 'sd' + b.dataset.del, '삭제')) act(b, () => delSub(+b.dataset.del), '삭제했습니다.');
});
$('m-students').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.appr) act(b, () => ok(T('pages').update({ approved: !!d.v }).eq('sid', d.appr)), d.v ? '가이드북에 실었습니다.' : '확인을 취소했습니다.');
  else if (d.view) { location.hash = 'book'; setTimeout(() => go(P.findIndex(p => p.key === 'e-' + d.view)), 50); }
  else if (d.edit) { startEdit(S.students.find(s => s.sid === d.edit), S.entries.find(x => x.sid === d.edit)); location.hash = 'write'; }
  else if (d.mdel && twice(b, 'd' + d.mdel, '삭제')) act(b, () => delPage(d.mdel), '삭제했습니다.');
});
/* 공지·일정 */
$('nf').addEventListener('submit', e => { e.preventDefault(); const v = $('n-body').value.trim(); if (v) act(e.submitter, async () => { await ok(T('notices').insert({ body: v })); $('n-body').value = ''; }, '공지를 띄웠습니다.'); });
$('m-notices').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.non) act(b, () => ok(T('notices').update({ is_active: !!b.dataset.v }).eq('id', +b.dataset.non)));
  else if (twice(b, 'n' + b.dataset.ndel, '삭제')) act(b, () => ok(T('notices').delete().eq('id', +b.dataset.ndel)), '삭제했습니다.'); });
const TIME = /^([01]\d|2[0-4]):[0-5]\d$/, fixTime = v => /^\d:\d\d$/.test(v = v.trim()) ? '0' + v : v;
$('m-sched').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const r = b.closest('.srow'), id = +r.dataset.id, x = S.schedule.find(x => x.id === id), g = k => r.querySelector(`[data-f=${k}]`).value.trim();
  if (b.dataset.a === 'save') { const t = fixTime(g('start_time')); if (!TIME.test(t) || !g('title')) { status('시간은 09:30처럼 쓰고, 할 일을 적어 주세요.', true); return; }
    act(b, async () => { await ok(T('schedule_items').update({ start_time: t, title: g('title'), place: g('place') || null }).eq('id', id)); untouch('m-sched'); }, '일정을 바꿨습니다. 학생 화면에 "변경됨"으로 표시됩니다.'); }
  else if (b.dataset.a === 'hide') act(b, async () => { await ok(T('schedule_items').update({ is_hidden: !x.is_hidden }).eq('id', id)); untouch('m-sched'); });
  else if (twice(b, 'i' + id, '삭제')) act(b, async () => { await ok(T('schedule_items').delete().eq('id', id)); untouch('m-sched'); }, '삭제했습니다.');
});
$('n-sched').addEventListener('submit', e => { e.preventDefault(); const t = fixTime($('n-time').value); if (!TIME.test(t)) { status('시간은 09:30처럼 써 주세요.', true); return; }
  act(e.submitter, async () => { await ok(T('schedule_items').insert({ day: $('n-day').value, start_time: t, title: $('n-title').value.trim(), place: $('n-place').value.trim() || null })); $('n-time').value = $('n-title').value = $('n-place').value = ''; }, '일정을 추가했습니다.'); });
/* 미션 */
$('m-miss').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const r = b.closest('.mtask'), id = +r.dataset.id, m = S.missions.find(m => m.id === id), g = k => r.querySelector(`[data-f=${k}]`);
  const run = (fn, msg) => act(b, async () => { await fn(); untouch('m-miss'); }, msg);
  if (b.dataset.a === 'save') { if (!g('title_ko').value.trim() || !g('title_ja').value.trim()) { status('한국어와 일본어 제목을 모두 적어 주세요.', true); return; }
    run(() => ok(T('missions').update({ title_ko: g('title_ko').value.trim(), title_ja: g('title_ja').value.trim(), guide: g('guide').value.trim(), schedule_id: +g('schedule_id').value || null, is_required: g('is_required').checked, scope: g('team').checked ? 'team' : 'personal' }).eq('id', id))); }
  else if (b.dataset.a === 'hide') run(() => ok(T('missions').update({ is_active: !m.is_active }).eq('id', id)));
  else if (twice(b, 'ms' + id, '삭제')) run(() => ok(T('missions').delete().eq('id', id)), '미션을 삭제했습니다. 이미 올린 사진은 남아 있습니다.');
});
$('n-miss').addEventListener('submit', e => { e.preventDefault(); act(e.submitter, async () => { await ok(T('missions').insert({ title_ko: $('nm-ko').value.trim(), title_ja: $('nm-ja').value.trim(), guide: $('nm-guide').value.trim(), sort: Math.max(0, ...S.missions.map(m => m.sort)) + 1 })); $('n-miss').reset(); }, '미션을 추가했습니다.'); });
/* 학생·코드 */
$('rf').addEventListener('submit', e => {
  e.preventDefault(); const rows = [], bad = [];
  lines($('r-text').value).forEach(l => { const c = l.replace(/^(\d{4,6})(?=[^\d\s,])/, '$1 ').split(/[\s,]+/).map(x => x.trim()).filter(Boolean); if (/^\d{4,6}$/.test(c[0] || '') && c[1]) { const r = { sid: c[0], name: c[1] }; const old = S.students.find(s => s.sid === c[0]); r.team = c.slice(2).join(' ') || (old && old.team) || null; rows.push(r); } else bad.push(l); });
  if (bad.length || !rows.length) { say('r-msg', bad.length ? `읽을 수 없는 줄: ${bad.slice(0, 3).join(' / ')}` : '명단을 붙여 넣어 주세요.', false); return; }
  if (new Set(rows.map(r => r.sid)).size < rows.length) { say('r-msg', '같은 학번이 두 번 있습니다.', false); return; }
  say('r-msg', ''); act(e.submitter, async () => { await ok(T('students').upsert(rows, { onConflict: 'sid' })); $('r-text').value = ''; }, `${rows.length}명을 저장했습니다.`);
});
$('m-roster').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  if (b.dataset.a === 'teams') { act(b, async () => { for (const r of $('m-roster').querySelectorAll('tr[data-id]')) { const v = r.querySelector('input').value.trim() || null, s = S.students.find(s => s.sid === r.dataset.id); if (s && (s.team || null) !== v) await ok(T('students').update({ team: v }).eq('sid', s.sid)); } untouch('m-roster'); }, '조를 저장했습니다.'); return; }
  const sid = b.closest('tr').dataset.id;
  if (b.dataset.a === 'pin') { if (twice(b, 'r' + sid, '비번 초기화')) act(b, () => ok(sb.rpc('reset_pin', { p_sid: sid })), '비밀번호를 초기화했습니다. 학생이 다시 들어올 때 새로 정합니다.'); }
  else if (twice(b, 'x' + sid, '삭제')) act(b, async () => { const ph = [...S.entries.filter(x => x.sid === sid).map(x => x.photo), ...S.subs.filter(x => x.sid === sid).map(x => x.photo_path)]; await ok(T('students').delete().eq('sid', sid)); await dropPhotos(ph); }, '학생과 그 학생이 올린 것을 모두 삭제했습니다.');
});
$('cf').addEventListener('submit', e => {
  e.preventDefault(); const j = $('c-join').value.trim(), g = $('c-gal').value.trim(), u = $('c-until').value;
  if (!j && !g && !u) { say('c-msg', '바꿀 칸을 채워 주세요.', false); return; }
  if ((j && j.length < 8) || (g && g.length < 8)) { say('c-msg', '코드는 8자 이상으로 정해 주세요.', false); return; }
  if (j && j === g) { say('c-msg', '학생 코드와 클라크 코드는 다르게 정해 주세요.', false); return; }
  say('c-msg', ''); act(e.submitter, async () => { await ok(sb.rpc('set_codes', { p_join: j || null, p_gallery: g || null, p_until: u || null })); $('cf').reset(); }, '코드를 저장했습니다. 다시 볼 수 없으니 따로 적어 두세요.');
});
/* 책자 정보·코너 */
$('mf').addEventListener('input', () => infoTouched = true);
$('mf').addEventListener('submit', e => { e.preventDefault(); const v = k => $('m-' + k).value.trim();
  act(e.submitter, async () => { await ok(T('book_info').update({ title: v('title') || '일본 여행 가이드북', subtitle: v('sub'), dates: v('date'), place: v('place'), intro: v('intro'), promises: v('notice') }).eq('id', 1)); infoTouched = false; }); });
$('af').addEventListener('submit', e => { e.preventDefault(); const name = $('a-name').value.trim(); if (!name) return;
  act(e.submitter, async () => { await ok(T('corners').insert({ name, guide: $('a-guide').value.trim(), type: guessType(name), sort: Math.max(0, ...S.tasks.map(t => t.order)) + 1 })); $('af').reset(); }, '코너를 추가했습니다.'); });
$('m-tasks').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const box = b.closest('.mtask'), id = +box.dataset.id, a = b.dataset.a, ts = tasksSorted(), n = ts.findIndex(t => +t.id === id), g = k => box.querySelector(`[data-f=${k}]`).value.trim();
  const run = (fn, msg) => act(b, async () => { await fn(); untouch('m-tasks'); }, msg);
  if (a === 'save') { if (g('name')) run(() => ok(T('corners').update({ name: g('name'), guide: g('guide'), type: g('type') }).eq('id', id))); }
  else if (a === 'del') { if (twice(b, 't' + id, '삭제')) run(() => ok(T('corners').delete().eq('id', id)), '코너를 삭제했습니다. 학생 글은 "코너 미지정"에 남아 있습니다.'); }
  else { const o = ts[n + (a === 'up' ? -1 : 1)]; if (!o) return; ts[n + (a === 'up' ? -1 : 1)] = ts[n]; ts[n] = o; run(async () => { for (let i = 0; i < ts.length; i++) if (ts[i].order !== i + 1) await ok(T('corners').update({ sort: i + 1 }).eq('id', +ts[i].id)); }, '순서를 바꿨습니다.'); }
});

/* ---------- 화면 전환 ---------- */
const VIEWS = { '': [], viewer: ['gallery'], student: ['trip', 'book', 'gallery', 'write'], teacher: ['manage', 'trip', 'book', 'gallery', 'write'] };
function route() {
  const can = VIEWS[S.role], h = location.hash.slice(1), v = can.includes(h) ? h : can[0] || '';
  const jp = S.role === 'viewer' || (!S.role && h === 'clark');
  document.documentElement.lang = jp ? 'ja' : 'ko';
  $('gate').hidden = !!S.role; $('g-kr').hidden = jp; $('g-clark').hidden = !jp;
  ['trip', 'book', 'gallery', 'write', 'manage'].forEach(n => $('v-' + n).hidden = n !== v);
  document.querySelectorAll('nav.tabs a').forEach(a => { a.hidden = !can.includes(a.dataset.v) || jp || (a.dataset.v === 'write' && teacher && !session); a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  $('who').hidden = !S.role; $('who-n').textContent = S.role === 'teacher' ? '선생님' : S.me ? `${S.me.name}${S.me.team ? ' · ' + S.me.team : ''}` : ''; $('leave').textContent = jp ? '退出' : '나가기';
  if (v === 'book') PG.scrollTo({ left: cur * PG.clientWidth });
}
addEventListener('hashchange', () => { status(''); route(); });
function renderAll() { renderCover(); renderBook(); renderTaskSelect(); renderTrip(); renderGallery(); renderManage(); renderWrite(); route(); }
setInterval(() => { if (!document.hidden && S.role) loadAll(true); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.role) loadAll(true); });

route(); loadAll();
})();
