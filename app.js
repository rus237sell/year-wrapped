{
const C = window.WRAPPED || {};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => Math.round(n).toLocaleString('en-US');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons ---------- */
const HEART = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 4.3 2.5.7-1.2 2.1-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5l2.6 7.2 7.4.3-5.8 4.7 2 7.3L12 16.8 5.8 21l2-7.3L2 9l7.4-.3z"/></svg>';
const SPARK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z"/></svg>';
const SOUND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
const MUTED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
const ICONS = [HEART, STAR, SPARK];

/* ---------- floating background ---------- */
$('#bg').innerHTML = Array.from({length: 16}, (_, i) =>
  `<i style="left:${(i * 61) % 100}%;--s:${14 + (i * 7) % 22}px;--t:${12 + (i * 5) % 14}s;--d:-${(i * 3.1) % 20}s;--c:${['#ff8fb0','#ffb8cb','#e8346a','#ffd1df'][i % 4]}">${ICONS[i % 3]}</i>`).join('');

const stk = (icon, css) => `<div class="stk" style="${css}">${icon}</div>`;
const blob = css => `<div class="blob" style="${css}"></div>`;

/* ---------- numbers ---------- */
const days = +C.daysTogether || 0;
const D = {
  days,
  pct: Math.round(days / (C.daysInYearSoFar || 365) * 100),
  hours: days * (C.hoursPerDay || 0),
  minutes: days * (C.hoursPerDay || 0) * 60,
  hugs: days * (C.hugsPerDay || 0),
  meals: days * (C.mealsPerDay || 0),
  cooked: Math.round(days * (C.cookShare || 0)),
  hungry: days * (C.hungryPerDay || 0),
};
D.movies = Math.round(D.minutes / 110);
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_LONG = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const mvals = Array.isArray(C.months) && C.months.length === 12 ? C.months.map(Number) : null;
const mmax = mvals ? Math.max(...mvals) : 0;
const mtop = mvals ? mvals.indexOf(mmax) : -1;

const cnt = (n, cls = 'num') => `<div class="${cls}" data-count="${Math.round(n)}">0</div>`;
const rv = (i, html, tag = 'div', cls = '') => `<${tag} class="rv ${cls}" style="--i:${i}">${html}</${tag}>`;

/* ---------- slides ---------- */
const S = [];
const add = (theme, html, extra = {}) => S.push({theme, html, ...extra});
const barChart = (vals, labels, top) => {
  const mx = Math.max(...vals, 1);
  return `<div class="months rv" style="--i:3;grid-template-columns:repeat(${vals.length},minmax(0,1fr))">${vals.map((v, i) =>
    `<div class="${i === top ? 'top' : ''}"><em>${fmt(v)}</em><b data-h="${v / mx * 100}"></b>${labels[i]}</div>`).join('')}</div>`;
};
const list = (items, from = 2) => `<ol class="top5">${items.slice(0, 5).map((t, i) => rv(i + from, esc(t), 'li')).join('')}</ol>`;

add('t-pink', `
  ${blob('--c:#fff;--s:260px;right:-90px;top:60px')}
  ${stk(HEART, '--s:70px;--c:#e8346a;right:34px;top:110px;--r:12deg')}
  ${stk(SPARK, '--s:34px;--c:#fff;left:30px;bottom:120px')}
  ${rv(0, `Hi ${esc(C.her)}.`, 'h1')}
  ${rv(1, `${esc(C.year)} had a lot of us in it. So I counted.`, 'p', 'sub')}
  ${rv(2, `Here's our year, wrapped.`, 'p', 'hand')}`);

if (C.firstDay) add('t-butter', `
  ${stk(STAR, '--s:54px;--c:#e8346a;right:40px;top:120px')}
  ${rv(0, 'Our first photo together on the calendar', 'p', 'kick')}
  ${rv(1, esc(C.firstDay), 'h2')}
  ${rv(2, 'Day one of a lot of days.', 'p', 'sub')}`);

add('t-berry', `
  ${blob('--c:#ff6f98;--s:300px;right:-120px;bottom:-60px')}
  ${stk(HEART, '--s:56px;--c:#ffe788;right:36px;top:110px;--r:-14deg')}
  ${rv(0, 'This year we spent', 'p', 'kick')}
  ${rv(1, cnt(D.days))}
  ${rv(2, 'days together', 'div', 'unit')}
  ${rv(3, `About one day in every three. And those are just the ones with receipts.`, 'p', 'sub')}`);

if (mvals) add('t-mint', `
  ${stk(SPARK, '--s:40px;--c:#e8346a;right:34px;top:100px')}
  ${rv(0, 'Our biggest month', 'p', 'kick')}
  ${rv(1, `${MONTHS_LONG[mtop]} was peak us`, 'h2')}
  ${rv(2, `${fmt(mmax)} days together in ${MONTHS_LONG[mtop]}.${mvals[3] === 0 ? ' April was long distance. We don’t talk about April.' : ''}`, 'p', 'sub')}
  ${barChart(mvals, MONTHS.map(m => m[0]), mtop)}`, {dur: 8, bg: `${C.year}-${String(mtop + 1).padStart(2, '0')}-`});

if (C.weekdays) {
  const wl = Object.keys(C.weekdays), wv = wl.map(k => +C.weekdays[k] || 0), wm = Math.max(...wv);
  const best = wl.filter((k, i) => wv[i] === wm);
  const full = {Mon:'Mondays',Tue:'Tuesdays',Wed:'Wednesdays',Thu:'Thursdays',Fri:'Fridays',Sat:'Saturdays',Sun:'Sundays'};
  add('t-sky', `
    ${stk(HEART, '--s:36px;--c:#e8346a;right:34px;top:104px')}
    ${rv(0, 'Our favorite day to hang out', 'p', 'kick')}
    ${rv(1, best.map(b => full[b] || b).join(' and '), 'h2')}
    ${rv(2, best.length > 1 ? `A tie, ${wm} each. Honestly, any day worked.` : `${wm} times. But honestly, any day worked.`, 'p', 'sub')}
    ${barChart(wv, wl.map(w => w.slice(0, 2)), wv.indexOf(wm))}`);
}

add('t-lilac', `
  ${stk(STAR, '--s:44px;--c:#ffe788;right:40px;top:120px')}
  ${rv(0, 'Time together, in minutes', 'p', 'kick')}
  ${rv(1, cnt(D.minutes))}
  ${rv(2, 'minutes', 'div', 'unit')}
  ${rv(3, `About ${fmt(D.hours)} hours. Enough for ${fmt(D.movies)} movies, and we still rewatched the same ones.`, 'p', 'sub')}`);

if (C.whoMoves) add('t-peach', `
  ${stk(SPARK, '--s:36px;--c:#e8346a;right:34px;top:104px')}
  ${rv(0, 'Who made the move?', 'p', 'kick')}
  ${rv(1, 'Honestly, a tie', 'h2')}
  <div class="duo">
    ${rv(2, `<span><b>${esc(C.him)}</b> ${esc(C.whoMoves.him)}</span>`)}
    ${rv(3, `<span><b>${esc(C.her)}</b> ${esc(C.whoMoves.her)}</span>`)}
  </div>`);

add('t-cherry', `
  ${stk(HEART, '--s:90px;--c:#ff8fb0;right:20px;top:96px;--r:16deg')}
  ${stk(HEART, '--s:44px;--c:#ffb8cb;left:26px;bottom:130px;--r:-10deg')}
  ${rv(0, 'Kisses', 'p', 'kick')}
  ${rv(1, cnt(C.kisses))}
  ${rv(2, 'and counting', 'div', 'unit')}
  ${rv(3, 'Give or take. We rounded down.', 'p', 'sub')}`);

add('t-butter', `
  ${stk(SPARK, '--s:36px;--c:#e8346a;left:34px;top:120px')}
  ${rv(0, 'Hugs given and received', 'p', 'kick')}
  ${rv(1, cnt(D.hugs))}
  ${rv(2, 'hugs', 'div', 'unit')}
  ${rv(3, `${esc(C.hugsPerDay)} a day, on average. Experts say 8. We are overachievers.`, 'p', 'sub')}`);

if (C.sleepovers) add('t-sky', `
  ${stk(STAR, '--s:30px;--c:#fff;right:60px;top:110px')}
  ${stk(STAR, '--s:20px;--c:#fff;right:110px;top:160px')}
  ${rv(0, 'Shlep overs', 'p', 'kick')}
  ${rv(1, cnt(C.sleepovers))}
  ${rv(2, 'nights of not saying goodbye', 'div', 'unit')}
  ${rv(3, `Only ${fmt(C.sleepoversProven)} we can prove in writing. After September it stopped being a question.`, 'p', 'sub')}`);

if (C.penny) add('t-lilac', `
  ${stk(HEART, '--s:50px;--c:#e8346a;right:30px;top:100px;--r:10deg')}
  ${stk(STAR, '--s:28px;--c:#ffe788;left:40px;bottom:120px')}
  ${rv(0, 'Special guest star of the year', 'p', 'kick')}
  ${rv(1, 'Penny', 'h1')}
  ${rv(2, esc(C.penny), 'p', 'sub')}
  ${rv(3, 'Times she was the third wheel: all of them.', 'p', 'hand')}`);

add('t-mint', `
  ${stk(HEART, '--s:40px;--c:#e8346a;right:30px;top:100px')}
  ${rv(0, 'The food report', 'p', 'kick')}
  ${rv(1, 'We ate well this year', 'h2')}
  <div class="duo">
    ${rv(2, `${cnt(D.meals)}<span>meals together</span>`)}
    ${rv(3, `${cnt(D.hungry)}<span>times someone said “I'm hungry”</span>`)}
  </div>
  ${C.food ? rv(4, esc(C.food), 'p', 'sub') : ''}`);

const tints = [['#ffb8cb','#e8346a'],['#d9ccff','#8f7bff'],['#bff0d9','#38b98a'],['#ffe788','#ffa53d'],['#bfe4ff','#4d9de0'],['#ffc9a8','#ff7a59']];
const spots = [
  ['4%','2%','-7deg','50%'],['48%','6%','6deg','48%'],['22%','30%','3deg','52%'],
  ['0%','55%','-4deg','46%'],['52%','52%','8deg','46%'],['28%','62%','-10deg','40%']];
const gal = (C.gallery || []).slice(0, 6);
add('t-pink', `
  ${rv(0, 'Caught on camera', 'p', 'kick')}
  ${rv(1, `<span data-count="${+C.photos || 0}">0</span> photos`, 'h2')}
  ${rv(2, `on ${fmt(C.photoDays || 0)} days.${C.topPhotoDay ? ` Most snapped: ${esc(C.topPhotoDay)}.` : ''}`, 'p', 'sub')}
  <div class="collage">${gal.map((g, i) => {
    const [l, t, r, w] = spots[i];
    const [a, b] = tints[i % tints.length];
    return `<figure class="pol" style="left:${l};top:${t};--r:${r};--w:${w};--i:${i};--a:${a};--b:${b};margin:0">
      <div class="ph">${g.src ? `<img src="${esc(g.src)}" alt="">` : ''}${HEART}</div>
      <p>${esc(g.caption)}</p></figure>`;
  }).join('')}</div>`, {noBg: true, dur: 9});

if (C.adventures) add('t-butter', `
  ${stk(STAR, '--s:40px;--c:#e8346a;right:30px;top:96px')}
  ${rv(0, 'Top five', 'p', 'kick')}
  ${rv(1, esc(C.adventures.title), 'h2')}
  ${list(C.adventures.items)}`, {dur: 9});

if (C.texts) add('t-mint', `
  ${stk(HEART, '--s:40px;--c:#e8346a;right:30px;top:96px')}
  ${rv(0, 'Top five', 'p', 'kick')}
  ${rv(1, esc(C.texts.title), 'h2')}
  ${list(C.texts.items)}`, {dur: 9});

if (C.cdSongs) add('t-lilac', `
  ${rv(0, '<div class="cd"></div>')}
  ${rv(1, 'Our soundtrack', 'p', 'kick')}
  ${rv(2, `${esc(C.cdSongs)} songs on our Christmas CD`, 'h2')}
  ${rv(3, `About ${esc(C.cdMinutes)} minutes, ${esc(C.cdArtists)} artists, and 0 songs argued over. One made it on twice, in two languages.`, 'p', 'sub')}
  <div class="tracks">${Object.entries(C.songs || {}).map(([g, arr], k) =>
    rv(k + 4, `<em>${esc(g)}</em>${arr.map(s => `<span>${esc(s)}</span>`).join('')}`, 'div', 'grp')).join('')}</div>`, {dur: 10});

if (C.personality) add('t-berry', `
  ${blob('--c:#ff6f98;--s:280px;left:-100px;top:60px')}
  ${stk(SPARK, '--s:50px;--c:#ffe788;right:36px;top:110px')}
  ${rv(0, 'Our couple type is', 'p', 'kick')}
  ${rv(1, esc(C.personality.name), 'h1')}
  ${rv(2, esc(C.personality.blurb), 'p', 'sub')}`, {dur: 9});

if (C.next) add('t-sky', `
  ${stk(STAR, '--s:44px;--c:#ffe788;right:30px;top:100px')}
  ${stk(HEART, '--s:30px;--c:#e8346a;left:36px;bottom:120px')}
  ${rv(0, `Coming up in ${esc(+C.year + 1)}`, 'p', 'kick')}
  ${rv(1, 'Next year’s side quests', 'h2')}
  <div class="tracks">${C.next.map((s, i) => rv(i + 2, esc(s), 'span', 'big')).join('')}</div>`);

add('t-pink', `
  ${stk(HEART, '--s:46px;--c:#e8346a;right:22px;top:84px;--r:14deg')}
  ${rv(0, `<div class="card">
    <h2>${esc(C.her)} + ${esc(C.him)}</h2>
    <div class="grid">
      <div><b>${fmt(D.days)}</b><span>days together</span></div>
      <div><b>${fmt(D.minutes)}</b><span>minutes</span></div>
      <div><b>${fmt(C.kisses)}</b><span>kisses (approx.)</span></div>
      <div><b>${fmt(C.sleepovers || 0)}</b><span>shlep overs</span></div>
      <div><b>${fmt(C.photos || 0)}</b><span>photos</span></div>
      <div><b>${fmt(C.cdSongs || 0)}</b><span>songs on our CD</span></div>
    </div>
    <p class="hand">${esc(C.closing)}</p>
    <p class="hand" style="text-align:right;color:var(--cherry)">Love, ${esc(C.him)}</p>
  </div>`)}
  <button class="again rv" style="--i:2" id="again">Watch again</button>`, {dur: 0});

/* ---------- player ---------- */
/* background collage on every slide */
const pool = (C.collage || []).filter(Boolean);
const MINI = [
  ['-9%','7%','-9deg','34%'],['74%','5%','8deg','34%'],['-12%','38%','6deg','30%'],
  ['80%','36%','-7deg','30%'],['-6%','72%','5deg','34%'],['72%','74%','-10deg','34%']];
const TINTS = [['#ffd1df','#ff8fb0'],['#e6dcff','#b6a3ff'],['#d4f5e6','#7fd8b2'],['#fff1b8','#ffc95c'],['#d6ecff','#8cc4f2'],['#ffdcc8','#ff9e7a']];
/* Each slide gets six photos. Photos are handed out in date order, so the
   collages move through the year as the story goes, and a photo only comes
   back once every other photo has had a turn. A slide can ask for one month
   (bg: '2026-09-') and gets that month's photos first. */
const SETS = (() => {
  const uses = pool.map(() => 0), sets = [];
  let cursor = 0, prev = [];
  const pick = (idx, want) => {
    const order = idx.map((p, j) => [p, j])
      .sort((a, b) => uses[a[0]] - uses[b[0]] || a[1] - b[1]).map(a => a[0]);
    return order.filter(p => !prev.includes(p)).slice(0, want);
  };
  S.forEach(sl => {
    if (sl.noBg || !pool.length) { sets.push([]); return; }
    let got = [];
    if (sl.bg) got = pick(pool.map((_, i) => i).filter(i => pool[i].includes(sl.bg)), MINI.length);
    const rest = pool.map((_, i) => (cursor + i) % pool.length).filter(i => !got.includes(i));
    const more = pick(rest, MINI.length - got.length);
    if (more.length) cursor = (more[more.length - 1] + 1) % pool.length;
    got = got.concat(more);
    got.forEach(i => uses[i]++);
    prev = got; sets.push(got.map(i => pool[i]));
  });
  return sets;
})();
function bgCollage(n) {
  const set = SETS[n] || [];
  return `<div class="bgc">${MINI.map(([l, t, r, w], k) => {
    const src = set[k] || '';
    const [a, b] = TINTS[(n + k) % TINTS.length];
    return `<div class="mini" style="left:${l};top:${t};--r:${r};--w:${w};--i:${k};--a:${a};--b:${b}"><div>${src ? `<img src="${esc(src)}" alt="" decoding="async">` : ''}</div></div>`;
  }).join('')}</div>`;
}

const stage = $('#stage'), bars = $('#bars');
bars.innerHTML = S.map(() => '<b><i></i></b>').join('');
const fills = [...bars.querySelectorAll('i')];
const base = (+C.slideSeconds || 7) * 1000;
let cur = -1, el = null, t0 = 0, elapsed = 0, paused = false, running = false;

function countUp(root) {
  root.querySelectorAll('[data-count]').forEach(n => {
    const target = +n.dataset.count, delay = 450 + (parseFloat(n.closest('.rv')?.style.getPropertyValue('--i')) || 0) * 220;
    if (reduce) { n.textContent = fmt(target); return; }
    const dur = 1700, start = performance.now() + delay;
    const step = now => {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      n.textContent = fmt(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1 && n.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  root.querySelectorAll('[data-h]').forEach((b, i) => setTimeout(() => b.style.height = b.dataset.h + '%', 700 + i * 70));
}

function show(i, x = '50%', y = '50%') {
  if (i < 0 || i >= S.length) return;
  const old = el;
  cur = i; elapsed = 0; t0 = performance.now();
  el = document.createElement('section');
  el.className = `slide ${S[i].theme} in`;
  el.style.setProperty('--x', x); el.style.setProperty('--y', y);
  el.innerHTML = (S[i].noBg ? '' : bgCollage(i)) + S[i].html;
  stage.appendChild(el);
  if (old) { old.classList.remove('in'); old.classList.add('out'); setTimeout(() => old.remove(), 800); }
  fills.forEach((f, k) => f.style.width = k < i ? '100%' : '0');
  el.querySelectorAll('img').forEach(img => { const drop = () => img.remove(); if (img.complete && !img.naturalWidth) drop(); else img.addEventListener('error', drop); });
  countUp(el);
  if (running) music.slide(i);
  const again = el.querySelector('#again');
  if (again) again.addEventListener('click', e => { e.stopPropagation(); show(0); });
}

function dur(i) { const d = S[i].dur; return d === 0 ? 0 : (d ? d * 1000 : base); }

function tick(now) {
  if (running && !paused && cur >= 0) {
    elapsed += now - t0;
    const d = dur(cur);
    if (d) {
      fills[cur].style.width = Math.min(100, elapsed / d * 100) + '%';
      if (elapsed >= d && cur < S.length - 1) show(cur + 1);
    } else fills[cur].style.width = '100%';
  }
  t0 = now;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* tap / hold */
let downAt = 0, holdT = null, held = false;
const app = $('#app'), pauseEl = $('#pause');
app.addEventListener('pointerdown', e => {
  if (!running || e.target.closest('button')) return;
  downAt = performance.now(); held = false;
  holdT = setTimeout(() => { held = true; paused = true; pauseEl.classList.add('on'); }, 220);
});
app.addEventListener('pointerup', e => {
  if (!running || e.target.closest('button')) return;
  clearTimeout(holdT);
  if (held) { paused = false; pauseEl.classList.remove('on'); return; }
  const r = app.getBoundingClientRect(), fx = e.clientX - r.left;
  const pos = [`${Math.round(fx)}px`, `${Math.round(e.clientY - r.top)}px`];
  if (fx < r.width * 0.33) show(Math.max(0, cur - 1), ...pos); else if (cur < S.length - 1) show(cur + 1, ...pos);
});
app.addEventListener('pointercancel', () => { clearTimeout(holdT); paused = false; pauseEl.classList.remove('on'); });
app.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (!running) return;
  if (e.key === 'ArrowRight') show(Math.min(S.length - 1, cur + 1));
  if (e.key === 'ArrowLeft') show(Math.max(0, cur - 1));
  if (e.key === ' ') { e.preventDefault(); paused = !paused; pauseEl.classList.toggle('on', paused); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) music.pause(); else if (running) music.resume(); });

/* ---------- music ---------- */
// Song previews for each slide: looked up on Apple's public search when the
// page opens (JSONP, so no server is needed) and streamed from Apple.
const clips = (() => {
  const want = (C.slideSongs || []).map(x => x && x.title ? x : null);
  const found = want.map(() => null);
  const norm = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0400-\u04ff]+/g, ' ').trim();
  const KEY = 'owClips1';
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(KEY) || '{}'); if (Date.now() - (cache.t || 0) > 864e5) cache = {}; } catch (e) {}
  const save = () => { try { cache.t = cache.t || Date.now(); localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {} };
  function jsonp(url) {
    return new Promise((res, rej) => {
      const cb = '__owc' + Math.random().toString(36).slice(2), s = document.createElement('script');
      const done = () => { clearTimeout(t); delete window[cb]; s.remove(); };
      const t = setTimeout(() => { done(); rej(new Error('timeout')); }, 9000);
      window[cb] = d => { done(); res(d); };
      s.onerror = () => { done(); rej(new Error('load')); };
      s.src = url + '&callback=' + cb;
      document.head.appendChild(s);
    });
  }
  const sq = t => norm(t).replace(/ /g, '');
  function pick(song, results) {
    const titles = [song.title, ...(song.titles || [])].map(norm);
    const artists = [song.artist, ...(song.artists || [])].map(sq);
    const pref = norm(song.prefer || '');
    const ok = (results || []).filter(r => r.previewUrl && /^https:\/\//.test(r.previewUrl) &&
      artists.some(a => sq(r.artistName).includes(a)) &&
      titles.some(t => norm(r.trackName).startsWith(t)));
    const score = r => (pref && norm(r.trackName + ' ' + r.collectionName).includes(pref) ? 0 : 1000) + norm(r.trackName).length;
    ok.sort((x, y) => score(x) - score(y));
    return ok[0] ? { url: ok[0].previewUrl, title: song.title, artist: song.artist } : null;
  }
  async function look(i) {
    const song = want[i], id = song.title + '|' + song.artist;
    if (cache[id]) { found[i] = cache[id]; return; }
    const terms = [song.title + ' ' + song.artist];
    if (song.titles) terms.push(song.titles[0] + ' ' + ((song.artists || [])[0] || ''));
    for (const term of terms) {
      try {
        const d = await jsonp('https://itunes.apple.com/search?media=music&entity=song&limit=25&country=US&term=' + encodeURIComponent(term.trim()));
        const hit = pick(song, d && d.results);
        if (hit) { found[i] = cache[id] = hit; save(); return; }
      } catch (e) { /* try the next way, or give up on this song */ }
    }
  }
  const ready = (async () => {
    for (let i = 0; i < want.length; i++) if (want[i]) { await look(i).catch(() => {}); }
  })();
  // the song for slide i: its own, or the nearest one before it
  const at = i => { for (let k = Math.min(i, found.length - 1); k >= 0; k--) if (found[k]) return found[k]; return null; };
  return { ready, at };
})();

const music = (() => {
  const list = (C.music || []).filter(t => t && t.src);
  const useClips = !list.length && (C.slideSongs || []).length > 0;
  const np = $('#np');
  const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  let muted = false, paused = false, ctx = null, master = null, timer = null, nextT = 0, step = 0, audio = null, ti = 0;
  let pl = [], on = 0, curUrl = '', boxOn = false, fadeT = null;
    // original music-box tune: Cmaj7 - Am7 - Fmaj7 - G6, gentle 8th-note arpeggio
  const CH = [[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,64]];
  const PAT = [0,1,2,3,2,1,3,2];
  const MEL = [76,null,74,72,null,74,76,null, 72,null,71,69,null,71,72,null, 69,null,72,77,null,76,74,null, 74,null,71,67,null,71,74,76];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function bell(f, t, g, len) {
    [[1, 1], [2.01, .35], [3.98, .12]].forEach(([mul, amp]) => {
      const o = ctx.createOscillator(), v = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f * mul;
      v.gain.setValueAtTime(0.0001, t);
      v.gain.exponentialRampToValueAtTime(g * amp, t + 0.008);
      v.gain.exponentialRampToValueAtTime(0.0001, t + len / mul);
      o.connect(v).connect(master); o.start(t); o.stop(t + len + 0.1);
    });
  }
  function sched() {
    const e8 = 60 / 84 / 2;
    while (nextT < ctx.currentTime + 0.25) {
      const bar = Math.floor(step / 8) % 4, s = step % 8, ch = CH[bar];
      bell(hz(ch[PAT[s]]), nextT, 0.10, 1.6);
      if (s === 0) bell(hz(ch[0] - 12), nextT, 0.13, 2.8);
      const m = MEL[step % 32];
      if (m && step >= 32) bell(hz(m), nextT, 0.12, 2.2);
      nextT += e8; step++;
    }
  }
  function startBox() {
    if (boxOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (!master) { master = ctx.createGain(); master.connect(ctx.destination); }
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(0, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2.5);
      nextT = ctx.currentTime + 0.1; clearInterval(timer); timer = setInterval(sched, 80);
      if (muted || paused) ctx.suspend();
      boxOn = true;
    } catch (err) { /* no audio available */ }
  }
  function stopBox() {
    if (!boxOn) return;
    boxOn = false;
    try { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6); } catch (e) {}
    setTimeout(() => { if (!boxOn) clearInterval(timer); }, 700);
  }
  function label(c) {
    if (!np) return;
    np.classList.add('off');
    if (!c) return;
    setTimeout(() => { np.textContent = '\u266A ' + c.title + ' \u00b7 ' + c.artist; np.classList.remove('off'); }, 350);
  }
  function fade(a, to, ms, then) {
    if (iOS || !a) { if (then) then(); return; }   // iPhone ignores volume changes
    const from = a.volume, t0 = performance.now();
    const go = now => { const p = Math.min(1, (now - t0) / ms); a.volume = from + (to - from) * p; if (p < 1) requestAnimationFrame(go); else if (then) then(); };
    requestAnimationFrame(go);
  }
  function playClip(c) {
    if (!c || c.url === curUrl) return;
    curUrl = c.url; stopBox();
    const prev = pl[on]; on = 1 - on; const a = pl[on];
    a.src = c.url; a.loop = true; a.volume = iOS ? 1 : 0;
    if (!muted && !paused) a.play().then(() => fade(a, 0.85, 500)).catch(() => {});
    if (prev) fade(prev, 0, 400, () => { prev.pause(); });
    label(c);
  }
  return {
    start() {
      if (list.length) {
        audio = new Audio(); audio.loop = list.length === 1; audio.volume = 0.8;
        const play = () => { audio.src = list[ti % list.length].src; audio.play().catch(() => {}); };
        audio.addEventListener('ended', () => { ti++; play(); });
        play(); return;
      }
      if (!useClips) { startBox(); return; }
      // unlock two players inside the tap, so later slides can start songs on their own
      pl = [new Audio(), new Audio()];
      pl.forEach(a => { a.preload = 'auto'; a.playsInline = true; a.setAttribute('playsinline', ''); });
      const first = clips.at(0);
      pl.forEach((a, k) => {
        if (k === 0 && first) { a.src = first.url; a.loop = true; curUrl = first.url; a.volume = iOS ? 1 : 0.85; a.play().catch(() => {}); label(first); }
        else { a.src = SILENT; a.play().then(() => a.pause()).catch(() => {}); }
      });
      on = 0;
      if (!first) startBox();   // music box until the songs arrive
    },
    slide(i) {
      if (!useClips || !pl.length) return;
      const c = clips.at(i);
      if (c) playClip(c);
    },
    pause() { paused = true; if (audio) audio.pause(); pl.forEach(a => a.pause()); if (ctx) ctx.suspend(); },
    resume() {
      paused = false; if (muted) return;
      if (audio) audio.play().catch(() => {});
      if (pl[on] && curUrl) { if (!iOS) pl[on].volume = 0.85; pl[on].play().catch(() => {}); }
      if (ctx && boxOn) ctx.resume();
    },
    toggle() { muted = !muted; muted ? (this.pause(), paused = false) : this.resume(); return muted; },
  };
})();
const muteIco = $('#muteIco');
muteIco.innerHTML = SOUND;
$('#mute').addEventListener('click', e => {
  e.stopPropagation();
  const m = music.toggle();
  muteIco.innerHTML = m ? MUTED : SOUND;
  $('#mute').setAttribute('aria-label', m ? 'Play music' : 'Mute music');
});

/* ---------- gate: passcode, then gift ---------- */
const gate = $('#gate'), lock = $('#lock'), open = $('#open');
$('#gateTitle').textContent = `Merry Christmas, ${C.her || 'you'}`;
const code = String(C.passcode || '');
let unlocked = !code;
try { if (code && sessionStorage.getItem('owUnlocked') === code) unlocked = true; } catch (e) {}

function showGift() { lock.classList.add('hide'); open.classList.remove('hide'); }
if (unlocked) showGift();
else {
  lock.classList.remove('hide');
  $('#hint').textContent = C.passcodeHint || '';
  const dots = $('#dots');
  dots.innerHTML = [...code].map(() => '<i></i>').join('');
  let typed = '';
  const paint = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i < typed.length));
  $('#keys').innerHTML = ['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k =>
    k ? `<button data-k="${k}" aria-label="${k === '⌫' ? 'Delete' : k}">${k}</button>` : '<span></span>').join('');
  $('#keys').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k;
    typed = k === '⌫' ? typed.slice(0, -1) : (typed + k).slice(0, code.length);
    paint();
    if (typed.length === code.length) {
      if (typed === code) { try { sessionStorage.setItem('owUnlocked', code); } catch (err) {} setTimeout(showGift, 250); }
      else { dots.classList.add('shake'); setTimeout(() => { dots.classList.remove('shake'); typed = ''; paint(); }, 450); }
    }
  });
}

clips.ready.then(() => { if (running && cur >= 0) music.slide(cur); });

function begin() {
  if (running) return;
  $('#gift').classList.add('open');
  music.start();
  setTimeout(() => {
    gate.classList.add('gone');
    $('#top').classList.remove('hide');
    running = true;
    show(0);
    setTimeout(() => gate.remove(), 700);
  }, reduce ? 50 : 650);
}
$('#tap').addEventListener('click', e => { e.stopPropagation(); begin(); });
$('#gift').addEventListener('click', e => { e.stopPropagation(); begin(); });
}
