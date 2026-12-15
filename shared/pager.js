/* Pagination between concept pages.
   To add a concept, give its entry an href (and a name) — every page picks it up.
   Usage: <nav class="pager" data-pager="1"></nav> + <script src="../shared/pager.js"></script> */
(() => {
  const CONCEPTS = [
    { name: 'Caught', href: 'concept-01/index.html' },
    { name: 'Ignite', href: 'concept-02/index.html' },
    { name: 'Look', href: 'concept-03/index.html' },
  ];
  const ROOT = '../';

  // shown as a live preview on the overview page → just the logo, no header/footer
  if (window.self !== window.top) document.documentElement.classList.add('embed');

  const nav = document.querySelector('[data-pager]');
  if (!nav) return;
  const cur = Number(nav.dataset.pager) - 1;
  nav.setAttribute('aria-label', 'Concepts');

  const num = i => String(i + 1).padStart(2, '0');
  const item = (i, label, cls) => {
    const c = CONCEPTS[i];
    const el = document.createElement(c && c.href && i !== cur ? 'a' : 'span');
    el.className = cls;
    el.textContent = label;
    if (!c || !c.href) { el.classList.add('off'); if (c) el.title = `${num(i)} — ${c.name}`; return el; }
    el.title = `${num(i)} — ${c.name}`;
    if (i === cur) el.setAttribute('aria-current', 'page');
    else el.href = ROOT + c.href;
    return el;
  };

  const all = document.createElement('a');
  all.className = 'all';
  all.href = ROOT + 'index.html';
  all.textContent = 'All';
  all.title = 'All concepts';
  nav.appendChild(all);

  const prev = item(cur - 1, '←', 'arrow');
  prev.setAttribute('aria-label', 'Previous concept');
  nav.appendChild(prev);
  CONCEPTS.forEach((_, i) => nav.appendChild(item(i, num(i), 'num')));
  const next = item(cur + 1, '→', 'arrow');
  next.setAttribute('aria-label', 'Next concept');
  nav.appendChild(next);
})();
