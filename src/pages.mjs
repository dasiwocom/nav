const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

function logo(link) {
  const initial = escape(Array.from(link.name.trim())[0]);
  const source = link.logo || '/images/default-link-logo.png';
  const custom = link.logo ? ' data-custom-logo' : '';
  const image = '<img src="' + escape(source) + '" alt="" loading="lazy" referrerpolicy="no-referrer"' + custom + '>';
  return '<span class="logo has-image" aria-hidden="true"><span>' + initial + '</span>' + image + '</span>';
}

function external(link, label, iconOnly = false, className = '') {
  const target = link.open === 'new-tab' ? ' target="_blank" rel="noopener noreferrer"' : '';
  const icon = '<span class="arrow-icon" aria-hidden="true"></span>';
  const classes = [iconOnly ? 'external-arrow' : '', className].filter(Boolean).join(' ');
  const attributes = (classes ? ' class="' + classes + '"' : '') +
    (iconOnly ? ' aria-label="' + escape(label) + '" title="' + escape(label) + '"' : '');
  return '<a' + attributes + ' href="' + escape(link.url) + '"' + target + '>' + (iconOnly ? '' : escape(label) + ' ') + icon + '</a>';
}

function rss(link) {
  return link.rss ? '<a href="' + escape(link.rss) + '">RSS</a>' : '';
}

export function card(link, category) {
  const summary = link.description?.trim();
  return '<article class="card" data-link data-category="' + escape(category.id) + '" data-category-name="' + escape(category.name) + '" data-search="' +
    escape([link.name, link.url, link.description, link.body, category.name, ...link.tags].join(' ').toLowerCase()) +
    '" data-tags="' + escape(JSON.stringify(link.tags)) + '"><div class="card-heading">' + logo(link) +
    '<div class="card-copy"><h3><a class="card-title" href="' + escape(link.route) + '">' + escape(link.name) +
    '</a></h3>' + (summary ? '<p class="summary">' + escape(summary) + '</p>' : '') + '</div></div>' +
    '<div class="card-meta"><div class="tags"><button type="button" class="category-chip" data-category-filter="' +
    escape(category.id) + '" aria-pressed="false" aria-label="筛选分类 ' + escape(category.name) + '">' +
    '<span class="category-icon" aria-hidden="true"></span>' + escape(category.name) + '</button>' +
    link.tags.map(tag => '<button type="button" data-tag="' + escape(tag) + '" aria-pressed="false">' +
      '<span aria-hidden="true">#</span>' + escape(tag) + '</button>').join('') +
    '</div><div class="actions">' + rss(link) + external(link, '访问 ' + link.name + ' 官网', true) + '</div></div></article>';
}

export function detail(link, category) {
  const head = '<header class="detail-head"><h1>' + logo(link) + escape(link.name) + '</h1>' +
    '<div class="detail-actions">' + rss(link) +
    external(link, '访问网站', false, 'detail-visit') + '</div></header>';
  const description = link.description?.trim() ? '<p class="description">' + escape(link.description.trim()) + '</p>' : '';
  const body = link.bodyHtml ? '<div class="detail-body"><div class="prose">' + link.bodyHtml + '</div></div>' : '';
  const tags = '<footer class="detail-tags"><div class="tags">' +
    (category ? '<a class="detail-category" href="/?category=' + encodeURIComponent(category.id) + '#links">' +
      '<span class="category-icon" aria-hidden="true"></span>' + escape(category.name) + '</a>' : '') +
    link.tags.map(tag => '<a href="/?tag=' + encodeURIComponent(tag) + '"><span aria-hidden="true">#</span>' +
      escape(tag) + '</a>').join('') + '</div></footer>';
  return '<article class="detail">' + head + description + body + tags + '</article>';
}

export function page(site, title, content, home = false, description = site.description, url = '/') {
  const siteName = escape(site.name);
  const base = (site.baseUrl ?? '').replace(/\/$/, '');
  const canonical = base ? base + (url === '/' ? '/' : url) : '';
  const pageTitle = escape(title) + ' · ' + siteName;
  const desc = description ? escape(description) : '';
  const image = base ? base + (home ? '/images/home-banner.webp' : '/images/default-link-logo.png') : '';
  const meta = (desc ? '<meta name="description" content="' + desc + '">' : '') +
    (canonical ? '<link rel="canonical" href="' + canonical + '">' +
      '<meta property="og:type" content="website">' +
      '<meta property="og:site_name" content="' + siteName + '">' +
      '<meta property="og:title" content="' + pageTitle + '">' +
      (desc ? '<meta property="og:description" content="' + desc + '">' : '') +
      '<meta property="og:url" content="' + canonical + '">' +
      (image ? '<meta property="og:image" content="' + image + '">' : '') +
      '<meta name="twitter:card" content="summary_large_image">' +
      '<meta name="twitter:title" content="' + pageTitle + '">' +
      (desc ? '<meta name="twitter:description" content="' + desc + '">' : '') +
      (image ? '<meta name="twitter:image" content="' + image + '">' : '') : '');
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<script>try{if(localStorage.getItem("linkssg-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}</script>' +
    '<style>html{background:#f4f4f4;color-scheme:light}html[data-theme="dark"]{background:#262626;color-scheme:dark}</style>' +
    meta + '<title>' + pageTitle + '</title><link rel="preload" as="image" href="/images/lucide/moon.svg"><link rel="preload" as="image" href="/images/lucide/sun.svg"><link rel="stylesheet" href="/assets/site.css">' +
    '<script src="/assets/site.js" defer></script></head><body id="top"><header class="top"><div class="top-inner">' +
    '<a class="brand" href="/" aria-label="' + siteName + ' 首页">' + siteName + '</a>' +
    '<button id="theme" type="button" aria-label="切换深浅色" title="切换深浅色"><span class="theme-icon" aria-hidden="true"></span></button></div></header>' +
    '<main id="content" class="' + (home ? 'home' : 'detail-main') + '">' + content + '</main>' +
    '<footer class="footer"><div><a class="footer-brand" href="/">' + siteName +
    '</a><a href="#top">返回顶部 ↑</a></div></footer></body></html>';
}
