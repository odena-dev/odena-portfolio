import {
  profile,
  interests,
  projects,
  skillGroups,
  company,
  experience,
  education,
  credentials,
  achievements,
  statusLabels,
} from './data.js';
import { initAnimations } from './animations.js';

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
};

function safeUrl(value, asset = false) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value, location.href);
    if (asset)
      return url.origin === location.origin && ['http:', 'https:'].includes(url.protocol)
        ? url.href
        : null;
    if (url.protocol === 'mailto:' && url.pathname.includes('@')) return url.href;
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function link(label, url, className = 'text-link', accessibleLabel = null) {
  const href = safeUrl(url);
  if (!href) return null;
  const node = element('a', className, label);
  node.href = href;
  if (!href.startsWith('mailto:')) {
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
  }
  if (accessibleLabel) node.setAttribute('aria-label', accessibleLabel);
  return node;
}

function image(src, alt, fallback, eager = false) {
  const url = safeUrl(src, true);
  if (!url) return fallback;
  const img = element('img');
  img.src = url;
  img.alt = alt || '';
  img.width = eager ? 600 : 800;
  img.height = eager ? 600 : 552;
  img.loading = eager ? 'eager' : 'lazy';
  img.decoding = 'async';
  if (eager) img.fetchPriority = 'high';
  img.addEventListener('error', () => img.replaceWith(fallback), { once: true });
  return img;
}

// Build replacements off-DOM so a malformed collection leaves its static fallback intact.
function replaceCollection(id, items, render) {
  if (!Array.isArray(items) || !items.length) return;
  try {
    const nodes = items.map((item) => render(item));
    document.getElementById(id).replaceChildren(...nodes);
  } catch (error) {
    console.warn(`Keeping static content for ${id}.`, error);
  }
}

function renderProfile() {
  if (profile.displayName) document.getElementById('hero-name').textContent = profile.displayName;
  if (profile.about) document.getElementById('about-story').textContent = profile.about;
  const frame = document.getElementById('portrait');
  if (safeUrl(profile.portrait, true)) {
    const current = frame.querySelector('img, .portrait-placeholder');
    const fallback = element('div', 'portrait-placeholder');
    fallback.append(element('span', 'portrait-initials', 'oe.'));
    current?.replaceWith(image(profile.portrait, profile.portraitAlt, fallback, true));
    frame.removeAttribute('aria-label');
  }
  document.getElementById('copyright-year').textContent = new Date().getFullYear();
}

function renderInterest(item) {
  const card = element('article', 'card interest-card');
  const symbol = element('span', 'interest-symbol', item.symbol);
  symbol.setAttribute('aria-hidden', 'true');
  card.append(symbol, element('h3', '', item.title), element('p', '', item.description));
  return card;
}

function renderProject(item) {
  if (!item.name) throw new Error('Project name required');
  const card = element('article', 'card project-card');
  const media = element('div', 'project-media');
  const placeholder = element('div', 'project-placeholder');
  placeholder.append(element('strong', '', item.name));
  if (item.imageKind === 'brand') media.classList.add('project-brand', `project-brand-${item.id}`);
  media.append(image(item.image, item.imageAlt || `${item.name} project screenshot`, placeholder));
  const copy = element('div', 'project-copy');
  copy.append(element('span', 'eyebrow', item.purpose), element('h3', '', item.name));
  if (item.description) copy.append(element('p', '', item.description));
  if (statusLabels[item.status])
    copy.append(element('p', 'project-status', statusLabels[item.status]));
  const technologies = Array.isArray(item.technologies)
    ? item.technologies.filter((t) => typeof t === 'string')
    : [];
  if (technologies.length)
    copy.append(
      element(
        'p',
        'stack',
        `${item.stackLabel || 'Technology stack'}: ${technologies.join(' · ')}`,
      ),
    );
  if (item.contribution) copy.append(element('p', '', item.contribution));
  const actions = element('div', 'actions');
  const live = link('Visit website ↗', item.liveUrl, 'text-link', `Visit ${item.name} website`);
  const source = link('View source ↗', item.repositoryUrl, 'text-link', `View ${item.name} source`);
  if (live) actions.append(live);
  if (source) actions.append(source);
  if (actions.children.length) copy.append(actions);
  card.append(media, copy);
  return card;
}

