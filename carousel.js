(() => {
 const banner = document.querySelector('.front');
 const slides = [...banner.querySelectorAll('.hero-slide')];
 const controls = banner.querySelector('.hero-controls');
 const play = controls.querySelector('.hero-toggle');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const search = banner.querySelector('form');
 let current = 0, timer, visible = false, paused = reduced.matches, touch;
 const dots = slides.map((slide, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'hero-dot';
  dot.setAttribute('aria-label', '第 ' + (i + 1) + ' 张，' + slide.alt);
  dot.addEventListener('click', () => show(i));
  controls.insertBefore(dot, play);
  return dot;
 });
 function schedule() {
  clearTimeout(timer);
  if (visible && !paused && !document.hidden && !touch && !search.matches(':focus-within')) {
   timer = setTimeout(() => show(current + 1), 5000);
  }
 }
 function show(index) {
  const next = (index + slides.length) % slides.length;
  if (next === current) return schedule();
  const backwards = index < current;
  current = next;
  slides.forEach((slide, i) => {
   const active = i === current;
   slide.classList.toggle('is-current', active);
   slide.setAttribute('aria-hidden', !active);
   dots[i].setAttribute('aria-pressed', active);
  });
  const slide = slides[current];
  if (!reduced.matches && slide.animate) {
   slide.getAnimations().filter(a => a.id === 'slide-in').forEach(a => a.cancel());
   slide.animate([{ transform: backwards ? 'translateX(-4%) scale(1.1)' : 'translateX(7%)' }, { transform: 'none' }],
    { id:'slide-in', duration:850, easing:'cubic-bezier(.22,.65,.3,1)' });
  }
  schedule();
 }
 function setPaused(value) {
  paused = value;
  play.classList.toggle('paused', paused);
  play.title = paused ? '播放轮播' : '暂停轮播';
  play.setAttribute('aria-label', play.title);
  schedule();
 }
 play.addEventListener('click', () => setPaused(!paused));
 reduced.addEventListener('change', () => setPaused(reduced.matches));
 controls.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  show(current + (e.key === 'ArrowRight' ? 1 : -1));
  dots[current].focus({preventScroll:true});
 });
 banner.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 && !e.target.closest('form,button') ? e.touches[0] : null;
  schedule();
 }, {passive:true});
 banner.addEventListener('touchend', e => {
  const start = touch;
  touch = null;
  if (!start) return;
  const end = e.changedTouches[0];
  const dx = end.clientX - start.clientX, dy = end.clientY - start.clientY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) show(current + (dx < 0 ? 1 : -1));
  else schedule();
 }, {passive:true});
 banner.addEventListener('touchcancel', () => { touch = null; schedule(); }, {passive:true});
 search.addEventListener('focusin', schedule);
 search.addEventListener('focusout', () => queueMicrotask(schedule));
 document.addEventListener('visibilitychange', schedule);
 new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
 }).observe(banner);
 dots[0].setAttribute('aria-pressed', 'true');
 setPaused(paused);
 controls.hidden = false;
})();
