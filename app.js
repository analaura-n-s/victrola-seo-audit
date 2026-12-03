(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ================= DATA (checked Nov 24, 2026) ================= */
  const searches = [
    { q: 'record player', win: true, intent: 'Category', who: 'Amazon, Crosley, Reddit, Fluance', page: 'Victrola ranks at the top' },
    { q: 'suitcase record player', win: true, intent: 'Category', who: 'Reddit, Crosley, Amazon', page: 'Suitcase collection ranks' },
    { q: 'turntable for sonos', win: true, intent: 'Category', who: 'Sonos, Reddit, Audio-Technica', page: 'Wireless turntables rank' },
    { q: 'record player with speakers', win: true, intent: 'Category', who: 'Crosley, Fluance, Reddit', page: 'All-in-one players rank' },
    { q: 'record player vs turntable', win: true, intent: 'Question', who: 'Reddit, KB Audio, House of Marley', page: 'Blog guide ranks' },
    { q: 'bluetooth record player', win: false, intent: 'Category', who: 'Reddit, Amazon, House of Marley, Crosley', page: 'Bluetooth Turntables collection' },
    { q: 'bluetooth turntable', win: false, intent: 'Category', who: 'Reddit, Audio-Technica, Turntable Lab, Louder', page: 'Bluetooth Turntables collection' },
    { q: 'best record player for beginners', win: false, intent: 'Comparison', who: 'Reddit, Audio-Technica, Turntable Lab, Wirecutter', page: 'Beginners guide (exists)' },
    { q: 'best record player under 200', win: false, intent: 'Comparison', who: 'Reddit, Best Buy, What Hi-Fi, Rolling Stone', page: 'Players Under $200 collection' },
    { q: 'how to set up a record player', win: false, intent: 'How-to', who: 'Turntable Lab, Reddit, Consumer Reports', page: 'How to Use a Record Player (exists)' },
    { q: 'connect record player to bluetooth speaker', win: false, intent: 'How-to', who: 'Reddit, U-Turn Audio, Audio-Technica, What Hi-Fi', page: 'No page yet' },
    { q: 'record player gift ideas', win: false, intent: 'Seasonal', who: 'Reddit, Rough Trade, Amazon, Uncommon Goods', page: 'Gifts Under $100 collection' },
    { q: 'record player stand', win: false, intent: 'Category', who: 'Crosley, Amazon, Target, Turntable Lab', page: 'Accessories collection' }
  ];

  const issues = [
    { name: 'Missing meta descriptions', pages: 'Bluetooth Turntables, Record Players Under $100',
      what: 'With no description, Google writes its own snippet from whatever text it finds on the page.',
      fix: 'Write a 140 to 155 character description that leads with the search phrase. Two are drafted in the remix (B1).' },
    { name: 'No H1 heading', pages: 'Modern Record Players, Accessories, Jukeboxes, Bluetooth Speakers',
      what: 'The H1 is the clearest signal of what a page is about, and these four pages don’t have one.',
      fix: 'Add one H1 per page that matches its main search, for example “Modern & Mid-Century Record Players”.' },
    { name: 'Snippets cut off', pages: 'Wireless Turntables (392 characters), Empire (364), Eastwood Signature (282), Hi-Res Onyx (261)',
      what: 'Google shows about 155 characters, so the end of each description, often the reason to click, never appears.',
      fix: 'Trim to about 155 characters and put the product benefit first.' },
    { name: 'Thin copy', pages: 'Records (71 words), All-in-One Players (98), Record Players Under $100 (98)',
      what: 'With so little text, Google has almost nothing to match to a search beyond the product names.',
      fix: 'Add a 150 to 250 word intro on who the page is for and how to choose, plus three or four FAQs at the bottom.' },
    { name: 'Images without alt text', pages: '35 of 47 images on Record Players, around 16 per product page',
      what: 'Missing alt text loses image-search traffic and leaves screen-reader users with nothing.',
      fix: 'Describe each image with the product name, color and key feature.' },
    { name: 'Overlapping pages', pages: 'Bluetooth Turntables vs Wireless Turntables; Best Sellers vs Top Sellers vs Album Best Sellers',
      what: 'Pages that target the same search compete with each other, and Google may pick the weaker one.',
      fix: 'Merge them with a redirect, or give each one a distinct target: Bluetooth for speakers you already own, Wireless for Sonos and Wi-Fi.' }
  ];

  const cues = [
    { name: 'Bluetooth Turntables', sub: 'Collection', url: 'victrola.com › collections › bluetooth-turntables',
      bt: 'Bluetooth Turntables | Victrola', bd: null,
      at: 'Bluetooth Turntables & Record Players | Victrola',
      ad: 'Stream your vinyl to any wireless speaker. Shop Victrola Bluetooth turntables and record players, from beginner-friendly to hi-fi models.',
      why: 'The page had <b>no description</b>, so Google picked its own text. The rewrite leads with what the shopper wants, playing vinyl on wireless speakers, and adds “record players”, the other way people search.' },
    { name: 'Under $100', sub: 'Collection', url: 'victrola.com › collections › record-players-under-100',
      bt: 'Record Players Under $100 – Victrola', bd: null,
      at: 'Record Players Under $100: Affordable Turntables | Victrola',
      ad: 'Affordable record players under $100 with built-in speakers and Bluetooth. Find a beginner-friendly Victrola turntable that fits your budget.',
      why: 'A budget page is a perfect match for <b>“best record player for beginners under $100”</b>, but it had no description. The rewrite names the price, the features and the beginner angle.' },
    { name: 'Wireless Turntables', sub: 'Collection', url: 'victrola.com › collections › wireless-turntables',
      bt: 'Wireless Turntables & Record Players – Victrola',
      bd: 'With the Victrola Stream and Hi-Res wireless turntables, you can effortlessly lower the tonearm and enjoy listening to your records with exceptional quality and the latest in connected technology from Sonos, Bluetooth, or aptX-enabled speakers. The stylish aesthetic and simple setup result from a purpose-built design focused on the listener experience…',
      bdLen: 392,
      at: 'Wireless Turntables & Record Players | Victrola',
      ad: 'Wireless turntables that play vinyl through Sonos, Bluetooth or aptX speakers. Simple setup, sleek design. Shop Victrola Stream and Hi-Res.',
      why: 'The original description is <b>392 characters</b>, and Google cuts it after about 155. The rewrite fits, names Sonos early for the Sonos searches, and matches the “| Victrola” format used across the site.' },
    { name: 'Homepage', sub: 'Brand', url: 'victrola.com',
      bt: 'Victrola | Turntable and Speakers & Record Players - Online',
      bd: 'From record players to speakers, and radio to vinyl, we create lifelong music memories in every home. Shop record players online today.',
      at: 'Victrola | Record Players, Turntables & Bluetooth Speakers',
      ad: 'Record players, turntables and Bluetooth speakers from Victrola. Shop beginner-friendly and hi-fi players and bring your vinyl to life.',
      why: 'The original title reads awkwardly (“Turntable and Speakers & Record Players - Online”). The rewrite lists the three product families people search for, in plain words.' }
  ];

  const clusters = [
    { name: 'Bluetooth & wireless', n: 137, ex: ['bluetooth record player', 'best bluetooth record player for the money', 'is a bluetooth turntable worth it', 'wireless turntable'],
      page: 'Bluetooth Turntables collection', today: 'Missing for “bluetooth record player” and “bluetooth turntable”', win: false },
    { name: 'Sonos', n: 70, ex: ['turntable for sonos', 'how do i connect my turntable to my sonos system', 'sonos turntable set up', 'wifi turntable compatible with sonos'],
      page: 'Wireless Turntables collection, plus a new Sonos setup guide', today: 'Ranking for “turntable for sonos”', win: true },
    { name: 'Beginner & budget', n: 117, ex: ['best record player for beginners', 'best record player for beginners under $100', 'record player for under 200', 'best record player for the money'],
      page: 'Refreshed beginners guide, plus the Under $100 and Under $200 collections', today: 'Missing for both beginner and budget searches', win: false },
    { name: 'Setup & how-to', n: 58, ex: ['how to set up a record player for the first time', 'how to hook up record player to bluetooth speakers', 'how to set up record player with preamp', 'how to connect record player with speakers'],
      page: 'Retitled “How to Set Up a Record Player” guide', today: 'Missing for “how to set up a record player”', win: false },
    { name: 'Gifts', n: 29, ex: ['record player gift ideas', 'record player christmas gift', 'gift for record player lover', 'is a record player a good gift'],
      page: 'New gift guide, plus the Gifts Under $100 collection', today: 'Missing for “record player gift ideas”', win: false },
    { name: 'Accessories & care', n: 151, ex: ['record player stand', 'record player stand for small spaces', 'record player needle broke', 'record player needle cleaning'],
      page: 'Accessories collection, plus the existing needle and care guides', today: 'Missing for “record player stand”', win: false }
  ];

  const mixtape = [
    { when: 'Dec, week 1', title: 'Record Player Gift Guide, by budget', type: 'New', q: 'record player gift ideas', to: 'Gifts Under $100' },
    { when: 'Dec, week 2', title: 'Best Record Players for Beginners', type: 'Refresh', q: 'best record player for beginners', to: 'Under $100 and Under $200' },
    { when: 'Dec, week 4', title: 'How to Set Up a Record Player', type: 'Refresh', q: 'how to set up a record player', to: 'Accessories' },
    { when: 'Jan, week 1', title: 'How to Connect a Record Player to Bluetooth Speakers', type: 'New', q: 'connect record player to bluetooth speaker', to: 'Bluetooth Speakers' },
    { when: 'Jan, week 3', title: 'How to Play Vinyl Through Sonos', type: 'New', q: 'turntable for sonos', to: 'Wireless Turntables' },
    { when: 'Feb, week 1', title: 'Best Record Players Under $200', type: 'New', q: 'best record player under 200', to: 'Players Under $200' },
    { when: 'Feb, week 3', title: 'Record Player Stands for Small Spaces', type: 'New', q: 'record player stand', to: 'Accessories' }
  ];

  /* ================= HERO TURNTABLE ================= */
  const hero = $('.hero');
  const toggle = $('#playToggle');
  const setPlaying = on => {
    hero.classList.toggle('is-playing', on);
    toggle.textContent = on ? 'Stop the record' : 'Play the record';
    toggle.setAttribute('aria-pressed', String(on));
  };
  setPlaying(false);
  if (!reduce) setTimeout(() => setPlaying(true), 650);
  toggle.addEventListener('click', () => setPlaying(!hero.classList.contains('is-playing')));

  /* ================= A2 WALL ================= */
  const wall = $('#wall');
  const arts = ['art-1', 'art-2', 'art-3', 'art-4'];
  wall.innerHTML = searches.map((s, i) => {
    const c = s.win ? (i % 2 ? '#14195C' : '#FF5533') : (i % 2 ? '#FF5533' : '#2236C4');
    const peek = s.win ? '#FFD1DC' : '#FFC629';
    return `<li class="slot ${s.win ? 'win' : 'miss'}" data-kind="${s.win ? 'win' : 'miss'}" style="--peek:${peek}">
      <span class="vinyl-peek" aria-hidden="true"></span>
      <button class="sleeve" type="button" aria-pressed="false" aria-label="Search: ${esc(s.q)}. ${s.win ? 'Victrola is in the top results' : 'Victrola is missing'}. Flip for details.">
        <span class="side-f"><span class="art ${arts[i % 4]}" style="--c:${c}" aria-hidden="true"></span>
          <span class="q">${esc(s.q)}</span>
          <span class="status">${s.win ? 'Victrola ranks' : 'Victrola missing'}</span></span>
        <span class="side-b">
          <span><span class="h">${s.win ? 'Also ranking' : 'Playing instead'}</span><span class="who">${esc(s.who)}</span></span>
          <span><span class="h">${s.win ? 'Victrola' : 'Page that should rank'}</span><span class="pg">${esc(s.page)}</span></span>
          <span class="tiny">Intent: ${esc(s.intent)}</span>
        </span>
      </button></li>`;
  }).join('');
  wall.addEventListener('click', e => {
    const b = e.target.closest('.sleeve'); if (!b) return;
    const slot = b.parentElement; const on = !slot.classList.contains('flipped');
    slot.classList.toggle('flipped', on); b.setAttribute('aria-pressed', String(on));
  });
  $$('.chip').forEach(ch => ch.addEventListener('click', () => {
    $$('.chip').forEach(x => { x.classList.toggle('on', x === ch); x.setAttribute('aria-pressed', String(x === ch)); });
    const f = ch.dataset.filter;
    $$('.slot').forEach(s => s.classList.toggle('dim', f !== 'all' && s.dataset.kind !== f));
  }));

  /* ================= A3 GROOVES ================= */
  const svgNS = 'http://www.w3.org/2000/svg';
  const g = $('#grooves');
  const mk = (tag, attrs, parent) => { const el = document.createElementNS(svgNS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); parent && parent.appendChild(el); return el; };
  mk('circle', { cx: 250, cy: 250, r: 246, fill: '#050507' }, g);
  for (let r = 84; r < 242; r += 5) mk('circle', { cx: 250, cy: 250, r, fill: 'none', stroke: '#17171e', 'stroke-width': 2 }, g);
  const radii = [224, 196, 168, 140, 112, 90];
  const grooves = radii.map((r, i) => {
    const c = mk('circle', { cx: 250, cy: 250, r, class: 'groove', 'stroke-width': 13, 'data-i': i }, g);
    c.addEventListener('mouseenter', () => showIssue(i));
    c.addEventListener('click', () => showIssue(i));
    return c;
  });
  mk('circle', { cx: 250, cy: 250, r: 72, fill: '#FF5533' }, g);
  const t1 = mk('text', { x: 250, y: 246, 'text-anchor': 'middle', 'font-family': 'Bungee, sans-serif', 'font-size': 30, fill: '#14195C' }, g); t1.textContent = '6';
  const t2 = mk('text', { x: 250, y: 272, 'text-anchor': 'middle', 'font-family': 'Bungee, sans-serif', 'font-size': 15, fill: '#FFF8F0' }, g); t2.textContent = 'SKIPS';
  mk('circle', { cx: 250, cy: 290, r: 0, fill: 'none' }, g);

  const list = $('#issueList');
  list.innerHTML = issues.map((it, i) => `<li><button type="button" class="issue-btn" data-i="${i}" aria-pressed="false">${esc(it.name)}</button></li>`).join('');
  const detail = $('#issueDetail');
  function showIssue(i) {
    const it = issues[i];
    grooves.forEach((c, j) => c.classList.toggle('on', j === i));
    $$('.issue-btn').forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', String(j === i)); });
    detail.innerHTML = `<h3>${esc(it.name)}</h3><p><b>Where:</b> ${esc(it.pages)}</p><p>${esc(it.what)}</p><p class="fix"><b>Fix:</b> ${esc(it.fix)}</p>`;
  }
  list.addEventListener('click', e => { const b = e.target.closest('.issue-btn'); if (b) showIssue(+b.dataset.i); });
  showIssue(0);

  /* ================= A5 LED METERS ================= */
  $$('.leds').forEach(m => {
    const on = +m.dataset.on, total = +m.dataset.total, segs = 20;
    const lit = Math.round(segs * on / total);
    m.innerHTML = Array.from({ length: segs }, (_, i) => {
      const cls = i < lit ? `on${i >= segs * .85 ? ' hot' : ''}` : '';
      return `<i class="${cls}" style="--i:${i}"></i>`;
    }).join('');
  });

  /* ================= B1 CROSSFADER ================= */
  const pads = $('#pads');
  pads.innerHTML = cues.map((c, i) => `<button type="button" class="pad" data-i="${i}" aria-pressed="false">${esc(c.name)}<small>${esc(c.sub)}</small></button>`).join('');
  const fader = $('#crossfader');
  const vB = $('#vBefore'), vA = $('#vAfter');
  let cur = 0;
  const descHTML = (d, len) => {
    if (!d) return '<span class="none">No meta description: Google writes its own snippet from page text.</span>';
    if (d.length <= 160 && !len) return esc(d);
    return esc(d.slice(0, 155)) + '<span class="cut">' + esc(d.slice(155)) + '</span>';
  };
  const cnt = (label, n, ok) => `<span class="count ${ok ? 'good' : 'bad'}">${label}: ${n}</span>`;
  function loadCue(i) {
    cur = i; const c = cues[i];
    $$('.pad').forEach((p, j) => { p.classList.toggle('on', j === i); p.setAttribute('aria-pressed', String(j === i)); });
    $('#serpUrl').textContent = c.url;
    vB.querySelector('.serp-title').textContent = c.bt;
    vB.querySelector('.serp-desc').innerHTML = descHTML(c.bd, c.bdLen);
    vA.querySelector('.serp-title').textContent = c.at;
    vA.querySelector('.serp-desc').innerHTML = descHTML(c.ad);
    $('#why').innerHTML = c.why;
    render();
  }
  function render() {
    const v = +fader.value / 100, c = cues[cur];
    vB.style.opacity = String(1 - v);
    vA.style.opacity = String(v);
    vB.setAttribute('aria-hidden', String(v > .5));
    vA.setAttribute('aria-hidden', String(v <= .5));
    const after = v > .5;
    const t = after ? c.at : c.bt;
    const dLen = after ? c.ad.length : (c.bd ? (c.bdLen || c.bd.length) : 0);
    $('#counts').innerHTML =
      `<span class="count">${after ? 'Rewrite' : 'Original'}</span>` +
      cnt('Title', `${t.length} characters`, t.length <= 60) +
      cnt('Description', dLen ? `${dLen} characters` : 'missing', dLen >= 110 && dLen <= 160) +
      (!after && c.bdLen ? '<span class="count bad">Highlighted text is cut off by Google</span>' : '');
  }
  pads.addEventListener('click', e => { const b = e.target.closest('.pad'); if (b) loadCue(+b.dataset.i); });
  fader.addEventListener('input', render);
  loadCue(0);

  /* ================= B2 EQ ================= */
  const eq = $('#eq');
  const maxN = Math.max(...clusters.map(c => c.n)), SEG = 16;
  eq.innerHTML = clusters.map((c, i) => {
    const lit = Math.max(1, Math.round(SEG * c.n / maxN));
    const segs = Array.from({ length: SEG }, (_, j) => {
      const cls = j < lit ? `lit${j >= SEG * .8 ? ' top' : j >= SEG * .55 ? ' mid' : ''}` : '';
      return `<i class="${cls}"></i>`;
    }).join('');
    return `<button type="button" class="band" data-i="${i}" aria-pressed="false" aria-label="${esc(c.name)}: ${c.n} suggestions">
      <span class="bar" aria-hidden="true">${segs}</span><span class="bnum">${c.n}</span><span class="bname">${esc(c.name)}</span></button>`;
  }).join('');
  const eqDetail = $('#eqDetail');
  function showBand(i) {
    const c = clusters[i];
    $$('.band').forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', String(j === i)); });
    eqDetail.innerHTML = `<h3>${esc(c.name)}</h3><dl>
      <div><dt>Searches people type</dt><dd><ul>${c.ex.map(x => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>
      <div><dt>Page to rank</dt><dd>${esc(c.page)}</dd></div>
      <div><dt>Today</dt><dd class="${c.win ? 'state-win' : 'state-miss'}">${esc(c.today)}</dd></div></dl>`;
  }
  eq.addEventListener('mouseover', e => { const b = e.target.closest('.band'); if (b) showBand(+b.dataset.i); });
  eq.addEventListener('click', e => { const b = e.target.closest('.band'); if (b) showBand(+b.dataset.i); });
  eq.addEventListener('focusin', e => { const b = e.target.closest('.band'); if (b) showBand(+b.dataset.i); });
  showBand(0);

  /* ================= B3 PATCH BAY ================= */
  const P = $('#patch');
  const L = [
    { id: 'choose', label: 'How to Choose a Record Player', y: 170 },
    { id: 'speakers', label: 'Best Record Player Speakers', y: 300 },
    { id: 'beginners', label: 'Best Record Players for Beginners', y: 430 }
  ];
  const R = [
    { id: 'coll', label: 'Record player collections', y: 110 },
    { id: 'players', label: 'Record player products', y: 230 },
    { id: 'spk', label: 'Speaker products', y: 350 },
    { id: 'acc', label: 'Accessories', y: 470 }
  ];
  const HUB = { id: 'hub', label: 'Buying guide hub', x: 225, y: 50 };
  const LX = 330, RX = 670;
  const cables = [
    { a: 'choose', b: 'coll', kind: 'old', tag: '3 links' },
    { a: 'speakers', b: 'coll', kind: 'old', tag: '4 links' },
    { a: 'beginners', b: 'players', kind: 'old', tag: '7 links' },
    { a: 'choose', b: 'players', kind: 'new' },
    { a: 'speakers', b: 'spk', kind: 'new' },
    { a: 'beginners', b: 'coll', kind: 'new' },
    { a: 'beginners', b: 'acc', kind: 'new' },
    { a: 'hub', b: 'choose', kind: 'new' },
    { a: 'hub', b: 'speakers', kind: 'new' },
    { a: 'hub', b: 'beginners', kind: 'new' }
  ];
  const cableLayer = mk('g', {}, P);
  const nodeLayer = mk('g', {}, P);
  const tagLayer = mk('g', {}, P);
  const pos = {};
  const node = (n, x, w, side) => {
    const gN = mk('g', { class: 'jack-node', 'data-id': n.id }, nodeLayer);
    mk('rect', { x, y: n.y - 30, width: w, height: 60, rx: 12, class: 'jack-box' }, gN);
    const hx = side === 'L' ? x + w - 22 : x + 22;
    mk('circle', { cx: hx, cy: n.y, r: 11, class: 'jack-hole' }, gN);
    const tx = mk('text', { x: side === 'L' ? x + 18 : x + 44, y: n.y + 6, fill: '#FFF8F0', 'font-size': 16, 'font-weight': 600 }, gN);
    tx.textContent = n.label;
    pos[n.id] = { x: hx, y: n.y };
    return gN;
  };
  L.forEach(n => node(n, 80, 315, 'L'));
  R.forEach(n => node(n, 670, 310, 'R'));
  const hubG = mk('g', { class: 'jack-node hubnode', 'data-id': 'hub' }, nodeLayer);
  mk('rect', { x: HUB.x - 145, y: HUB.y - 28, width: 290, height: 56, rx: 28, fill: '#FFC629' }, hubG);
  const ht = mk('text', { x: HUB.x, y: HUB.y + 6, 'text-anchor': 'middle', fill: '#14195C', 'font-size': 17, 'font-weight': 800 }, hubG); ht.textContent = HUB.label;
  pos.hub = { x: 80, y: HUB.y };

  const cableEls = cables.map(c => {
    const A = pos[c.a], B = pos[c.b];
    let d;
    if (c.a === 'hub') d = `M${A.x} ${A.y} C 18 ${A.y}, 18 ${L.find(n => n.id === c.b).y}, 80 ${L.find(n => n.id === c.b).y}`;
    else { const dx = (B.x - A.x) * .45; d = `M${A.x} ${A.y} C ${A.x + dx} ${A.y + 60}, ${B.x - dx} ${B.y + 60}, ${B.x} ${B.y}`; }
    const p = mk('path', { d, class: `cable ${c.kind}`, 'data-a': c.a, 'data-b': c.b }, cableLayer);
    const len = p.getTotalLength();
    p.style.strokeDasharray = len; p.style.strokeDashoffset = c.kind === 'old' ? 0 : len;
    if (c.kind === 'new') p.classList.add('hidden');
    if (c.tag) {
      const mid = p.getPointAtLength(len / 2);
      const tg = mk('g', { class: 'cable-tag', 'data-a': c.a, 'data-b': c.b }, tagLayer);
      mk('rect', { x: mid.x - 42, y: mid.y - 16, width: 84, height: 30, rx: 15, fill: '#FFD1DC' }, tg);
      const tt = mk('text', { x: mid.x, y: mid.y + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: '#14195C' }, tg); tt.textContent = c.tag;
    }
    return { p, len, c };
  });
  hubG.style.opacity = '0'; hubG.style.transition = 'opacity .5s';
  const rocker = $('#rocker');
  const notes = {
    off: 'Today only three cables are plugged in. The speakers guide links to no speaker product, even though Victrola sells Bluetooth speakers.',
    on: 'Proposed: every guide links to the products and collection it talks about, each collection links back to a guide, and a buying-guide hub ties the guides together.'
  };
  const setBay = on => {
    rocker.setAttribute('aria-checked', String(on));
    $('#lblToday').classList.toggle('on', !on); $('#lblProp').classList.toggle('on', on);
    hubG.style.opacity = on ? '1' : '0';
    cableEls.forEach(({ p, len, c }) => {
      if (c.kind !== 'new') return;
      p.classList.toggle('hidden', !on);
      p.style.strokeDashoffset = on ? 0 : len;
    });
    $('#patchNote').textContent = on ? notes.on : notes.off;
  };
  rocker.addEventListener('click', () => setBay(rocker.getAttribute('aria-checked') !== 'true'));
  setBay(false);
  $$('.jack-node', P).forEach(n => {
    n.addEventListener('mouseenter', () => {
      const id = n.dataset.id;
      cableEls.forEach(({ p, c }) => p.classList.toggle('dim', c.a !== id && c.b !== id));
    });
    n.addEventListener('mouseleave', () => cableEls.forEach(({ p }) => p.classList.remove('dim')));
  });

  /* ================= B4 MIXTAPE ================= */
  $('#jcard').innerHTML = mixtape.map(m => `<li class="jtrack">
    <span class="jwhen">${esc(m.when)}</span>
    <div><p class="jtitle">${esc(m.title)}<span class="jtype ${m.type === 'Refresh' ? 'refresh' : ''}">${esc(m.type)}</span></p>
    <p class="jmeta"><b>Search:</b> ${esc(m.q)}. <b>Links to:</b> ${esc(m.to)}</p></div></li>`).join('');

  /* ================= SCROLL MOMENTS ================= */
  const once = (el, cls, threshold = .5) => {
    if (!el) return;
    if (reduce) { el.classList.add(cls); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add(cls); io.disconnect(); } }), { threshold });
    io.observe(el);
  };
  once($('#flipRecord'), 'flipped', .7);
  $$('.leds').forEach(m => once(m, 'lit', .6));

  /* ================= NOW PLAYING ================= */
  const np = $('#nowPlaying'), npTrack = $('#npTrack'), menu = $('#npMenu');
  const tracked = $$('[data-track]');
  menu.innerHTML = tracked.map(s => {
    const [code, ...rest] = s.dataset.track.split(' ');
    return `<a href="#${s.id}" data-id="${s.id}"><b>${esc(code)}</b>${esc(rest.join(' '))}</a>`;
  }).join('');
  const heroIO = new IntersectionObserver(([e]) => np.classList.toggle('away', e.isIntersecting), { threshold: .15 });
  heroIO.observe(hero);
  const trackIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      npTrack.textContent = e.target.dataset.track;
      $$('a', menu).forEach(a => a.classList.toggle('cur', a.dataset.id === e.target.id));
    }
  }), { rootMargin: '-45% 0px -50% 0px' });
  tracked.forEach(s => trackIO.observe(s));
  const closeMenu = () => { menu.hidden = true; np.setAttribute('aria-expanded', 'false'); };
  np.addEventListener('click', e => { e.stopPropagation(); const open = menu.hidden; menu.hidden = !open; np.setAttribute('aria-expanded', String(open)); });
  menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
})();
