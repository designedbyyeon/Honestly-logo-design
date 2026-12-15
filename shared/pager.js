/* Pagination between concept pages.
   To add a concept, give its entry an href (and a name) — every page picks it up.
   Usage: <nav class="pager" data-pager="1"></nav> + <script src="../shared/pager.js"></script> */
(() => {
  const CONCEPTS = [
    { name: 'Design 01', href: 'concept-01/index.html' },
    { name: 'Design 02', href: 'concept-02/index.html' },
    { name: 'Design 03', href: 'concept-03/index.html' },
  ];
  const ROOT = '../';

  // shown as a live preview on the overview page → just the logo, no header/footer
  if (window.self !== window.top) document.documentElement.classList.add('embed');

  /* ---- colour swap: shared by every page (and the overview) through localStorage ---- */
  const KEY = 'honestly-theme';
  const apply = t => {
    if (t === 'inverse') document.documentElement.dataset.theme = 'inverse';
    else delete document.documentElement.dataset.theme;
    document.querySelectorAll('.swap').forEach(b => b.setAttribute('aria-pressed', String(t === 'inverse')));
  };
  // another page (e.g. the overview around this preview) changed it
  window.addEventListener('storage', e => { if (e.key === KEY) apply(e.newValue); });
  const header = document.querySelector('header');
  if (header) {
    // header right side: "Design 0x" label + swap button
    const label = header.querySelector(':scope > span');
    const right = document.createElement('span');
    right.className = 'head-right';
    if (label) { label.replaceWith(right); right.appendChild(label); } else header.appendChild(right);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swap';
    btn.title = '컬러 전환';
    btn.setAttribute('aria-label', '컬러 전환');
    btn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>';
    btn.addEventListener('click', () => {
      const t = document.documentElement.dataset.theme === 'inverse' ? 'base' : 'inverse';
      try { localStorage.setItem(KEY, t); } catch (e) {}
      apply(t);
    });
    right.appendChild(btn);
  }
  apply(document.documentElement.dataset.theme === 'inverse' ? 'inverse' : 'base');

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
    if (!c || !c.href) { el.classList.add('off'); if (c) el.title = c.name; return el; }
    el.title = c.name;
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
