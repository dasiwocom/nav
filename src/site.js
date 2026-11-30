const themeButton = document.getElementById('theme');
const root = document.documentElement;

function showTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? '切换到日间模式' : '切换到夜间模式';
}
showTheme();
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  showTheme();
  try { localStorage.setItem('linkssg-theme', theme); } catch {}
});

const defaultLogo = new URL('../images/default-link-logo.png', document.currentScript.src);
for (const image of document.querySelectorAll('.logo img')) {
  const reveal = () => { image.dataset.loaded = ''; };
  const fallback = () => {
    if (image.hasAttribute('data-custom-logo')) {
      image.removeAttribute('data-custom-logo');
      image.addEventListener('load', reveal, { once: true });
      image.addEventListener('error', fallback, { once: true });
      image.src = defaultLogo;
      return;
    }
    image.parentElement.classList.remove('has-image');
  };
  if (image.complete) {
    if (image.naturalWidth) reveal();
    else fallback();
  } else {
    image.addEventListener('load', reveal, { once: true });
    image.addEventListener('error', fallback, { once: true });
  }
}


const search = document.getElementById('search');
if (search) {
  const clearFilter = document.getElementById('clear-filter');
  const buttons = [...document.querySelectorAll('[data-tag], [data-category-filter]')];
  const cards = [...document.querySelectorAll('[data-link]')].map(element => ({
    element,
    category: element.dataset.category,
    text: element.dataset.search,
    tags: JSON.parse(element.dataset.tags)
  }));
  const results = document.getElementById('links');
  const groups = [...results.querySelectorAll('[data-link-group]')];
  let columns;
  let category = '';
  let tag = '';

  function filter() {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    columns = Number(getComputedStyle(results).getPropertyValue('--columns'));
    const limit = category || tag || words.length ? Infinity : columns * 3;
    const counts = new Map();
    for (const { element, category: itemCategory, text, tags } of cards) {
      const count = counts.get(itemCategory) ?? 0;
      const visible = (!category || category === itemCategory) &&
        words.every(word => text.includes(word)) && (!tag || tags.includes(tag)) && count < limit;
      element.hidden = !visible;
      if (visible) counts.set(itemCategory, count + 1);
    }
    results.classList.toggle('category-view', Boolean(category));
    for (const group of groups) {
      group.hidden = !counts.has(group.dataset.linkGroup);
      group.querySelector('.group-more').hidden = Boolean(category);
    }
    for (const button of buttons) {
      const selected = button.dataset.categoryFilter ? button.dataset.categoryFilter === category : button.dataset.tag === tag;
      button.setAttribute('aria-pressed', String(selected));
    }
    clearFilter.hidden = !(search.value || tag || category);
    document.getElementById('empty').hidden = counts.size > 0;
  }

  function readUrl() {
    const url = new URL(location.href);
    const requested = url.searchParams.get('category') ?? url.hash.slice(1);
    category = cards.some(card => card.category === requested) ? requested : '';
    tag = url.searchParams.get('tag') || '';
    filter();
  }

  function updateUrl() {
    const url = new URL(location.href);
    url.hash = '';
    for (const [key, value] of [['category', category], ['tag', tag]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, '', url);
    filter();
  }

  search.addEventListener('input', filter);
  for (const button of buttons) button.addEventListener('click', () => {
    if (button.dataset.categoryFilter) category = category === button.dataset.categoryFilter ? '' : button.dataset.categoryFilter;
    else tag = tag === button.dataset.tag ? '' : button.dataset.tag;
    updateUrl();
    window.scrollTo(0, 0);
    search.focus({ preventScroll: true });
  });
  clearFilter.addEventListener('click', () => {
    search.value = '';
    category = '';
    tag = '';
    updateUrl();
    search.focus();
  });
  window.addEventListener('resize', () => {
    if (Number(getComputedStyle(results).getPropertyValue('--columns')) !== columns) filter();
  });
  window.addEventListener('popstate', readUrl);
  readUrl();
}