function renderSkill(item) {
  const card = element('article', 'card skill-card');
  const symbol = element('span', 'skill-icon', item.symbol);
  symbol.setAttribute('aria-hidden', 'true');
  const heading = element('h3', '', item.title);
  heading.id = `skill-heading-${item.id}`;
  const detail = element('div', 'skill-detail');
  detail.id = `skill-detail-${item.id}`;
  const technologies = Array.isArray(item.technologies) ? item.technologies : [];
  if (technologies.length) {
    const list = element('ul', 'technology-list');
    for (const tech of technologies) {
      const li = element('li');
      if (safeUrl(tech.logo, true)) {
        const logo = element('img');
        logo.src = safeUrl(tech.logo, true);
        logo.alt = '';
        logo.width = logo.height = 22;
        logo.loading = 'lazy';
        logo.addEventListener('error', () => logo.remove(), { once: true });
        li.append(logo);
      }
      li.append(element('span', '', tech.name));
      list.append(li);
    }
    detail.append(list);
  }
  card.append(symbol, heading, element('p', 'skill-description', item.description), detail);
  return card;
}

function renderRecord(item, headingLevel = 'h4') {
  const card = element(
    'article',
    item.logoLayout === 'wide' ? 'card record record-wide' : 'card record',
  );
  const issuer = item.organization || item.issuer;
  const initials =
    issuer?.includes('AWS') || issuer?.includes('Amazon')
      ? 'AWS'
      : issuer
          ?.split(' ')
          .map((word) => word[0])
          .slice(0, 2)
          .join('') || '—';
  const mark = element(
    'span',
    item.logoLayout === 'wide' ? 'record-mark record-mark-wide' : 'record-mark',
  );
  mark.setAttribute('aria-hidden', 'true');
  mark.append(image(item.logo, '', element('span', '', initials)));
  const content = element('div', 'record-content');
  content.append(element(headingLevel, '', item.title), element('p', '', issuer));
  if (item.description) content.append(element('p', 'record-description', item.description));
  const dates = [item.start, item.end].filter(Boolean).join(' – ') || item.date;
  if (dates) content.append(element('p', 'record-description', dates));
  if (item.status) content.append(element('div', 'record-status', statusLabels[item.status] || ''));
  if (item.logo) card.append(mark);
  card.append(content);
  const destination = link(
    item.verificationUrl ? 'Verify credential ↗' : 'Visit organization ↗',
    item.verificationUrl || item.url,
    'text-link',
    `${item.verificationUrl ? 'Verify' : 'Visit'} ${item.title} — ${issuer}`,
  );
  if (destination) card.append(destination);
  return card;
}

function renderSocial(item) {
  const li = element('li');
  const destination = link('', item.url, 'social-item');
  if (!destination) return li;
  if (safeUrl(item.logo, true)) {
    const icon = image(item.logo, '', element('span'), true);
    icon.width = icon.height = 24;
    destination.append(icon);
  }
  destination.append(element('span', '', item.name));
  const arrow = element('span', 'arrow', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  destination.append(arrow);
  li.append(destination);
  return li;
}

function initMenu() {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('main-nav');
  const toggle = document.querySelector('.menu-toggle');
  const mobile = matchMedia('(max-width: 767px)');
  let open = false;
  function setOpen(value, returnFocus = false) {
    open = value && mobile.matches;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.hidden = mobile.matches && !open;
    header.classList.remove('is-hidden');
    if (returnFocus) toggle.focus();
  }
  function sync() {
    if (mobile.matches && nav.contains(document.activeElement)) toggle.focus();
    setOpen(false);
  }
  toggle.hidden = false;
  header.classList.add('menu-ready');
  sync();
  toggle.addEventListener('click', () => setOpen(!open));
  nav.addEventListener('click', (event) => {
    const anchor = event.target.closest('a');
    if (!anchor) return;
    setOpen(false);
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) setOpen(false, true);
  });
  document.addEventListener('click', (event) => {
    if (open && !header.contains(event.target))
      setOpen(false, nav.contains(document.activeElement));
  });
  mobile.addEventListener('change', sync);
}

