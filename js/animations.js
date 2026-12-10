export function initAnimations(roles) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const titles = Array.isArray(roles)
    ? roles.filter((role) => typeof role === 'string' && role.trim())
    : [];
  const text = document.getElementById('role-text');
  const stable = document.getElementById('roles-accessible');
  const toggle = document.getElementById('motion-toggle');
  let paused = false;
  let index = 0;
  let interval;
  let transition;
  function stop() {
    clearInterval(interval);
    clearTimeout(transition);
    text.classList.remove('is-changing');
  }
  function sync() {
    stop();
    if (!titles.length) return;
    stable.textContent = titles.join(', ');
    text.textContent = reduced.matches ? titles.join(' / ') : titles[index];
    toggle.hidden = reduced.matches || titles.length < 2;
    toggle.setAttribute('aria-label', paused ? 'Resume title animation' : 'Pause title animation');
    toggle.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
    if (reduced.matches || paused || document.hidden || titles.length < 2) return;
    interval = setInterval(() => {
      text.classList.add('is-changing');
      transition = setTimeout(() => {
        index = (index + 1) % titles.length;
        text.textContent = titles[index];
        text.classList.remove('is-changing');
      }, 180);
    }, 3000);
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          if (!reduced.matches) {
            entry.target.classList.add('reveal-enter');
            entry.target.addEventListener(
              'animationend',
              () => entry.target.classList.remove('reveal-enter'),
              { once: true },
            );
          }
          observer.unobserve(entry.target);
        }
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll('.project-card,.interest-card,.record,.skill-card,.company-layout')
    .forEach((node) => observer.observe(node));
}
