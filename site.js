/* Britt's Resto: shared by every page. Load before the page's own script. */

/* One place for the business details and hours. Change them here. */
const BRAND = {
  name: "Britt's Resto",
  address: 'Malaria Rd, Barangay 185, Caloocan City',
  phone: '0917 555 2022',
  openHour: 10,   // 10:00 AM
  closeHour: 22,  // 10:00 PM
  tz: 'Asia/Manila',
  hourLabel(h) { return (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM'); },
  minutesNow(d = new Date()) {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: this.tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
    return (+p.find(x => x.type === 'hour').value % 24) * 60 + +p.find(x => x.type === 'minute').value;
  },
  isOpen(d) { const t = this.minutesNow(d); return t >= this.openHour * 60 && t < this.closeHour * 60; }
};

/* The tray is saved in this browser, so it survives refreshes and moving between pages. */
const BrittsStore = {
  key: 'britts.tray.v1',
  load() {
    try { const s = JSON.parse(localStorage.getItem(this.key)); if (s && Array.isArray(s.items)) return s; } catch (e) { /* storage blocked or empty */ }
    return { items: [], rice: false };
  },
  save(state) { try { localStorage.setItem(this.key, JSON.stringify(state)); } catch (e) { /* ignore */ } },
  clear() { try { localStorage.removeItem(this.key); } catch (e) { /* ignore */ } }
};

document.addEventListener('DOMContentLoaded', () => {
  /* Open now / Closed badge, next to the tray button */
  const trayBtn = document.querySelector('.top .tray-btn');
  if (trayBtn) {
    const badge = document.createElement('span');
    badge.className = 'open-badge';
    badge.setAttribute('role', 'status');
    const paint = () => {
      const open = BRAND.isOpen();
      const text = open ? 'Open now' : 'Closed';
      const note = open ? 'until ' + BRAND.hourLabel(BRAND.closeHour) : 'opens ' + BRAND.hourLabel(BRAND.openHour);
      badge.classList.toggle('is-open', open);
      badge.setAttribute('aria-label', `${text}, ${note}`);
      badge.title = `${text}, ${note}`;
      badge.innerHTML = `<i aria-hidden="true"></i><span class="ob-text">${text}</span> <small>${note}</small>`;
    };
    paint(); setInterval(paint, 60000);
    const box = document.createElement('div');
    box.className = 'top-right';
    trayBtn.before(box);
    box.append(badge, trayBtn);
  }

  /* Back-to-top button */
  const up = document.createElement('button');
  up.className = 'to-top'; up.type = 'button'; up.setAttribute('aria-label', 'Back to top'); up.textContent = '↑';
  up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.append(up);
  addEventListener('scroll', () => up.classList.toggle('show', scrollY > 900), { passive: true });

  /* Floating "View tray" button on phones, hidden while the tray itself is on screen */
  const countEl = document.getElementById('trayCount'), order = document.getElementById('order');
  if (countEl && order) {
    const fab = document.createElement('a');
    fab.className = 'fab'; fab.href = '#order'; fab.hidden = true;
    const sync = () => { const n = +countEl.textContent || 0; fab.hidden = n === 0; fab.innerHTML = `View tray <b>${n}</b>`; };
    new MutationObserver(sync).observe(countEl, { childList: true, characterData: true, subtree: true });
    sync();
    document.body.append(fab);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => fab.classList.toggle('at-tray', e.isIntersecting)).observe(order);
  }
});

/* ---------- Testimonials (sample reviews) shown as a carousel on every page that has #quotes ---------- */
const TESTIMONIALS = [
  { stars: 5, text: "I eat here three times a week between classes. Adobo, rice, and iced tea for ₱89, and I'm full until dinner.", name: 'Bea M.', role: 'Accountancy student' },
  { stars: 5, text: 'The barkada deal is our payday tradition. The sisig is still sizzling when it gets to the table.', name: 'Paolo R.', role: 'Works nearby in Caloocan' },
  { stars: 4, text: 'We reserve the long table every Sunday. The staff know our order before we sit down.', name: 'The Santos family', role: 'Regulars since 2023' },
  { stars: 5, text: 'We ordered the Large pancit bihon bilao for my lola’s birthday. Fifteen of us ate and there was still some left to take home.', name: 'Camille D.', role: 'Birthday bilao order' },
  { stars: 5, text: 'Delivery got to our dorm in under 40 minutes and the rice was still hot. The Budget Meal B is my go-to before exams.', name: 'Jerome T.', role: 'Engineering student' },
  { stars: 4, text: 'The halo-halo is huge for the price. Come early if you want the sisig, because it runs out fast at lunch.', name: 'Aling Rowena', role: 'Weekend regular' },
  { stars: 5, text: 'I booked the function room for our office Christmas lunch. Easy to order, on time, and nobody left hungry.', name: 'Marissa L.', role: 'Office admin' }
];

document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('quotes');
  if (!track) return;
  track.innerHTML = TESTIMONIALS.map(t => `<blockquote><span class="stars" aria-label="${t.stars} out of 5">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</span><p>“${t.text}”</p><footer><b>${t.name}</b>${t.role}</footer></blockquote>`).join('');
  const cards = [...track.children], dots = document.getElementById('quoteDots');
  const prev = document.getElementById('quotePrev'), next = document.getElementById('quoteNext'), pauseBtn = document.getElementById('quotePause');
  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 16;
  const step = () => cards[0].offsetWidth + gap();
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  const pages = () => Math.ceil(cards.length / perView());
  const current = () => Math.min(pages() - 1, Math.round(track.scrollLeft / (step() * perView())));
  const buildDots = () => {
    dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button type="button" aria-label="Go to review group ${i + 1}"></button>`).join('');
    paint();
  };
  const paint = () => [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === current())));
  const goTo = page => track.scrollTo({ left: page * step() * perView(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const move = dir => goTo((current() + dir + pages()) % pages());
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dots.addEventListener('click', e => { const i = [...dots.children].indexOf(e.target.closest('button')); if (i > -1) goTo(i); });
  track.addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true });
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); });
  addEventListener('resize', buildDots);
  buildDots();

  /* Slides on its own every 6 seconds. Stops on hover, focus, touch, or when the visitor presses Pause. */
  let timer = null, userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches, hold = false;
  const sync = () => {
    clearInterval(timer);
    pauseBtn.textContent = userPaused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-label', userPaused ? 'Start automatic sliding' : 'Pause automatic sliding');
    if (!userPaused && !hold) timer = setInterval(() => move(1), 6000);
  };
  pauseBtn.addEventListener('click', () => { userPaused = !userPaused; sync(); });
  const box = track.closest('.carousel');
  ['mouseenter', 'focusin', 'touchstart'].forEach(ev => box.addEventListener(ev, () => { hold = true; sync(); }, { passive: true }));
  ['mouseleave', 'focusout'].forEach(ev => box.addEventListener(ev, () => { hold = false; sync(); }));
  sync();
});
