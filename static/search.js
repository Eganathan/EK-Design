// Filters the component list as you type. The page works without it.
(() => {
  const input = document.querySelector('[data-search]'), count = document.querySelector('.ds-count');
  const items = [...document.querySelectorAll('[data-find]')];
  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const item of items) {
      const text = item.dataset.find.toLowerCase().replace(/\\\./g, '');
      item.hidden = !words.every(w => text.includes(w));
      if (!item.hidden) shown++;
    }
    count.textContent = words.length ? (shown ? `${shown} of ${items.length}` : 'Nothing matches. Try another word.') : '';
  };
  input.addEventListener('input', filter);
  input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.value = ''; filter(); } });
  filter();
})();
