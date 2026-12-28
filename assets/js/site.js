/* Alimi d.o.o. site behaviour
   Scroll-scrubbed hero · HR/EN · reveals · ledger · glass moment · quote and job forms */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const smoothstep = (p, e0, e1) => { const t = clamp((p - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  // Owner preview: ?motion=on shows the motion even when the device asks for reduced motion (set in the page head).
  const FORCE_MOTION = root.classList.contains('motion-preview');
  const reduced = () => RM.matches && !FORCE_MOTION;

  /* ------------------------------------------------------------------ config */
  // Asset URLs resolve from this script's location, so the same file works on / and /en/.
  const BASE = new URL('../../', (document.currentScript && document.currentScript.src) || location.href);
  const asset = p => new URL(p, BASE).href;
  const CONFIG = {
    // Web3Forms access key (web3forms.com). It is public by design: it can only send to the inbox it was made for.
    FORM_KEY: 'd6fff6d4-ee6f-451e-8bea-9fc50a86d231',
    VIDEO_URL: asset('assets/video/stubiste.mp4'),
    VIDEO_BYTES: 3601251,
    POSTER_URL: asset('assets/img/stubiste-poster.jpg'),
    // phones: a portrait cut of the same shot, about a third of the size
    VIDEO_M_URL: asset('assets/video/stubiste-m.mp4'),
    VIDEO_M_BYTES: 1618586,
    POSTER_M_URL: asset('assets/img/stubiste-poster-m.jpg'),
    RESEND_WAIT_MS: 30000
  };

  /* ------------------------------------------------------------------ strings */
  const STR = {
    hr: {
      'meta.title': document.title,
      'meta.desc': $('meta[name="description"]').content,
      'glass.done': 'Čisto.',
      'floor.label': 'Kat',
      'floor.ground': 'Prizemlje',
      'floor.groundShort': 'P',
      'form.errName': 'Upišite ime i prezime.',
      'form.errPhone': 'Upišite broj telefona na koji vas možemo nazvati.',
      'form.errEmail': 'Upišite ispravnu e-mail adresu, npr. ime@tvrtka.hr.',
      'form.errConsent': 'Označite kvačicu kako bismo vas mogli kontaktirati.',
      'form.sending': 'Šaljem…',
      'form.ok': 'Hvala. Upit je poslan, javit ćemo vam se.',
      'form.bad': 'Slanje nije uspjelo. Pokušajte ponovno ili nazovite 099 406 3752.',
      'form.wait': 'Poruka je upravo poslana. Pričekajte pola minute prije novog slanja.',
      'jf.ok': 'Hvala na prijavi. Javit ćemo vam se.',
      'jf.errEmail': 'Provjerite e-mail adresu ili ostavite polje prazno.',
      'jf.errTime': 'Odaberite radno vrijeme.',
      'jf.errExp': 'Odaberite koliko iskustva imate.',
      'form.subject': 'Upit s weba',
      'wa.quote': 'Pozdrav, zanima me ponuda za čišćenje.',
      'wa.job': 'Pozdrav, zanima me posao u Alimiju.'
    },
    en: {
      'meta.title': 'Alimi | Office and building cleaning in Zagreb',
      'meta.desc': 'Alimi d.o.o. cleans offices, shops and buildings across Zagreb, daily or weekly. Glass, deep cleaning and cleaning after building work. Free visit and quote, no obligation.',
      skip: 'Skip to content',
      brandLabel: 'Alimi d.o.o., back to top',
      navLabel: 'Main navigation',
      'nav.services': 'Services', 'nav.process': 'How we work',
      'nav.jobs': 'Jobs', 'nav.list': 'What we clean', 'nav.faq': 'Questions',
      langLabel: 'Hrvatska verzija stranice', langShort: 'HR', langLong: 'Hrvatska verzija',
      'cta.quote': 'Request a quote', 'cta.callPrefix': 'Call',
      menuOpen: 'Open menu', menuLabel: 'Menu', menuClose: 'Close menu',
      'hero.b1': 'Morning. The building is still empty.',
      'hero.b2': 'Desks, glass, kitchen, restrooms.',
      'hero.b3': 'Everything as agreed. At the agreed time.',
      'hero.kicker': 'Zagreb · company since 1995',
      'hero.h1': 'Clean spaces.',
      'hero.sub': 'We clean offices and buildings across Zagreb, daily or weekly. The visit and the quote are free, with no obligation.',
      'hero.cue': 'Scroll down',
      factsLabel: 'About the company',
      'facts.1': 'Founded', 'facts.2': 'Cleaning Zagreb', 'facts.3': 'Liability insurance', 'facts.4': 'Approved products',
      'services.kicker': '01 · Services',
      'services.h': 'For offices, buildings and everything in between.',
      'services.lede': 'We take care of cleaning from start to finish. How we organise it and how often we come follows your needs and your working day, with long-term cooperation if you want it.',
      freqLabel: 'Frequency',
      'freq.daily': 'Daily', 'freq.weekly': 'Weekly', 'freq.periodic': 'Periodic', 'freq.once': 'On request',
      'svc.1.h': 'Offices', 'svc.1.p': 'Offices, shops, practices. Desks and equipment, restrooms, kitchens, floors, bins, plants.',
      'svc.1.alt': 'An office with a glass wall, a polished floor and plants',
      'svc.2.h': 'Stairwells and shared areas', 'svc.2.p': 'Entrances and hallways, handrails, lift, shared rooms, entrance glass.',
      'svc.2.alt': 'A stairwell in an old building with a wooden handrail and tall windows',
      'svc.3.h': 'Glass and shopfronts', 'svc.3.p': 'Windows, glass walls and shop windows. No streaks, no smears.',
      'svc.3.alt': 'A tall glass wall looking out on greenery',
      'svc.4.h': 'Post-construction cleaning', 'svc.4.p': 'After building work and renovations, so the space is ready to move in.',
      'svc.4.alt': 'An empty white commercial space with a polished floor, ready to move in',
      'svc.5.h': 'Deep and one-off cleaning', 'svc.5.p': 'Once, when you need it: a thorough clean of the whole space, or a visit outside the regular schedule.',
      'svc.5.alt': 'Hands in blue gloves wiping a desk with a cloth and a spray cleaner',
      'svc.cta': 'Request a quote',
      'spaces.kicker': 'Who we work for', 'spaces.h': 'Spaces where people work and welcome guests.', 'spaces.note': 'Photos on this site are illustrative.',
      'sp.1.h': 'Offices', 'sp.1.p': 'Desks, floors, bins and plants.', 'sp.1.alt': 'A bright office with a large table, black chairs and plants',
      'sp.2.h': 'Shops', 'sp.2.p': 'The sales floor and the shop window.', 'sp.2.alt': 'A clothing shop with rails and a wooden floor',
      'sp.3.h': 'Practices', 'sp.3.p': 'Floors, restrooms and surfaces.', 'sp.3.alt': 'A dental practice with an orange chair',
      'sp.4.h': 'Entrances and hallways', 'sp.4.p': 'The first thing your guests and residents see.', 'sp.4.alt': 'A spacious office building entrance with white seating and plants',
      'sp.5.h': 'Office kitchens', 'sp.5.p': 'Worktops, sink and floor.', 'sp.5.alt': 'An office kitchen with dark cabinets',
      'sp.6.h': 'Meeting rooms', 'sp.6.p': 'Table, chairs and glass.', 'sp.6.alt': 'A meeting room with brown chairs around a round table',
      'ledger.kicker': '02 · What we clean', 'ledger.h': 'On the list. And done.',
      'ledger.lede': 'Before the first visit we agree exactly what gets cleaned. The list goes into the quote or contract.',
      tabsLabel: 'Type of space', 'ledger.tab1': 'Office', 'ledger.tab2': 'Building',
      'l.o1': 'Dusting office equipment and electronics', 'l.o2': 'Cleaning restrooms', 'l.o3': 'Washing windows',
      'l.o4': 'Emptying bins', 'l.o5': 'Watering plants', 'l.o6': 'Vacuuming carpets', 'l.o7': 'Wiping hard surfaces',
      'l.o8': 'Kitchen upkeep', 'l.o9': 'Washing stairs',
      'l.b1': 'Washing stairs and hallways', 'l.b2': 'Cleaning handrails', 'l.b3': 'Cleaning the lift',
      'l.b4': 'Cleaning shared rooms', 'l.b5': 'Washing windows and glass', 'l.b6': 'Vacuuming carpets',
      'l.b7': 'Emptying bins of flyers and ads',
      'ledger.foot': 'We adapt the list to your space.',
      'glass.kicker': 'Clear terms', 'glass.h': 'Clean accounts, long friendship.',
      'glass.sub': 'An old Croatian saying. We take it literally.',
      'glass.alt': 'View over the rooftops of Zagreb and the cathedral towers',
      'glass.hold': 'Hold to clear', 'glass.help': 'Press and hold, or', 'glass.skip': 'show it now', 'glass.done': 'Clear.',
      'glass.p1': 'First we come and see the space.', 'glass.p2': 'Then a quote, in black and white.',
      'glass.p3': 'Times written into the quote or contract.',
      'process.kicker': '03 · How we work', 'process.h': 'Four steps to a clean space.',
      'process.lede': 'No guessing and no surprises. Everything we agree is on paper.',
      'step.1.h': 'Inquiry', 'step.1.p': 'Call, WhatsApp or use the form.',
      'step.2.h': 'Visit', 'step.2.p': 'We come over and walk through the space with you. Free, with no obligation.',
      'step.3.h': 'Quote or contract', 'step.3.p': 'Price, task list and times, in black and white.',
      'step.4.h': 'Cleaning', 'step.4.p': 'On the agreed days, with our own equipment and approved products.',
      'jobs.kicker': '04 · We’re hiring', 'jobs.h': 'Join our team.',
      'jobs.p': 'We’re looking for motivated, reliable people to clean in Zagreb. This position is open now:',
      'jobs.cta': 'Message us on WhatsApp',
      'job.tag': 'Start: immediately', 'job.h': 'Office cleaner (all genders)',
      'job.where': 'Location', 'job.whereV': 'Zagreb, Gajnice', 'job.time': 'Hours', 'job.timeV': 'Full-time, afternoon shift',
      'job.week': 'Monday to Friday', 'job.sat': 'Saturday', 'job.offer': 'We offer',
      'job.o1': 'Regular, reliable pay', 'job.o2': 'Paid travel to work', 'job.o3': 'An orderly workplace',
      'job.o4': 'Fair and professional treatment of employees',
      'job.note': 'Accommodation is not provided. You can also apply if this position doesn’t suit you: we’ll get in touch when another one opens.',
      'jf.h': 'Apply for a job', 'jf.phone': 'Phone number', 'jf.email': 'Email (if you have one)',
      'jf.time': 'Which hours are you looking for?', 'jf.full': 'Full-time', 'jf.part': 'Part-time', 'jf.any': 'Either',
      'jf.exp': 'Cleaning experience so far', 'jf.pick': 'Choose', 'jf.exp0': 'No experience', 'jf.exp1': 'Up to a year',
      'jf.exp2': '1 to 3 years', 'jf.exp3': 'More than 3 years', 'jf.msg': 'Where have you worked, and when can you start?',
      'jf.consent': 'I agree that Alimi may contact me about work.', 'jf.send': 'Send application',
      'jf.ok': 'Thank you for applying. We’ll get back to you.', 'jf.errEmail': 'Check the email address or leave the field empty.',
      'jf.errTime': 'Please choose your hours.', 'jf.errExp': 'Please choose your experience.',
      'faq.kicker': '05 · Questions', 'faq.h': 'What people ask us most.',
      'faq.q1': 'How is the price set?',
      'faq.a1': 'Per hour or per visit, depending on the size of the space and how often we clean. The visit and the quote are free, with no obligation.',
      'faq.q2': 'Are you insured?', 'faq.a2': 'Yes. We carry liability insurance for the work we do.',
      'faq.q3': 'What products do you use?', 'faq.a3': 'We bring all the equipment and professional, proven cleaning products that hold every required approval.',
      'faq.q4': 'When do you come?', 'faq.a4': 'At the times we agree with you. They go into the quote or contract.',
      'faq.q5': 'Do you work for residential buildings?',
      'faq.a5': 'Yes. Stairwells, hallways, handrails, lift, shared rooms and glass. We arrange it with the residents’ representative or the building manager.',
      'faq.q6': 'Can you do a one-off clean?', 'faq.a6': 'Yes. We do deep cleaning, one-off cleans and cleaning after building work and renovations.',
      'faq.q7': 'Do you issue invoices?', 'faq.a7': 'Yes. We work only with an issued invoice.',
      'faq.q8': 'Do you clean homes?', 'faq.a8': 'No. We clean business premises, and the stairwells and shared areas of buildings.',
      'faq.q9': 'What should I send to get a quote?', 'faq.a9': 'The type of space, the address or neighbourhood, the approximate size and how often you want cleaning. If you’re not sure about something, just call: we’ll come and see the space.',
      'quote.kicker': 'Quote', 'quote.h': 'Tell us about the space. We’ll come and see it.',
      'quote.free': 'The visit and the quote are free, with no obligation.',
      'contact.mobile': 'Mobile and WhatsApp', 'contact.email': 'Email', 'contact.address': 'Address',
      'quote.wa': 'Message us on WhatsApp',
      'form.errTitle': 'Please check the marked fields:', 'form.name': 'Full name', 'form.org': 'Company or building',
      'form.phone': 'Phone', 'form.email': 'Email', 'form.service': 'Service', 'form.other': 'Something else',
      'form.address': 'Address or neighbourhood', 'form.msg': 'Message',
      'form.msgPh': 'E.g. three times a week after 5 pm, two floors and a kitchen.',
      'form.area': 'Size in m² (roughly)', 'form.freq': 'How often?', 'form.freq0': 'Not sure, please suggest', 'form.freq1': 'One-off',
      'form.consent': 'I agree that Alimi may contact me about this request.', 'form.privacy': 'How we handle your data', 'form.send': 'Send request',
      'form.errName': 'Please enter your name.', 'form.errPhone': 'Please enter a phone number we can call.',
      'form.errEmail': 'Please enter a valid email address, for example name@company.hr.',
      'form.errConsent': 'Please tick the box so we can contact you.',
      'form.sending': 'Sending…', 'form.ok': 'Thank you. Your request is sent, we’ll get back to you.',
      'form.bad': 'The request didn’t go through. Please try again, or call 099 406 3752.',
      'form.wait': 'Your request was just sent. Please wait half a minute before sending another.',
      'form.subject': 'Website request',
      'footer.tag': 'Clean space. Better feeling.', 'footer.privacy': 'Privacy notice', 'footer.site': 'Site', 'footer.follow': 'Follow us', 'footer.top': 'Back to top',
      footerNav: 'Footer', barLabel: 'Quick contact', 'bar.call': 'Call', 'bar.quote': 'Quote',
      'floor.label': 'Floor', 'floor.ground': 'Ground', 'floor.groundShort': 'G',
      'wa.quote': 'Hello, I’d like a quote for cleaning.', 'wa.job': 'Hello, I’m interested in a job at Alimi.'
    }
  };
  // Each language has its own page (/ and /en/). On the Croatian page the HTML is the single source for HR text.
  let lang = root.lang === 'en' ? 'en' : 'hr';
  if (lang === 'hr') {
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in STR.hr)) STR.hr[k] = el.textContent.trim(); });
    $$('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(pair => {
      const [attr, k] = pair.split(':'); if (!(k in STR.hr)) STR.hr[k] = el.getAttribute(attr);
    }));
  }
  const t = (k, vars) => {
    let s = (STR[lang] && STR[lang][k]) ?? STR.hr[k] ?? k;
    if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]);
    return s;
  };

  /* ------------------------------------------------------------------ text splitting (hero bands) */
  function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  function hash(str) { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; }

  function splitBand(band) {
    const fx = band.dataset.fx;
    const host = fx === 'rise' ? $('.settle-h', band) : band;
    const src = $('.sr-only', host);
    const text = src.textContent.trim();
    $$('.vis', host).forEach(n => n.remove());
    band.classList.add('fx-' + fx);
    const r = rng(hash(text));
    // Each sentence sits on its own line.
    const sentences = text.split(/(?<=[.!?])\s+/);
    const lineOf = s => { const l = document.createElement('span'); l.className = 'line'; l.textContent = s; return l; };
    if (fx === 'blur') {
      const stack = document.createElement('span');
      stack.className = 'vis stack'; stack.setAttribute('aria-hidden', 'true');
      const soft = document.createElement('span'); soft.className = 'soft';
      const sharp = document.createElement('span'); sharp.className = 'sharp';
      sentences.forEach(s => { soft.append(lineOf(s)); sharp.append(lineOf(s)); });
      stack.append(soft, sharp); src.after(stack); return;
    }
    const vis = document.createElement('span');
    vis.className = 'vis'; vis.setAttribute('aria-hidden', 'true');
    const wordCount = text.split(/\s+/).length;
    const total = text.replace(/\s/g, '').length;
    const spread = parseFloat(band.dataset.spread || '0.5');
    let ci = 0, wi = 0;
    sentences.forEach(sentence => {
      const line = document.createElement('span'); line.className = 'line';
      const words = sentence.split(/\s+/);
      words.forEach((w, i) => {
        const ws = document.createElement('span'); ws.className = 'w';
        if (fx === 'snap') {
          for (const ch of w) {
            const c = document.createElement('span'); c.className = 'c'; c.textContent = ch;
            c.style.setProperty('--th', (ci / total * spread + r() * 0.06).toFixed(3));
            c.style.setProperty('--jx', ((r() < 0.5 ? -1 : 1) * (10 + r() * 26)).toFixed(1) + 'px');
            ws.append(c); ci++;
          }
        } else {
          ws.textContent = w;
          ws.style.setProperty('--th', (wi / wordCount * (fx === 'rise' ? 0.42 : 0.5) + r() * 0.04).toFixed(3));
        }
        wi++;
        line.append(ws);
        if (i < words.length - 1) line.append(' ');
      });
      vis.append(line);
    });
    src.after(vis);
  }

  /* ------------------------------------------------------------------ language */
  function applyLang() {
    $$('.band').forEach(splitBand);
    bandsReset();
    $$('a[href^="https://wa.me/"]').forEach(a => {
      const key = a.id === 'jobs-wa' ? 'wa.job' : 'wa.quote';
      a.href = 'https://wa.me/385994063752?text=' + encodeURIComponent(t(key));
    });
    if (glassDone) $('.hold-label').textContent = t('glass.done');
    lastFloor = '';
    updateFloor(shown, true);
  }

  /* ------------------------------------------------------------------ hero: scroll-scrubbed climb */
  // Who gets the composed still instead of the moving hero: phones held sideways (no room) and reduced motion.
  const GATES = [
    '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
    '(prefers-reduced-motion: reduce)'
  ];
  // Data saver or a very slow connection also gets the still; the class lets the stylesheet follow.
  const conn = navigator.connection;
  const lowData = !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')));
  const phone = matchMedia('(max-width: 720px)').matches;
  const HERO = phone
    ? { video: CONFIG.VIDEO_M_URL, bytes: CONFIG.VIDEO_M_BYTES, poster: CONFIG.POSTER_M_URL }
    : { video: CONFIG.VIDEO_URL, bytes: CONFIG.VIDEO_BYTES, poster: CONFIG.POSTER_URL };
  const hero = $('#top');
  const stage = $('#stage');
  const video = $('#hero-video');
  const posterEl = $('#poster');
  const floorLabel = $('#floor-label');
  const floorNum = $('#floor-num');
  const bands = $$('.band', stage).map(el => ({
    el, a: +el.dataset.a, b: +el.dataset.b, ramp: el.dataset.ramp ? +el.dataset.ramp : 0.05, op: -1, k: -1
  }));
  const EDGE = 0.035;           // opacity ramp in progress units (about 16vh of scroll)

  let heroTop = 0, heroRange = 1;
  let target = 0, shown = 0, rafId = null, lastTick = 0;
  let heroOnScreen = true, scrubOn = false, heroInit = false;
  let loadK = 0, loadRampDone = false;
  let seekBusy = false, pendingTime = null;
  let lastFloor = '', lastFloorAt = 0, scrolledFlag = false;

  function measureHero() {
    const r = hero.getBoundingClientRect();
    heroTop = r.top + scrollY;
    heroRange = Math.max(1, hero.offsetHeight - innerHeight);
  }
  const heroProgress = () => clamp((scrollY - heroTop) / heroRange, 0, 1);

  function bandsReset() { bands.forEach(B => { B.op = -1; B.k = -1; }); if (scrubOn) updateCaptions(shown); }

  function updateCaptions(p) {
    for (let i = 0; i < bands.length; i++) {
      const B = bands[i];
      const first = B.a === 0, last = B.b === 1;
      let op = (first ? 1 : smoothstep(p, B.a, B.a + EDGE)) * (last ? 1 : 1 - smoothstep(p, B.b - EDGE, B.b));
      let k = clamp((p - B.a) / B.ramp, 0, 1);
      if (first) k = Math.max(k, loadK);
      op = Math.round(op * 1000) / 1000;
      k = Math.round(k * 125) / 125;
      if (op !== B.op) {
        B.el.style.opacity = op;
        B.el.classList.toggle('live', op > 0.5);
        B.op = op;
      }
      if (k !== B.k) { B.el.style.setProperty('--k', k); B.k = k; }
    }
  }

  function updateFloor(p, force) {
    const now = performance.now();
    if (!force && now - lastFloorAt < 100) return;
    lastFloorAt = now;
    const floors = ['P', '1', '2', '3', '4'];
    const idx = Math.min(floors.length - 1, Math.floor(p * floors.length * 0.999 + 0.0001));
    const ground = idx === 0;
    const label = ground ? t('floor.ground') : t('floor.label');
    const num = ground ? t('floor.groundShort') : floors[idx];
    const key = label + num;
    if (key === lastFloor) return;
    lastFloor = key;
    floorLabel.textContent = label;
    floorNum.textContent = num;
  }

  function requestSeek(time) {
    if (!video.duration || !isFinite(video.duration)) return;
    if (seekBusy) { pendingTime = time; return; }
    seekBusy = true;
    video.currentTime = time;
  }
  video.addEventListener('seeked', () => {
    seekBusy = false;
    if (pendingTime !== null) { const tm = pendingTime; pendingTime = null; requestSeek(tm); }
  });
  video.addEventListener('error', () => { seekBusy = false; pendingTime = null; failVideo(); });

  function tick(now) {
    const dt = Math.min(100, now - (lastTick || now));
    lastTick = now;
    const k = 0.14;
    shown += (target - shown) * (1 - Math.pow(1 - k, dt / 16.667));
    if (Math.abs(target - shown) < 0.0005) { shown = target; rafId = null; lastTick = 0; }
    else rafId = requestAnimationFrame(tick);
    if (video.duration) requestSeek(shown * (video.duration - 0.04));
    updateCaptions(shown);
    updateFloor(shown, rafId === null);
  }

  function onScroll() {
    target = heroProgress();
    const sc = target > 0.02;
    if (sc !== scrolledFlag) { scrolledFlag = sc; stage.classList.toggle('scrolled', sc); }
    if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
  }

  function runLoadRamp() {
    if (loadRampDone) return;
    loadRampDone = true;
    const t0 = performance.now() + 250;
    const step = now => {
      loadK = easeOut(clamp((now - t0) / 1500, 0, 1));
      if (scrubOn) updateCaptions(shown);
      if (loadK < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initHeroOnce() {
    if (heroInit) return;
    heroInit = true;
    posterEl.style.backgroundImage = "url('" + HERO.poster + "')";
    let started = false;
    const start = () => { if (started) return; started = true; loadHeroBlob().catch(failVideo); };
    const img = new Image();
    img.onload = start; img.onerror = start;
    img.src = HERO.poster;
    setTimeout(start, 4000);
  }

  async function loadHeroBlob() {
    const ring = $('.ring-fill');
    const ctrl = new AbortController();
    let watchdog = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(HERO.video, { priority: 'low', signal: ctrl.signal });
    if (!res.ok || !res.body) throw new Error('video ' + res.status);
    const total = Number(res.headers.get('Content-Length')) || HERO.bytes;
    const reader = res.body.getReader();
    const chunks = [];
    let got = 0, lastRing = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      clearTimeout(watchdog);
      watchdog = setTimeout(() => ctrl.abort(), 20000);
      chunks.push(value);
      got += value.length;
      const frac = Math.min(1, got / total);
      const now = performance.now();
      if (now - lastRing > 100 || frac === 1) { lastRing = now; ring.style.setProperty('--ld', Math.round(126 * (1 - frac))); }
    }
    clearTimeout(watchdog);
    ring.style.setProperty('--ld', 0);
    video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
    video.preload = 'auto';
    let shownReady = false;
    const ready = () => {
      if (shownReady || !video.duration) return;
      shownReady = true;
      requestSeek(heroProgress() * (video.duration - 0.04));
      stage.classList.add('video-ready');
    };
    video.addEventListener('loadeddata', ready, { once: true });
    video.load();
    // iOS only decodes frames once playback has started: start muted and pause straight away.
    const p = video.play();
    if (p && p.then) p.then(() => { video.pause(); ready(); }).catch(() => { /* low power mode: the poster stays, captions still work */ });
  }

  function failVideo() {
    if (stage.classList.contains('video-ready')) return;
    stage.classList.add('video-failed');
  }

  function enableScrub() {
    if (scrubOn) return;
    scrubOn = true;
    measureHero();
    initHeroOnce();
    stage.classList.add('armed');
    addEventListener('scroll', onScroll, { passive: true });
    bands.forEach(B => { B.op = -1; B.k = -1; });
    unpinFinalStates();
    shown = target = heroProgress();
    updateCaptions(shown);
    updateFloor(shown, true);
    runLoadRamp();
    onScroll();
  }

  function disableScrub() {
    if (!scrubOn) return;
    scrubOn = false;
    removeEventListener('scroll', onScroll);
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; lastTick = 0; }
    stage.classList.remove('armed');
    bands.forEach(B => { B.el.style.removeProperty('opacity'); B.el.style.removeProperty('--k'); B.el.classList.remove('live'); B.op = -1; B.k = -1; });
  }

  function applyHeroMode() {
    const gates = FORCE_MOTION ? GATES.slice(0, 1) : GATES;
    root.classList.toggle('static-hero', lowData);
    if (lowData || gates.some(q => matchMedia(q).matches)) disableScrub();
    else enableScrub();
  }
  const MQLS = GATES.map(q => matchMedia(q));
  MQLS.forEach(m => m.addEventListener('change', applyHeroMode));

  new IntersectionObserver(([e]) => {
    heroOnScreen = e.isIntersecting;
    if (heroOnScreen && scrubOn) onScroll();
  }).observe(hero);

  addEventListener('resize', () => { if (scrubOn) { measureHero(); onScroll(); } }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (scrubOn) measureHero(); }).observe(document.body);

  // Keyboard users tabbing into the settled call to action: bring the page to the settle so the link is visible.
  stage.addEventListener('focusin', e => {
    if (!scrubOn || !e.target.closest('.settle')) return;
    const endY = heroTop + heroRange;
    if (scrollY < endY - 4) scrollTo({ top: endY, behavior: 'instant' });
  });

  /* ------------------------------------------------------------------ reveals, live sections, paused tabs */
  $$('.rv-group').forEach(g => $$('.rv', g).forEach((el, i) => el.style.setProperty('--i', i)));
  const revealIO = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      el.classList.add('in');
      revealIO.unobserve(el);
      const i = +(el.style.getPropertyValue('--i') || 0);
      setTimeout(() => el.classList.add('settled'), 1100 + i * 90);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  $$('.rv, #steps').forEach(el => revealIO.observe(el));

  const liveIO = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('live', e.isIntersecting);
  });
  $$('.services, .jobs').forEach(el => liveIO.observe(el));

  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  /* ------------------------------------------------------------------ nav: active section, menu, action bar */
  const navLinks = $$('.nav-links a');
  const navIO = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach(a => {
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'usluge', 'popis', 'staklo', 'proces', 'posao', 'pitanja', 'ponuda']
    .forEach(id => navIO.observe(document.getElementById(id)));

  const menu = $('#menu');
  const openBtn = $('#menu-open');
  const closeBtn = $('#menu-close');
  const bar = $('.actionbar');
  let menuOpen = false;
  function openMenu() {
    menuOpen = true;
    menu.hidden = false;
    void menu.offsetWidth;
    menu.classList.add('open');
    openBtn.setAttribute('aria-expanded', 'true');
    root.style.overflow = 'hidden';
    bar && bar.classList.add('away');
    $('nav a', menu).focus();
  }
  function closeMenu(returnFocus) {
    if (!menuOpen) return;
    menuOpen = false;
    menu.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    root.style.overflow = '';
    bar && bar.classList.toggle('away', quoteVisible);
    setTimeout(() => { if (!menuOpen) menu.hidden = true; }, 380);
    if (returnFocus) openBtn.focus();
  }
  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu(true));
  menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(false); });
  document.addEventListener('keydown', e => {
    if (!menuOpen) return;
    if (e.key === 'Escape') { closeMenu(true); return; }
    if (e.key === 'Tab') {
      const f = $$('a, button', menu).filter(n => n.offsetParent !== null);
      const firstEl = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    }
  });

  let quoteVisible = false;
  new IntersectionObserver(([e]) => {
    quoteVisible = e.isIntersecting;
    if (bar && !menuOpen) bar.classList.toggle('away', quoteVisible);
    if (e.isIntersecting) $('.quote').classList.add('near');
  }, { rootMargin: '0px 0px -20% 0px' }).observe($('#ponuda'));
  new IntersectionObserver(([e]) => { if (e.isIntersecting) $('.quote').classList.add('near'); }, { rootMargin: '600px 0px' }).observe($('#ponuda'));

  // Language links go to the other page; carry the current section along.
  $$('a[hreflang]').forEach(a => a.addEventListener('click', () => {
    if (location.hash) a.href = a.href.split('#')[0] + location.hash;
  }));

  /* ------------------------------------------------------------------ ledger (signature): rows tick themselves */
  const ledgerIO = new IntersectionObserver(entries => {
    const hits = entries.filter(e => e.isIntersecting).map(e => e.target);
    hits.forEach((li, i) => { ledgerIO.unobserve(li); setTimeout(() => li.classList.add('done'), i * 140); });
  }, { rootMargin: '0px 0px -28% 0px', threshold: 0.6 });
  $$('.ledger-list li').forEach(li => ledgerIO.observe(li));

  const tabs = $$('.tabs [role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(tb => {
      const on = tb === tab;
      tb.setAttribute('aria-selected', String(on));
      tb.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(tb.getAttribute('aria-controls'));
      panel.hidden = !on;
      if (on) {
        const rows = $$('li', panel);
        if (reduced() || root.classList.contains('pinned')) rows.forEach(li => li.classList.add('done'));
        else {
          rows.forEach(li => { li.classList.remove('done'); ledgerIO.unobserve(li); });
          requestAnimationFrame(() => rows.forEach(li => ledgerIO.observe(li)));
        }
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', e => {
      let n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ------------------------------------------------------------------ the glass moment: press and hold to clear */
  const glass = $('#glass');
  const holdBtn = $('#hold');
  let gp = 0, holding = false, gRaf = null, gLast = 0, glassDone = false;
  const FILL_MS = 1700;
  function gTick(now) {
    const dt = Math.min(64, now - (gLast || now));
    gLast = now;
    if (holding) gp = Math.min(1, gp + dt / FILL_MS);
    else gp += (0 - gp) * (1 - Math.pow(1 - 0.07, dt / 16.667));
    glass.style.setProperty('--p', gp.toFixed(4));
    if (gp >= 1) { completeGlass(); return; }
    if (holding || gp > 0.001) gRaf = requestAnimationFrame(gTick);
    else { gp = 0; glass.style.setProperty('--p', 0); gRaf = null; gLast = 0; }
  }
  function startHold() {
    if (glassDone) return;
    holding = true;
    holdBtn.classList.add('pressing');
    if (!gRaf) { gLast = 0; gRaf = requestAnimationFrame(gTick); }
  }
  function endHold() {
    if (!holding) return;
    holding = false;
    holdBtn.classList.remove('pressing');
    if (!gRaf && !glassDone) gRaf = requestAnimationFrame(gTick);
  }
  function completeGlass() {
    const hadFocus = glass.contains(document.activeElement);
    glassDone = true; holding = false; gp = 1;
    if (gRaf) { cancelAnimationFrame(gRaf); gRaf = null; }
    glass.style.setProperty('--p', 1);
    glass.style.setProperty('--done', 1);
    glass.classList.add('done');
    holdBtn.classList.remove('pressing');
    $('.hold-label').textContent = t('glass.done');
    holdBtn.setAttribute('aria-disabled', 'true');
    if (hadFocus) $('#promises').focus({ preventScroll: true });
  }
  holdBtn.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    try { holdBtn.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
    startHold();
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => holdBtn.addEventListener(ev, endHold));
  holdBtn.addEventListener('keydown', e => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); startHold(); }
  });
  holdBtn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); endHold(); } });
  holdBtn.addEventListener('contextmenu', e => e.preventDefault());
  holdBtn.addEventListener('click', e => e.preventDefault());
  holdBtn.addEventListener('blur', endHold);
  $('#hold-skip').addEventListener('click', completeGlass);

  /* ------------------------------------------------------------------ reduced motion: pin and unpin final states */
  function pinToFinalStates() {
    root.classList.add('pinned');
    $$('.ledger-list li').forEach(li => li.classList.add('done'));
    $$('.rv, #steps').forEach(el => el.classList.add('in', 'settled'));
    if (!glassDone) completeGlass();
    if (gRaf) { cancelAnimationFrame(gRaf); gRaf = null; }
  }
  function unpinFinalStates() { root.classList.remove('pinned'); }
  RM.addEventListener('change', e => {
    if (FORCE_MOTION) return;
    if (e.matches) pinToFinalStates();
    else { unpinFinalStates(); applyHeroMode(); }
  });

  /* ------------------------------------------------------------------ forms (quote request, job application) */
  // One handler for both forms: checks the fields, cleans the values, sends through Web3Forms.
  function wireForm({ el: f, fields, okKey, sendKey, compose }) {
    let lastSentAt = 0;
    const summary = $('.err-summary', f);
    const list = $('ul', summary);
    const status = $('.form-status', f);
    const submit = $('.f-submit', f);
    const errOf = el => document.getElementById(el.id + '-err');
    const group = el => el.type === 'radio' ? $$('input[name="' + el.name + '"]', f) : [el];
    function check(key, show) {
      const F = fields[key];
      const good = F.ok(F.el.value, F.el);
      const box = F.el.closest('.field');
      if (show || box.classList.contains('invalid')) {
        box.classList.toggle('invalid', !good);
        group(F.el).forEach(n => n.setAttribute('aria-invalid', String(!good)));
        errOf(F.el).textContent = good ? '' : t(errOf(F.el).dataset.msg);
      }
      return good;
    }
    Object.keys(fields).forEach(key => {
      const el = fields[key].el;
      const toggles = el.type === 'checkbox' || el.type === 'radio' || el.tagName === 'SELECT';
      group(el).forEach(n => {
        if (el.type !== 'radio') n.addEventListener('blur', () => { if (el.value || el.type === 'checkbox') check(key, true); });
        n.addEventListener(toggles ? 'change' : 'input', () => check(key, false));
      });
    });

    function buildSummary() {
      list.textContent = '';
      Object.keys(fields).forEach(key => {
        const el = fields[key].el;
        if (!el.closest('.field').classList.contains('invalid')) return;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + el.id;
        a.textContent = t(errOf(el).dataset.msg);
        a.addEventListener('click', e => { e.preventDefault(); el.focus(); });
        li.append(a); list.append(li);
      });
    }
    function setStatus(kind, msg) {
      status.className = 'form-status' + (kind ? ' ' + kind : '');
      status.textContent = msg || '';
    }

    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (submit.classList.contains('loading')) return;
      setStatus('', '');
      const bad = Object.keys(fields).filter(key => !check(key, true));
      if (bad.length) {
        buildSummary();
        summary.hidden = false;
        summary.focus();
        return;
      }
      summary.hidden = true;
      // One message per 30 seconds from each form, so a stuck button or a script can't flood the inbox.
      const now = Date.now();
      if (now - lastSentAt < CONFIG.RESEND_WAIT_MS) { setStatus('bad', t('form.wait')); return; }
      // Clean every value: drop control characters, trim, and cap the length the field allows.
      const data = {};
      new FormData(f).forEach((v, k) => {
        const el = f.elements[k];
        const max = el && el.maxLength > 0 ? el.maxLength : 200;
        data[k] = String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
      });
      if (data.botcheck) { setStatus('ok', t(okKey)); f.reset(); return; }
      lastSentAt = now;
      const { subject, body } = compose(data);

      submit.classList.add('loading');
      submit.setAttribute('aria-busy', 'true');
      $('.btn-label', submit).textContent = t('form.sending');
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: CONFIG.FORM_KEY, subject, from_name: 'alimi.hr', ...body, language: lang }),
          signal: ctrl.signal
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success !== true) throw new Error('send failed');
        setStatus('ok', t(okKey));
        f.reset();
      } catch (err) {
        lastSentAt = 0;
        setStatus('bad', t('form.bad'));
      } finally {
        clearTimeout(timer);
        submit.classList.remove('loading');
        submit.removeAttribute('aria-busy');
        $('.btn-label', submit).textContent = t(sendKey);
      }
    });
  }
  const isName = v => v.trim().length >= 2;
  const isPhone = v => (v.match(/\d/g) || []).length >= 6;
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const picked = sel => sel.selectedOptions[0].textContent;

  wireForm({
    el: $('#quote-form'), okKey: 'form.ok', sendKey: 'form.send',
    fields: {
      name:    { el: $('#f-name'),    ok: isName },
      phone:   { el: $('#f-phone'),   ok: isPhone },
      email:   { el: $('#f-email'),   ok: isEmail },
      consent: { el: $('#f-consent'), ok: (v, el) => el.checked }
    },
    compose: d => {
      const service = picked($('#f-service'));
      const frequency = picked($('#f-freq'));
      return {
        subject: t('form.subject') + ': ' + service + ' | ' + d.name,
        body: { name: d.name, email: d.email, phone: d.phone, organization: d.organization, service, area: d.area ? d.area.replace(/\s*m[²2]$/i, '') + ' m²' : '', frequency, address: d.address, message: d.message }
      };
    }
  });

  // Job applications arrive with Croatian labels in both languages, because the office reads them.
  const WORKTIME = { full: 'puno radno vrijeme', part: 'nepuno radno vrijeme', any: 'svejedno' };
  const EXPERIENCE = { none: 'nema iskustva', lt1: 'do godinu dana', '1-3': 'od 1 do 3 godine', gt3: 'više od 3 godine' };
  wireForm({
    el: $('#job-form'), okKey: 'jf.ok', sendKey: 'jf.send',
    fields: {
      name:       { el: $('#j-name'),    ok: isName },
      phone:      { el: $('#j-phone'),   ok: isPhone },
      email:      { el: $('#j-email'),   ok: v => !v.trim() || isEmail(v) },
      worktime:   { el: $('#j-time'),    ok: () => !!$('#job-form input[name="worktime"]:checked') },
      experience: { el: $('#j-exp'),     ok: v => v !== '' },
      consent:    { el: $('#j-consent'), ok: (v, el) => el.checked }
    },
    compose: d => {
      const body = { 'Ime i prezime': d.name, Telefon: d.phone, 'Radno vrijeme': WORKTIME[d.worktime], Iskustvo: EXPERIENCE[d.experience], Poruka: d.message || '-' };
      if (d.email) body.email = d.email;
      return { subject: 'Prijava za posao: ' + d.name + ', ' + WORKTIME[d.worktime], body };
    }
  });

  // "Request a quote" on a service card picks that service in the form.
  $$('[data-service]').forEach(a => a.addEventListener('click', () => {
    $('#f-service').value = a.dataset.service;
    setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduced() ? 0 : 700);
  }));

  /* ------------------------------------------------------------------ boot */
  applyLang();
  applyHeroMode();
  if (reduced()) pinToFinalStates();
})();
