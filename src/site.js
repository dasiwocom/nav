const themeButton = document.getElementById('theme');
const root = document.documentElement;
let transitionTimer;

function showTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? '切换到日间模式' : '切换到夜间模式';
}
showTheme();
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.classList.add('theme-changing');
  root.dataset.theme = theme;
  try { localStorage.setItem('linkssg-theme', theme); } catch {}
  clearTimeout(transitionTimer);
  transitionTimer = setTimeout(() => root.classList.remove('theme-changing'), 240);
  showTheme();
});

for (const image of document.querySelectorAll('.logo img')) {
  const reveal = () => { image.dataset.loaded = ''; };
  const fallback = () => { image.parentElement.classList.remove('has-image'); };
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
  const buttons = [...document.querySelectorAll('[data-tag], [data-category-filter]')];
  const cards = [...document.querySelectorAll('[data-link]')].map(element => ({
    element,
    category: element.dataset.category,
    text: element.dataset.search,
    tags: JSON.parse(element.dataset.tags)
  }));
  let category = '';
  let tag = '';

  function filter() {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { element, category: itemCategory, text, tags } of cards) {
      element.hidden = Boolean(category && category !== itemCategory) ||
        !words.every(word => text.includes(word)) || Boolean(tag && !tags.includes(tag));
      if (!element.hidden) count++;
    }
    for (const button of buttons) {
      const selected = button.dataset.categoryFilter ? button.dataset.categoryFilter === category : button.dataset.tag === tag;
      button.setAttribute('aria-pressed', String(selected));
    }
    document.getElementById('filter-state').hidden = !(words.length || tag || category);
    document.getElementById('filter-label').textContent = (category ? cards.find(card => card.category === category).element.dataset.categoryName + ' · ' : '') +
      (tag ? tag + ' · ' : '') + count + ' 条链接';
    document.getElementById('empty').hidden = count > 0;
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
  document.getElementById('clear-filter').addEventListener('click', () => {
    search.value = '';
    category = '';
    tag = '';
    updateUrl();
    search.focus();
  });
  window.addEventListener('popstate', readUrl);
  readUrl();
}