function initHeader() {
  const header = document.querySelector('.site-header');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let last = scrollY;
  let accumulated = 0;
  let scheduled = false;
  function update() {
    const current = Math.max(0, scrollY);
    const delta = current - last;
    if (Math.sign(delta) !== Math.sign(accumulated)) accumulated = 0;
    accumulated += delta;
    const locked =
      header.contains(document.activeElement) ||
      header.querySelector('[aria-expanded="true"]') ||
      reduced.matches;
    if (current < 100 || locked) header.classList.remove('is-hidden');
    else if (Math.abs(accumulated) > 12) header.classList.toggle('is-hidden', accumulated > 0);
    const anchors = [...header.querySelectorAll('nav a')];
    let active = null;
    for (const anchor of anchors) {
      const section = document.querySelector(anchor.hash);
      if (section && section.getBoundingClientRect().top <= 180) active = anchor;
    }
    anchors.forEach((anchor) => {
      if (anchor === active) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    });
    last = current;
    scheduled = false;
  }
  addEventListener(
    'scroll',
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  reduced.addEventListener('change', update);
  update();
}

function initSkills() {
  const hover = matchMedia('(hover: hover)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const closeOthers = [];
  document.querySelectorAll('.skill-card').forEach((card, index) => {
    const heading = card.querySelector('h3');
    const detail = card.querySelector('.skill-detail');
    if (!heading || !detail) return;
    if (!heading.id) heading.id = `skill-heading-${index}`;
    if (!detail.id) detail.id = `skill-detail-${index}`;
    const labels = [...detail.querySelectorAll('li')].map((item) => item.textContent).join(', ');
    const summary = element('span', 'sr-only', labels || detail.textContent);
    summary.id = `skill-summary-${index}`;
    const button = element('button', 'skill-toggle');
    button.type = 'button';
    button.setAttribute('aria-labelledby', heading.id);
    button.setAttribute('aria-describedby', summary.id);
    button.setAttribute('aria-controls', detail.id);
    detail.setAttribute('aria-hidden', 'true');
    card.append(summary, button);
    card.classList.add('is-enhanced');
    let pinned = false;
    let hovered = false;
    let dismissed = false;
    function update() {
      const expanded =
        reduced.matches || (!dismissed && (pinned || hovered || document.activeElement === button));
      card.classList.toggle('is-open', expanded);
      button.setAttribute('aria-expanded', String(expanded));
    }
    function close() {
      pinned = false;
      dismissed = true;
      update();
    }
    closeOthers.push(close);
    card.addEventListener('pointerenter', (event) => {
      if (hover.matches && event.pointerType !== 'touch') {
        hovered = true;
        dismissed = false;
        update();
      }
    });
    card.addEventListener('pointerleave', () => {
      hovered = false;
      dismissed = false;
      update();
    });
    button.addEventListener('focus', () => {
      dismissed = false;
      update();
    });
    button.addEventListener('blur', () => {
      dismissed = false;
      update();
    });
    button.addEventListener('click', () => {
      const next = !pinned;
      closeOthers.forEach((fn) => fn());
      pinned = next;
      dismissed = !next;
      update();
    });
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    });
    document.addEventListener('click', (event) => {
      if (!card.contains(event.target)) close();
    });
    reduced.addEventListener('change', update);
    update();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeOthers.forEach((close) => close());
  });
}

renderProfile();
replaceCollection('interests', interests, renderInterest);
replaceCollection('project-list', projects, renderProject);
replaceCollection('skill-grid', skillGroups, renderSkill);
replaceCollection('experience-list', experience, (item) => renderRecord(item, 'h3'));
replaceCollection('education-list', education, renderRecord);
replaceCollection('credential-list', credentials, renderRecord);
replaceCollection('achievement-list', achievements, renderRecord);
replaceCollection('social-list', profile.links, renderSocial);
if (company.summary) document.getElementById('company-summary').textContent = company.summary;
const companyLink = link('Explore Kentara ↗', company.url, 'button', `Explore ${company.name}`);
document.getElementById('company-action').replaceChildren(companyLink || element('span'));
replaceCollection('company-products', company.products, (item) => {
  const card = element('article', 'card product-card');
  const heading = element('div', 'product-heading');
  if (item.logo) heading.append(image(item.logo, `${item.name} logo`, element('span'), true));
  heading.append(element('h3', '', item.name));
  card.append(
    element('span', 'eyebrow', 'A Kentara product'),
    heading,
    element('p', '', statusLabels[item.status] || ''),
  );
  card.append(
    link('Learn more ↗', item.url, 'text-link', `Learn more about ${item.name}`) || element('span'),
  );
  return card;
});
const companyLogo = document.getElementById('company-logo');
if (company.logo && companyLogo)
  companyLogo.replaceChildren(image(company.logo, `${company.name} logo`, element('span'), true));
initMenu();
initHeader();
initSkills();
initAnimations(profile.roles);
