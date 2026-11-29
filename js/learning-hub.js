'use strict';
(() => {
  const search = document.getElementById('tool-search');
  const category = document.getElementById('tool-category');
  if (!search || !category) return;
  const entries = Array.from(document.querySelectorAll('.tool-entry'));
  function filter() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    entries.forEach(entry => {
      entry.hidden = !(entry.textContent.toLocaleLowerCase().includes(query) &&
        (!category.value || entry.dataset.category === category.value));
      if (!entry.hidden) count++;
    });
    document.getElementById('tool-count').textContent = count + ' / ' + entries.length;
    document.getElementById('tool-empty').hidden = count !== 0;
  }
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  filter();
})();
