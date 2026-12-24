(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };

const visit = { get(k) { try { return sessionStorage.getItem(k) } catch { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch {} } };

/* ---------- words ---------- */
const en = {
  toTop: 'Back to the start', nav: 'Sections', soundPlay: 'Play sound', soundMute: 'Mute', 
  aFilm: 'Trailer for See You in the Morning', back: 'Good morning. We’re glad you came back.', open: 'Open picture'
};
const zh = {
  skip: '跳到主要內容', toTop: '回到最前面', nav: '段落', menu: '選單', close: '關閉', soundPlay: '播放聲音', soundMute: '靜音',
  n1: '預告', n2: '故事', n3: '劇照', n4: '角色', n5: '關於', n6: '聯絡',
  heroSub: '原創懸疑影集', hook: '他們被告知，等三天就好。\u200b那是一年前的事了。', back: '早安。很高興您又回來了。', countWithMe: '跟我一起倒數', call: '好，哈洛溪鎮！\u200b跟我一起倒數！', ten: '十', nine: '九', eight: '八', seven: '七', six: '六', five: '五', four: '四', three: '三', two: '二', one: '一',
  trH: '預告片', trP: '59 秒，有聲音。播放的時候，鎮上其他地方會先安靜下來。', play: '播放預告片',
  s1: '一年前，\u200b凌晨\u00a012\u00a0點\u00a007\u00a0分，\u200b離哈洛溪鎮\u200b四十英里的地方，\u200b發生了爆炸。', s2: '全鎮的人\u200b都在看新聞。',
  s3: '哈洛溪鎮\u200b被請求\u200b等一等。\u200b三天後\u200b開始撤離。', s4: '車沒有來。',
  s5: '一年後，\u200b在南邊很遠的城市，\u200b茱恩的電視\u200b收到了一個\u200b不該收到的頻道。', s6: '是哈洛溪鎮，\u200b現場直播。\u200b她失聯的哥哥\u200b正在發熱可可。',
  piH: '鎮上的照片', prev: '上一張', next: '下一張', open: '放大照片',
  chP: '這裡的每一個人都由 AI 生成。他們都不存在，也沒有演員演出。',
  cH: '凌晨 12:07', c1: '晚安。', c2: '今晚有一位訪客。', c3: '就是您。\u200b很高興\u200b您留下來。',
  moH: '早安。', ab1: '《明天早上見》是一部原創懸疑影集，故事發生在一個美國小鎮。一年來，鎮上的人對自己的處境一直非常有禮貌。',
  ab2h: '影集', ab2: '第一季預計八到十集。第一集〈三天〉正在製作中。英語發音，繁體中文字幕。',
  ab3h: '創作者', ab3: '這部影集由一個人創作。', ab3b: 'Eva，創作者',
  ab4h: '怎麼做的', ab4: '畫面、人物和聲音，全部用 AI 工具一顆鏡頭一顆鏡頭做出來。您看到的人都不是真人。',
  coH: '寫信給我', coP: '放映、媒體與製作公司洽詢。',
  endT: '明天早上見。', again: '再待一晚', foot: '所有畫面、人物與聲音皆由 AI 生成。',
  aFilm: '《明天早上見》預告片', aTree: '黃昏的雪地廣場，全鎮的人圍著一棵點亮的大聖誕樹。', aDesk: '第13頻道主播華特坐在主播台後，讀著一張紙。',
  aMorning: '一個人獨自走在積雪的街道中央，兩旁是電線桿。', aHouse: '雪地裡一棟暗著的房子，窗上用紙膠帶貼了一個大笑臉。'
};
/* id, crop (desktop, mobile, focus), caption en, caption zh, alt en */
const pics = [
  ['cocoa', '16/9', '4/5', '34%', 'Free cocoa. One per person.', '免費熱可可。一人一杯。', 'A young man leans over a cocoa stand to a small girl in a yellow coat while a cameraman films.'],
  ['dottie-bea', '4/3', '4/5', '68%', 'Everybody came.', '大家都來了。', 'A girl in a yellow coat carries two cups through a crowd past a smiling older woman.'],
  ['stage', '16/9', '4/5', '26%', 'Walter will be counting tonight.', '今晚由華特帶大家倒數。', 'Walter stands on a small wooden stage with a microphone, beside an unlit tree.'],
  ['letter', '4/3', '4/5', '34%', '“Your request has been forwarded.”', '「您的申請已轉交相關單位。」', 'A government letter pinned to a wall covered in other letters.'],
  ['city', '16/9', '4/5', '46%', 'The city, far to the south. One window is still up.', '南邊的城市。有一扇窗還亮著。', 'A brick apartment building in the rain at night, one window glowing blue.'],
  ['june', '4/5', '4/5', '56%', 'June, a little after midnight.', '茱恩，剛過午夜。', 'June turns in her chair, lit from one side by a screen.'],
  ['poster', '4/3', '4/5', '38%', 'Have you been tested today?', '您今天驗了嗎？', 'A poster with a yellow smiling face that reads: Tested today? Treatment equals freedom!']
];
const people = [
  ['june', 'June Holloway', '茱恩・哈洛威', '32, news editor', '32 歲，新聞剪接師', 'She cuts other people’s bad news for a living. For a year she has been writing to the government about her own.', '她的工作是剪別人的壞消息。這一年，她一直為了自己的那一則寫信給政府。'],
  ['milo', 'Milo Holloway', '麥洛・哈洛威', '33, her brother', '33 歲，她的哥哥', 'Works nights at the 24-hour diner. June has not heard from him in a year.', '在 24 小時速食店上夜班。茱恩已經一年沒有他的消息。'],
  ['walter', 'Walter Bennett', '華特・班奈特', '58, anchor, Channel 13', '58 歲，第13頻道主播', 'His hair has never moved. Every night he wishes the whole town goodnight.', '他的頭髮從來沒有動過。每天晚上，他跟全鎮的人說晚安。'],
  ['dottie', 'Dottie', '朵蒂', '74, retired schoolteacher', '74 歲，退休老師', 'Retired, and still has a kind word for every one of her old students.', '退休了，對每一個教過的學生還是有句好話。'],
  ['gus', 'Gus Bell', '葛斯', '53, runs the pharmacy', '53 歲，藥房老闆', 'Runs the pharmacy on Main Street. Always glad to see you.', '在主街上開藥房。看到您總是很高興。'],
  ['linda', 'Linda', '琳達', '50, Channel 13 office', '50 歲，第13頻道行政', 'Smiles before she speaks. Married to Frank.', '說話以前會先笑。法蘭克的太太。'],
  ['frank', 'Frank', '法蘭克', '54, Channel 13 engineer', '54 歲，第13頻道技術員', 'Keeps Channel 13 on the air, and says very little about it.', '負責讓第13頻道天天播出，話很少。'],
  ['bea', 'Bea', '碧雅', '5', '5 歲', 'One cocoa per person. She has asked about this.', '熱可可一人一杯。這條規定她問過了。']
];
const tick = {
  top: ['TREE LIGHTING TONIGHT. PLEASE BE ON TIME.', '今晚點燈，請準時到場。'], trailer: ['FREE COCOA AT TOWN SQUARE. ONE EACH.', '廣場供應免費熱可可，一人一杯。'],
  story: ['PLEASE STAY INDOORS.', '請待在室內。'], pictures: ['STAY INDOORS AFTER DUSK. THANK YOU.', '天黑後請勿外出，謝謝您。'],
  characters: ['SMILE! IT LOOKS GOOD ON YOU.', '笑一個！您笑起來很好看。'], about: ['THANK YOU FOR STAYING.', '謝謝您留下來。'],
  contact: ['PLEASE HAVE YOUR LETTER READY.', '請先把信準備好。'], end: ['SLEEP WELL, HOLLOW CREEK.', '哈洛溪鎮，晚安。']
};

$$('[data-i]').forEach(e => { en[e.dataset.i] ??= e.textContent });
$$('[data-alt]').forEach(e => { en[e.dataset.alt] ??= e.alt });
let lang = new URLSearchParams(location.search).get('lang') || visit.get('syitm-lang') || 'en';
lang = /^zh/.test(lang) ? 'zh' : 'en';
const t = k => (lang === 'zh' ? zh : en)[k] ?? en[k];
const pick = (a, b) => lang === 'zh' ? b : a;

/* ---------- pictures ---------- */
const strip = $('#strip');
pics.forEach(([id, r, rm, x], i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button type="button"><span class="im"><img loading="lazy" width="1280" height="720" src="assets/img/${id}.webp" style="--r:${r};--rm:${rm};--x:${x}"></span><span class="cap"></span></button>`;
  $('button', li).onclick = () => openPic(i);
  strip.append(li);
});
const light = $('#light'); let cur = 0;
function showPic(i) {
  cur = (i + pics.length) % pics.length; const p = pics[cur];
  $('#lightImg').src = `assets/img/${p[0]}.webp`; $('#lightImg').alt = pick(p[6], p[5]); $('#lightCap').textContent = pick(p[4], p[5]);
}
function openPic(i) { showPic(i); light.showModal() }
$$('[data-step]').forEach(b => b.onclick = () => showPic(cur + +b.dataset.step));
light.addEventListener('keydown', e => { if (e.key === 'ArrowRight') showPic(cur + 1); if (e.key === 'ArrowLeft') showPic(cur - 1) });
light.addEventListener('close', () => $$('button', strip)[cur].focus());
$$('[data-dir]').forEach(b => b.onclick = () => strip.scrollBy({ left: b.dataset.dir * innerWidth * .6, behavior: calm.matches ? 'auto' : 'smooth' }));
$$('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close() }) });
const menu = $('#menu'); $('#menuBtn').onclick = () => menu.showModal();
$$('a', menu).forEach(a => a.addEventListener('click', () => menu.close()));

/* ---------- characters ---------- */
const names = $('#names'), portrait = $('#portrait'); let who = 0;
people.forEach((p, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.id = 't' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'who');
  b.onclick = () => meet(i);
  names.append(b);
  const im = new Image(620, 862); im.loading = 'lazy'; im.src = `assets/img/char-${p[0]}.webp`; im.alt = ''; portrait.append(im);
});
names.addEventListener('keydown', e => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
  e.preventDefault(); meet((who + d + people.length) % people.length); names.children[who].focus();
});
function meet(i) {
  who = i; const p = people[i];
  [...names.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; b.textContent = pick(people[k][1], people[k][2]).split(/[ ・]/)[0] });
  [...portrait.children].forEach((m, k) => { m.classList.toggle('on', k === i); m.alt = k === i ? pick(p[1], p[2]) : '' });
  $('#whoName').textContent = pick(p[1], p[2]); $('#whoRole').textContent = pick(p[3], p[4]); $('#whoText').textContent = pick(p[5], p[6]);
  $('#who').setAttribute('aria-labelledby', 't' + i);
}

/* ---------- language ---------- */
const seen = store.get('syitm-seen');
function speak() {
  root.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  $$('[data-i]').forEach(e => { e.textContent = t(e.dataset.i) });
  $$('[data-alt]').forEach(e => { e.alt = t(e.dataset.alt) });
  $$('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
  if (seen) $('.hero-sub').textContent = t('back');
  document.title = lang === 'zh' ? 'See You in the Morning｜明天早上見' : 'See You in the Morning';
  const L = $('#lang'); L.textContent = pick('中文', 'English'); L.lang = pick('zh-Hant', 'en'); L.setAttribute('aria-label', pick('切換成繁體中文', 'Switch to English'));
  $$('li', strip).forEach((li, i) => { $('.cap', li).textContent = pick(pics[i][4], pics[i][5]); $('img', li).alt = pick(pics[i][6], pics[i][5]) });
  meet(who); soundLabel(); filmLang(); section = ''; request();
}
$('#lang').onclick = () => {
  /* text length changes between languages, so hold the reader's place */
  const s = here(), r = s.getBoundingClientRect(), f = -r.top / r.height;
  lang = lang === 'en' ? 'zh' : 'en'; visit.set('syitm-lang', lang); speak();
  scrollTo(0, scrollY + s.getBoundingClientRect().top + f * s.offsetHeight);
};

/* ---------- sound: silent until asked ---------- */
let on = false, kept = false, ac, out, ticking; const buf = {};
const film = $('#film'), screenEl = $('.screen'); let showing = false, quiet = 0;
const load = id => buf[id] ??= fetch(`assets/audio/${id}.mp3?v=4`).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b));
function play(id, vol, loop, at = 0) {
  return load(id).then(b => {
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g).connect(out);
    if (loop) { s.loop = true; [s.loopStart, s.loopEnd] = loop }   /* the files overlap themselves here, so no seam */
    s.start(0, typeof at === 'function' ? at() : at); return g;
  }).catch(() => {});
}
const heardNow = () => showing ? !film.muted : on;             /* while the trailer plays, it is the only sound */
function soundLabel() {
/* the words always say what a press will do; the moving bars say that sound is playing */
  ['#sound span', '#soundHero span'].forEach(b => { $(b).textContent = t(heardNow() ? 'soundMute' : 'soundPlay') });
  root.classList.toggle('loud', heardNow());
}
function say(id, vol = .9, at = 0) { if (on) play(id, vol, null, at) }
/* music: each piece belongs to one place in the night, plays through once there, and fades if the visitor moves on */
const cues = {};
function cue(id, vol, wait, here) {
  const c = cues[id] ??= {};
  if (here && on && !c.set) {
    c.set = true; c.wait = setTimeout(() => { c.gain = play(id, vol); hush(true) }, wait);
  } else if (!here && c.set) {
    c.set = false; clearTimeout(c.wait); c.gain?.then(g => g?.gain.setTargetAtTime(0, ac.currentTime, .6)); c.gain = null; hush(false);
  }
}
let music = false;
function hush(yes) { music = yes; bed() }                    /* the clock steps back while music plays */
function bed() {
  if (!ac) return;
  const now = ac.currentTime; out.gain.cancelScheduledValues(now); out.gain.setTargetAtTime(on && !showing && !document.hidden ? 1 : 0, now, showing || !on || document.hidden ? .12 : .5);
  if (on && !document.hidden) ac.resume(); else setTimeout(() => { if (!on || document.hidden) ac.suspend() }, 900);
  ticking?.then(g => g?.gain.setTargetAtTime(stopped ? 0 : music ? .12 : .5, ac.currentTime, stopped ? .02 : .2));
}
$('#sound').onclick = $('#soundHero').onclick = () => {
  if (showing) {                                              /* the button works on whatever is playing now */
    if (film.muted) { film.muted = false; on = kept } else { kept = on; on = false; film.muted = true }
    soundLabel(); return;
  }
  on = !on;
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination);
    play('wind', .8, [.1, 22.11]); ticking = play('clock', stopped ? 0 : .5, [.1, 24.1]); load('tree'); load('tonight'); load('goodnight'); load('yearlater'); load('hymn');
  }
  soundLabel(); bed(); tune(); request();
};
document.addEventListener('visibilitychange', () => { bed(); request() });

/* ---------- trailer ----------
   It has its own voices and music, so it never shares the air: the wind, the clock and every other sound on the page
   fade out when it starts and come back when it stops. It stops by itself once it is scrolled out of sight. */
function filmLang() {                                         /* subtitles follow the language of the page */
  if (!film.src || film.dataset.lang === lang) return;
  const at = film.currentTime, go = !film.paused; film.dataset.lang = lang; film.src = `assets/video/trailer-${lang}.mp4?v=7`;
  film.addEventListener('loadedmetadata', () => { film.currentTime = at }, { once: true }); film.preload = 'metadata'; film.load(); if (go) film.play().catch(() => {});
}
function air(yes) {
  clearTimeout(quiet);
  if (yes) { showing = true; voice?.then(g => g?.gain.setTargetAtTime(0, ac.currentTime, .12)); bed(); soundLabel() }
  else quiet = setTimeout(() => { showing = false; bed(); soundLabel(); tune() }, 400);      /* dragging the time bar also pauses for a moment */
}
$('#play').onclick = () => {
  if (!film.src) { film.dataset.lang = lang; film.src = `assets/video/trailer-${lang}.mp4?v=7` }
  film.muted = false; film.controls = true; screenEl.classList.add('rolling'); film.focus({ preventScroll: true });
  film.play().catch(rewind);
};
function rewind() { screenEl.classList.remove('rolling'); film.controls = false; film.preload = 'none'; film.load(); air(false) }
film.addEventListener('play', () => air(true)); film.addEventListener('pause', () => air(false)); film.addEventListener('volumechange', soundLabel);
film.addEventListener('ended', () => { if (document.fullscreenElement) document.exitFullscreen(); film.webkitExitFullscreen?.(); rewind() });
new IntersectionObserver(es => { if (es.at(-1).intersectionRatio < .25 && !document.fullscreenElement && !film.webkitDisplayingFullscreen) film.pause() }, { threshold: .25 }).observe(film);

/* ---------- the night ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const secs = $$('main > section'), hero = $('#top'), story = $('#story'), count = $('#count'), end = $('#end');
const beats = $$('.beat'), nums = $$('.numbers > *'), said = $$('.said p');
const clock = $('#clock'), lower = $('#lower'), ticker = $('#ticker');
const bits = $$('.smile .bit');
const V1 = 900, V2 = 2300, V3 = 5400, VLOOK = 0, VEND = 9600, HYMN = 3500, LIT = 11, TEN = 2.67, BEAT = 1.15;
let step = -1, section = '', stopped = false, queued = false, endSaid = false, greeted = false, wrong = false, eyes = false;
let line = -1, talk = [], began = 0, voiced = null, heard = false, full = 0;
const look = $('#look');
const through = s => { const r = s.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)) };
const here = () => secs.findLast(s => s.offsetHeight && s.getBoundingClientRect().top <= innerHeight * .5) || hero;
function request() { if (!queued) { queued = true; requestAnimationFrame(draw) } }

function draw() {
  queued = false;
  const s = here(), id = s.id, r = s.getBoundingClientRect(), moving = root.classList.contains('motion');
  const read = clamp(scrollY / Math.max(1, (root.classList.contains('onair') ? full : root.scrollHeight) - innerHeight));
  bits.forEach((b, i) => b.classList.toggle('up', read * bits.length > i + .02 + (i === bits.length - 1 ? .8 : 0)));

  /* the clock runs as you read, and stops at 12:07 */
  const f = clamp((innerHeight * .5 - r.top) / r.height), a = +s.dataset.from, b = +s.dataset.to;
  const m = Math.floor(a + (b - a) * (id === 'count' ? clamp(f * 5) : id === 'top' ? through(hero) : f)) % 1440;
  const m7 = wrong ? 7 : m;
  clock.textContent = `${Math.floor(m7 / 60) % 12 || 12}:${String(m7 % 60).padStart(2, '0')} ${m7 >= 720 ? 'PM' : 'AM'}`;
  const st = m7 === 7; if (st !== stopped) { stopped = st; root.classList.toggle('stopped', st); bed() }
  root.classList.toggle('day', (secs.findLast(x => x.offsetHeight && x.getBoundingClientRect().top <= 40) || hero).matches('.morning,.contact'));

  root.classList.toggle('flat', !(['top', 'count', 'end'].includes(id) || (moving && id === 'story')));

  const h = through(hero);
  if (moving) {
    hero.style.setProperty('--h', h.toFixed(4));
    if (h > .02 && h < .8 && step < 0) countdown();   /* the lightest scroll starts it; it then counts by itself */
    else if (h >= .8 && step < LIT) lightUp(true);    /* scrolled on: no waiting for the count */
  }
  if (moving) {
    const p = through(story) * beats.length, k = Math.min(beats.length - 1, Math.floor(p));
    beats.forEach((e, i) => { e.classList.toggle('on', i === k); e.classList.toggle('was', i === k - 1); e.style.zIndex = i === k ? 2 : 1; if (i === k) e.style.setProperty('--b', clamp(p - k).toFixed(3)) });
    cue('yearlater', .75, 250, id === 'story' && k >= 4);
    wake();
    const c = through(count);
    count.style.setProperty('--h', c.toFixed(3));
    if ((id === 'story' || id === 'characters' || id === 'count') && look.preload === 'none') { look.preload = 'auto'; look.load() }
    if (c > 0 && c < 1 && !greeted) address(); else if (id !== 'count' && greeted) leave();
  }
  const atEnd = end.offsetHeight > 0 && end.getBoundingClientRect().top < innerHeight * .15;
  if (atEnd && !endSaid) { endSaid = true; say('goodnight'); store.set('syitm-seen', '1') }
  if (!atEnd) endSaid = false;
  cue('hymn', .8, HYMN, atEnd);

  lower.classList.toggle('on', id !== 'count' && !(id === 'top' && (!moving || h < .99)));
  if (id !== section) {
    section = id;
    $$('.links a').forEach(l => l.hash === '#' + id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
    if (tick[id]) { lower.classList.add('swap'); setTimeout(() => { ticker.textContent = pick(...tick[section] || tick.top); lower.classList.remove('swap') }, 260) }
  }
}
addEventListener('scroll', request, { passive: true }); addEventListener('resize', request);

/* The count runs on time, never on scroll position.
   With sound: Walter calls it over the loudspeakers and the town answers, ten to one, cut to the recording.
   Without sound: just three, two, one. Steps: 0 = Walter's call, 1 to 10 = ten to one, 11 = lights. */
let timers = [], voice = null;
function show(n) {
  step = n; const lit = n === LIT;
  nums.forEach((e, i) => e.classList.toggle('on', i === n));
  hero.style.setProperty('--lit', lit ? 1 : 0); hero.classList.toggle('counting', n >= 0 && !lit); hero.classList.toggle('done', lit);
  $('.acts').inert = n >= 0; if (n >= 0 && $('.acts').contains(document.activeElement)) document.activeElement.blur();
}
function lightUp(cut) {
  timers.forEach(clearTimeout); timers = []; show(LIT);
  if (!cut) timers.push(setTimeout(slip, 3400));
  if (cut) voice?.then(g => g?.gain.setTargetAtTime(0, ac.currentTime, .25));
}
/* once, while the town is still cheering, something is wrong for a second: the sound drops out, the snow
   hangs in the air and the clock says 12:07. Then the evening carries on. */
function slip() {
  if (section !== 'top' || through(hero) > .75 || calm.matches) return;
  const hush = v => voice?.then(g => g?.gain.setTargetAtTime(v, ac.currentTime, v ? .06 : .008));
  wrong = true; hero.classList.add('wrong'); hush(0); draw();
  setTimeout(() => { wrong = false; hero.classList.remove('wrong'); hush(1); draw() }, 1250);
}
/* 12:07. Walter speaks on time, never on scroll position. The first time, the page simply ends at his desk
   until he has finished, so nobody can flick past him; a link, a key or Escape lets the visitor go at once. */
const LINES = [[VLOOK, () => stare(true)], [V1, () => sayLine(0)], [V2, () => sayLine(1)], [V3, () => sayLine(2)], [VEND, free]];
function sayLine(n) { line = n; said.forEach((e, i) => e.classList.toggle('on', i === n)) }
function address() {
  greeted = true; began = performance.now(); count.classList.add('live');
  if (!heard) { full = root.scrollHeight; root.classList.add('onair') }
  talk = LINES.map(([ms, fn]) => setTimeout(fn, ms)); tune();
}
function tune() {                                            /* his voice, picked up mid-sentence if sound comes on late */
  const gone = () => (performance.now() - began) / 1000;
  if (on && greeted && !voiced && gone() < 7.5) voiced = play('tonight', 1.15, null, gone);
}
function free() { heard = true; root.classList.remove('onair'); request() }
function leave() {
  greeted = false; talk.forEach(clearTimeout); sayLine(-1); stare(false); count.classList.remove('live'); free();
  voiced?.then(g => g?.gain.setTargetAtTime(0, ac.currentTime, .15)); voiced = null;
}
addEventListener('click', e => { if (e.target.closest?.('a[href^="#"]')) free() }, true);
addEventListener('keydown', e => { if (['Escape', 'Tab', 'End'].includes(e.key)) free() }, true);
/* his lips and his voice keep the same clock: if the picture started late, it catches up before he speaks */
function inStep() {
  const due = (performance.now() - began - VLOOK) / 1000;
  if (eyes && !look.ended && due < look.duration && Math.abs(look.currentTime - due) > .05) look.currentTime = due + .02;
}
/* Walter reads, greets, glances back at his page, then looks up at the visitor on "That's you" */
function stare(yes) {
  if (yes === eyes) return; eyes = yes;
  const seen = () => { if (eyes) look.classList.add('on') };
  if (!yes) { look.classList.remove('on'); setTimeout(() => { if (!eyes) { look.pause(); look.currentTime = 0 } }, 350); return }
  look.currentTime = 0; look.play().then(() => { seen(); inStep(); setTimeout(inStep, 900) }, seen);      /* if the browser won't play it, the still of the look is shown */
}
const at = (s, n) => timers.push(setTimeout(() => n === LIT ? lightUp() : show(n), s * 1000));
async function countdown() {
  if (step >= 0) return;
  if (!on) { show(8); at(1.1, 9); at(2.2, 10); at(3.3, LIT); return }
  show(0); voice = play('tree', 1); await voice; if (step !== 0) return;
  for (let k = 0; k < 10; k++) at(TEN + k * BEAT, k + 1);
  at(TEN + 9 * BEAT + 1.1, LIT);
}
$('#countBtn').onclick = countdown;

/* ---------- snow ----------
   Three depths, as a lens would see them: far (fine, dense, slow), middle, and a few large flakes
   thrown out of focus close to the camera. Each flake is lit by the part of the picture it passes:
   gold beside the lamps and the tree, nearly gone in the dark. Gusts move the whole field together. */
const LAYERS = [
  { n: 1500, r: [.6, 1.25], v: [36, 64], a: .85, soft: 0, sway: 5, near: .35, lift: .02 },
  { n: 420, r: [1.2, 2.5], v: [76, 132], a: .92, soft: .45, sway: 11, near: .7, lift: .06 },
  { n: 34, r: [5, 12], v: [170, 280], a: .3, soft: 1, sway: 26, near: 1.5, lift: .17 }
];
const TINTS = ['222,231,243', '255,222,170'], rnd = (a, b) => a + Math.random() * (b - a);
const flakeArt = LAYERS.map(l => TINTS.map(rgb => {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 48;
  const g = x.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(l.soft === 1 ? .5 : .34, `rgba(${rgb},${l.soft === 1 ? .8 : .85})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.fillRect(0, 0, 48, 48); return c;
}));
const GW = 40, GH = 40;
/* a tiny, blurred copy of the picture exactly as it is cropped on screen: brightness and warmth */
function lightMap(im, w, h) {
  if (!im || !im.complete || !im.naturalWidth) return null;
  const c = document.createElement('canvas'); c.width = GW; c.height = GH; const x = c.getContext('2d', { willReadFrequently: true });
  const k = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / k, sh = h / k, [px, py] = getComputedStyle(im).objectPosition.split(' ').map(v => parseFloat(v) / 100);
  x.imageSmoothingQuality = 'high'; x.drawImage(im, (im.naturalWidth - sw) * px, (im.naturalHeight - sh) * py, sw, sh, 0, 0, GW, GH);
  const d = x.getImageData(0, 0, GW, GH).data, L = new Float32Array(GW * GH), T = new Float32Array(GW * GH); let m = 0;
  for (let i = 0; i < L.length; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; L[i] = Math.max(r, g, b) / 255; T[i] = clamp((r - b) / (r + 1) * 1.9 - .25); m += L[i] }
  return { L, T, m: m / L.length };
}
const skies = $$('canvas.snow').map(c => ({ c, x: c.getContext('2d'), on: false, w: 0, h: 0, f: [], beat: c.closest('.beat'), pics: $$('img', c.parentElement) }));
const watch = new IntersectionObserver(es => { es.forEach(e => { skies.find(s => s.c === e.target).on = e.isIntersecting }); wake() });
skies.forEach(s => watch.observe(s.c));
const live = s => s.on && (!s.beat || s.beat.classList.contains('on') || s.beat.classList.contains('was'));
function sow(s, w, h, d) {
  s.w = w; s.h = h; s.d = d; s.c.width = Math.round(w * d); s.c.height = Math.round(h * d); s.maps = [];
  const k = s.k = clamp(h / 720, .85, 1.5), wide = w / h / (16 / 9);
  s.f = LAYERS.map(l => Array.from({ length: Math.round(l.n * clamp(wide, .3, 1.5)) }, () => {
    const q = Math.random(), z = q * q;
    return { x: Math.random() * (w + 120) - 60, y: Math.random() * (h + 80) - 40, r: (l.r[0] + z * (l.r[1] - l.r[0])) * k, v: (l.v[0] + (z * .6 + Math.random() * .4) * (l.v[1] - l.v[0])) * k, a: l.a * rnd(.55, 1), p: Math.random() * 6.28, q: rnd(1.4, 4), e: rnd(.8, 1.2) };
  }));
}
let falling = false, then = 0, held = 0, was = 0, lastY = scrollY;
function wake() { if (!falling && !calm.matches && !document.hidden && skies.some(live)) { falling = true; then = 0; requestAnimationFrame(fall) } }
function fall(now) {
  if (calm.matches || document.hidden || !skies.some(live)) { falling = false; return }
  if (wrong) { then = now; held += now - was; was = now; requestAnimationFrame(fall); return }
  was = now;
  const dt = then ? Math.min(.05, (now - then) / 1000) : .016, t = (now - held) / 1000; then = now;
  const scrolled = clamp(scrollY - lastY, -160, 160); lastY = scrollY;
  const wind = 16 + 15 * Math.sin(t * .21) + 9 * Math.sin(t * .53 + 1.3) + 5 * Math.sin(t * 1.27 + 4);
  for (const s of skies) if (live(s)) {
    const d = Math.min(2, devicePixelRatio || 1), w = s.c.clientWidth, h = s.c.clientHeight, x = s.x; if (!w || !h) continue;
    if (s.w !== w || s.h !== h || s.d !== d) sow(s, w, h, d);
    s.pics.forEach((im, i) => { s.maps[i] ??= lightMap(im, w, h) });
    const A = s.maps[0], B = s.maps[1], lit = B ? +hero.style.getPropertyValue('--lit') || 0 : 0;
    const mean = A ? A.m * (1 - lit) + (B ? B.m : 0) * lit : .3;
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
    s.f.forEach((flakes, n) => {
      const l = LAYERS[n], art = flakeArt[n];
      for (const p of flakes) {
        /* neighbouring flakes ride the same eddy */
        const eddy = Math.sin(p.y * .011 + p.x * .004 + t * .8) * 11 + Math.sin(t * p.q + p.p) * l.sway;
        p.x += (wind * l.near * 1.5 + eddy * l.near) * dt; p.y += p.v * (1 + .16 * Math.sin(t * p.q * .7 + p.p)) * dt - scrolled * l.lift;
        if (p.y > h + 30) { p.y -= h + 60; p.x = Math.random() * (w + 120) - 60 } else if (p.y < -40) p.y += h + 60;
        if (p.x > w + 60) p.x -= w + 120; else if (p.x < -60) p.x += w + 120;
        const gx = p.x / w * GW | 0, gy = p.y / h * GH | 0; let g = mean, warm = 0;
        if (gx >= 0 && gy >= 0 && gx < GW && gy < GH && A) {
          const i = gy * GW + gx; g = A.L[i]; warm = A.T[i];
          if (B && lit) { g += (B.L[i] - g) * lit; warm += (B.T[i] - warm) * lit }
        }
        const glow = clamp(Math.max(mean * 1.35, g * 1.4) + .12), al = p.a * glow; if (al < .02) continue;
        const R = p.r * 1.9, H = R * 2 * p.e + p.v / 48, X = p.x - R, Y = p.y - H / 2;
        x.globalAlpha = al * (1 - warm); if (warm < .97) x.drawImage(art[0], X, Y, R * 2, H);
        if (warm > .03) { x.globalAlpha = Math.min(1, al * warm * 1.25); x.drawImage(art[1], X, Y, R * 2, H) }
      }
    });
  }
  requestAnimationFrame(fall);
}
document.addEventListener('visibilitychange', wake);

function mode() {
  root.classList.toggle('motion', !calm.matches);
  if (calm.matches) leave();
  wake(); request();
}
calm.addEventListener('change', mode);
speak(); mode();
/* a reload starts the evening again from the top; a shared link such as #trailer still opens at its place */
if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  history.scrollRestoration = 'manual'; if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  const top = () => scrollTo({ top: 0, behavior: 'instant' }); top();
  addEventListener('load', () => { top(); setTimeout(() => { history.scrollRestoration = 'auto' }, 300) });
} else if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView());
})();
