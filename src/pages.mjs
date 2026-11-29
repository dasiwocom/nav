const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

function logo(link) {
  const initial = escape(Array.from(link.name.trim())[0]);
  const image = link.logo ? '<img src="' + escape(link.logo) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '';
  return '<span class="logo' + (link.logo ? ' has-image' : '') + '" aria-hidden="true"><span>' + initial + '</span>' + image + '</span>';
}

function external(link, label, iconOnly = false) {
  const target = link.open === 'new-tab' ? ' target="_blank" rel="noopener noreferrer"' : '';
  const icon = '<span class="arrow-icon" aria-hidden="true"></span>';
  const attributes = iconOnly ? ' class="external-arrow" aria-label="' + escape(label) +
    '" title="' + escape(label) + '"' : '';
  return '<a' + attributes + ' href="' + escape(link.url) + '"' + target + '>' + (iconOnly ? '' : escape(label) + ' ') + icon + '</a>';
}

function rss(link) {
  return link.rss ? '<a href="' + escape(link.rss) + '">RSS</a>' : '';
}

export function card(link, category) {
  const summary = link.description?.trim();
  return '<article class="card" data-link data-category="' + escape(category.id) + '" data-category-name="' + escape(category.name) + '" data-search="' +
    escape([link.name, link.url, link.description, link.body, category.name, ...link.tags].join(' ').toLowerCase()) +
    '" data-tags="' + escape(JSON.stringify(link.tags)) + '"><h3>' + logo(link) + '<a class="card-title" href="' + escape(link.route) + '">' + escape(link.name) +
    '</a></h3>' + external(link, '访问 ' + link.name + ' 官网', true) +
    (summary ? '<p class="summary">' + escape(summary) + '</p>' : '') +
    '<div class="card-meta"><div class="tags"><button type="button" class="category-chip" data-category-filter="' +
    escape(category.id) + '" aria-pressed="false" aria-label="筛选分类 ' + escape(category.name) + '">' +
    escape(category.name) + '</button>' + link.tags.map(tag =>
      '<button type="button" data-tag="' + escape(tag) + '" aria-pressed="false">' + escape(tag) + '</button>').join('') +
    '</div>' + (link.rss ? '<div class="actions">' + rss(link) + '</div>' : '') + '</div></article>';
}

export function detail(link) {
  return '<article class="detail"><h1>' + logo(link) + escape(link.name) + '</h1>' +
    (link.description?.trim() ? '<div class="description">' + escape(link.description.trim()) + '</div>' : '') +
    (link.bodyHtml ? '<div class="prose">' + link.bodyHtml + '</div>' : '') +
    '<div class="tags">' + link.tags.map(tag => '<a href="/?tag=' + encodeURIComponent(tag) + '">' +
    escape(tag) + '</a>').join('') + '</div><div class="detail-actions">' + external(link, '访问网站') + rss(link) + '</div></article>';
}

export function page(site, title, content, home = false, description = site.description) {
  const siteName = escape(site.name);
  const meta = description ? '<meta name="description" content="' + escape(description) + '">' : '';
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<script>try{if(localStorage.getItem("linkssg-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}</script>' +
    meta + '<title>' + escape(title) + ' · ' + siteName + '</title><link rel="icon" href="/images/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/fonts/noto-sans-sc.css"><link rel="stylesheet" href="/assets/site.css">' +
    '<script src="/assets/site.js" defer></script></head><body id="top"><header class="top"><div class="top-inner">' +
    '<a class="brand" href="/" aria-label="' + siteName + ' 首页"><img class="brand-mark" src="/images/logo.svg" alt="" width="30" height="30">' + siteName + '</a>' +
    '<button id="theme" type="button" aria-label="切换深浅色" title="切换深浅色"><span class="theme-icon" aria-hidden="true"></span></button></div></header>' +
    '<main id="content" class="' + (home ? 'home' : 'detail-main') + '">' + content + '</main>' +
    '<footer class="footer"><div><a class="footer-brand" href="/">' + siteName +
    '</a><a href="#top">返回顶部 ↑</a></div></footer></body></html>';
}
