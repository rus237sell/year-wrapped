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

add('t-pink', `
  ${blob('--c:#fff;--s:260px;right:-90px;top:60px')}
  ${stk(HEART, '--s:70px;--c:#e8346a;right:34px;top:110px;--r:12deg')}
  ${stk(SPARK, '--s:34px;--c:#fff;left:30px;bottom:120px')}
  ${rv(0, `Hi ${esc(C.her)}.`, 'h1')}
  ${rv(1, `${esc(C.year)} had a lot of us in it. So I counted.`, 'p', 'sub')}
  ${rv(2, `Here's our year, wrapped.`, 'p', 'hand')}`);

if (C.firstDay) add('t-butter', `
  ${blob('--c:#fff;--s:220px;left:-70px;bottom:40px')}
  ${stk(STAR, '--s:54px;--c:#e8346a;right:40px;top:120px')}
  ${rv(0, 'It all started on', 'p', 'kick')}
  ${rv(1, esc(C.firstDay), 'h2')}
  ${rv(2, 'The very first day on our calendar. Day one of a lot of days.', 'p', 'sub')}`);

add('t-berry', `
  ${blob('--c:#ff6f98;--s:300px;right:-120px;bottom:-60px')}
  ${stk(HEART, '--s:56px;--c:#ffe788;right:36px;top:110px;--r:-14deg')}
  ${stk(HEART, '--s:30px;--c:#ffb8cb;left:40px;bottom:110px')}
  ${rv(0, `This year we spent`, 'p', 'kick')}
  ${rv(1, cnt(D.days))}
  ${rv(2, 'days together', 'div', 'unit')}
  ${rv(3, `That's ${D.pct}% of the whole year so far. Greedy? Yes.`, 'p', 'sub')}`);

if (mvals) add('t-mint', `
  ${stk(SPARK, '--s:40px;--c:#e8346a;right:34px;top:100px')}
  ${rv(0, 'Our busiest month', 'p', 'kick')}
  ${rv(1, `${MONTHS_LONG[mtop]} was peak us`, 'h2')}
  ${rv(2, `${fmt(mmax)} days together in ${MONTHS_LONG[mtop]} alone.`, 'p', 'sub')}
  <div class="months rv" style="--i:3">${mvals.map((v, i) =>
    `<div class="${i === mtop ? 'top' : ''}"><em>${fmt(v)}</em><b data-h="${mmax ? v / mmax * 100 : 0}"></b>${MONTHS[i][0]}</div>`).join('')}</div>`);

add('t-lilac', `
  ${blob('--c:#fff;--s:240px;left:-80px;top:90px')}
  ${stk(STAR, '--s:44px;--c:#ffe788;right:40px;top:120px')}
  ${rv(0, 'Time together, in minutes', 'p', 'kick')}
  ${rv(1, cnt(D.minutes))}
  ${rv(2, 'minutes', 'div', 'unit')}
  ${rv(3, `About ${fmt(D.hours)} hours. Enough for ${fmt(D.movies)} movies, and we still rewatched the same ones.`, 'p', 'sub')}`);

add('t-cherry', `
  ${stk(HEART, '--s:90px;--c:#ff8fb0;right:20px;top:96px;--r:16deg')}
  ${stk(HEART, '--s:44px;--c:#ffb8cb;left:26px;bottom:130px;--r:-10deg')}
  ${stk(HEART, '--s:26px;--c:#ffe788;right:80px;bottom:90px')}
  ${rv(0, 'Kisses', 'p', 'kick')}
  ${rv(1, cnt(C.kisses))}
  ${rv(2, 'and counting', 'div', 'unit')}
  ${rv(3, 'Give or take. We rounded down.', 'p', 'sub')}`);

add('t-peach', `
  ${blob('--c:#fff;--s:230px;right:-70px;top:70px')}
  ${stk(SPARK, '--s:36px;--c:#e8346a;left:34px;top:120px')}
  ${rv(0, 'Hugs given and received', 'p', 'kick')}
  ${rv(1, cnt(D.hugs))}
  ${rv(2, 'hugs', 'div', 'unit')}
  ${rv(3, `${esc(C.hugsPerDay)} a day, on average. Experts say 8. We are overachievers.`, 'p', 'sub')}`);

if (C.sleepovers) add('t-sky', `
  ${stk(STAR, '--s:30px;--c:#fff;right:60px;top:110px')}
  ${stk(STAR, '--s:20px;--c:#fff;right:110px;top:160px')}
  ${stk(SPARK, '--s:26px;--c:#e8346a;left:40px;bottom:140px')}
  ${rv(0, 'Sleepovers', 'p', 'kick')}
  ${rv(1, cnt(C.sleepovers))}
  ${rv(2, 'nights of not saying goodbye', 'div', 'unit')}
  ${rv(3, 'And that is only the ones we could prove. After September it was basically every night.', 'p', 'sub')}`);

add('t-butter', `
  ${stk(HEART, '--s:40px;--c:#e8346a;right:30px;top:100px')}
  ${rv(0, 'The food report', 'p', 'kick')}
  ${rv(1, 'We ate well this year', 'h2')}
  <div class="duo">
    ${rv(2, `${cnt(D.meals)}<span>meals together</span>`)}
    ${rv(3, `${cnt(D.cooked)}<span>times we cooked together</span>`)}
    ${rv(4, `${cnt(D.hungry)}<span>times someone said “I'm hungry”</span>`)}
  </div>`);

/* background collage on every slide */
const pool = (C.collage || []).filter(Boolean);
const MINI = [
  ['-9%','7%','-9deg','34%'],['74%','5%','8deg','34%'],['-12%','38%','6deg','30%'],
  ['80%','36%','-7deg','30%'],['-6%','72%','5deg','34%'],['72%','74%','-10deg','34%']];
const TINTS = [['#ffd1df','#ff8fb0'],['#e6dcff','#b6a3ff'],['#d4f5e6','#7fd8b2'],['#fff1b8','#ffc95c'],['#d6ecff','#8cc4f2'],['#ffdcc8','#ff9e7a']];
function bgCollage(n) {
  return `<div class="bgc">${MINI.map(([l, t, r, w], k) => {
    const src = pool.length ? pool[(n * MINI.length + k) % pool.length] : '';
    const [a, b] = TINTS[(n + k) % TINTS.length];
    return `<div class="mini" style="left:${l};top:${t};--r:${r};--w:${w};--i:${k};--a:${a};--b:${b}"><div>${src ? `<img src="${esc(src)}" alt="">` : ''}</div></div>`;
  }).join('')}</div>`;
}

const tints = [['#ffb8cb','#e8346a'],['#d9ccff','#8f7bff'],['#bff0d9','#38b98a'],['#ffe788','#ffa53d'],['#bfe4ff','#4d9de0'],['#ffc9a8','#ff7a59']];
const spots = [
  ['4%','2%','-7deg','50%'],['48%','6%','6deg','48%'],['22%','30%','3deg','52%'],
  ['0%','55%','-4deg','46%'],['52%','52%','8deg','46%'],['28%','62%','-10deg','40%']];
const gal = (C.gallery || []).slice(0, 6);
add('t-pink', `
  ${rv(0, 'Caught on camera', 'p', 'kick')}
  ${rv(1, `<span data-count="${+C.photos || 0}">0</span> photos`, 'h2')}
  ${rv(2, `over ${fmt(C.photoDays || 0)} days we remembered to take them.`, 'p', 'sub')}
  <div class="collage">${gal.map((g, i) => {
    const [l, t, r, w] = spots[i];
    const [a, b] = tints[i % tints.length];
    return `<figure class="pol" style="left:${l};top:${t};--r:${r};--w:${w};--i:${i};--a:${a};--b:${b};margin:0">
      <div class="ph">${g.src ? `<img src="${esc(g.src)}" alt="">` : ''}${HEART}</div>
      <p>${esc(g.caption)}</p></figure>`;
  }).join('')}</div>`, {noBg: true});

if (C.topFive && C.topFive.items) add('t-mint', `
  ${stk(STAR, '--s:40px;--c:#ffe788;right:30px;top:96px')}
  ${rv(0, 'Top five', 'p', 'kick')}
  ${rv(1, esc(C.topFive.title), 'h2')}
  <ol class="top5">${C.topFive.items.slice(0, 5).map((t, i) => rv(i + 2, esc(t), 'li')).join('')}</ol>`, {dur: 9});

if (C.cdSongs) add('t-lilac', `
  ${rv(0, '<div class="cd"></div>')}
  ${rv(1, 'Our soundtrack', 'p', 'kick')}
  ${rv(2, `${esc(C.cdSongs)} songs on our Christmas CD`, 'h2')}
  <div class="tracks">${(C.songs || []).map((s, i) => rv(i + 3, esc(s), 'span')).join('')}</div>`);

if (C.personality) add('t-berry', `
  ${blob('--c:#ff6f98;--s:280px;left:-100px;top:60px')}
  ${stk(SPARK, '--s:50px;--c:#ffe788;right:36px;top:110px')}
  ${stk(HEART, '--s:34px;--c:#ffb8cb;right:70px;bottom:120px')}
  ${rv(0, 'Our couple type is', 'p', 'kick')}
  ${rv(1, esc(C.personality.name), 'h1')}
  ${rv(2, esc(C.personality.blurb), 'p', 'sub')}`, {dur: 9});

add('t-pink', `
  ${stk(HEART, '--s:46px;--c:#e8346a;right:22px;top:84px;--r:14deg')}
  ${rv(0, `<div class="card">
    <h2>${esc(C.her)} + ${esc(C.him)}</h2>
    <div class="grid">
      <div><b>${fmt(D.days)}</b><span>days together</span></div>
      <div><b>${fmt(D.minutes)}</b><span>minutes</span></div>
      <div><b>${fmt(C.kisses)}</b><span>kisses (approx.)</span></div>
      <div><b>${fmt(D.hugs)}</b><span>hugs</span></div>
      <div><b>${fmt(C.photos || 0)}</b><span>photos</span></div>
      <div><b>${C.personality ? esc(C.personality.name) : fmt(D.meals)}</b><span>${C.personality ? 'our type' : 'meals'}</span></div>
    </div>
    <p class="hand">${esc(C.closing)}</p>
    <p class="hand" style="text-align:right;color:var(--cherry)">Love, ${esc(C.him)}</p>
  </div>`)}
  <button class="again rv" style="--i:2" id="again">Watch again</button>`, {dur: 0});

/* ---------- player ---------- */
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
const music = (() => {
  const list = (C.music || []).filter(t => t && t.src);
  let muted = false, ctx = null, master = null, timer = null, nextT = 0, step = 0, audio = null, ti = 0;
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
  return {
    start() {
      if (list.length) {
        audio = new Audio(); audio.loop = list.length === 1; audio.volume = 0.8;
        const play = () => { audio.src = list[ti % list.length].src; audio.play().catch(() => {}); };
        audio.addEventListener('ended', () => { ti++; play(); });
        play(); return;
      }
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0;
        master.connect(ctx.destination);
        master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2.5);
        nextT = ctx.currentTime + 0.1; timer = setInterval(sched, 80);
      } catch (err) { /* no audio available */ }
    },
    pause() { if (audio) audio.pause(); if (ctx) ctx.suspend(); },
    resume() { if (muted) return; if (audio) audio.play().catch(() => {}); if (ctx) ctx.resume(); },
    toggle() { muted = !muted; muted ? this.pause() : this.resume(); return muted; },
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
