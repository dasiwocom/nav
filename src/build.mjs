import { cp, lstat, mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import MarkdownIt from 'markdown-it';
import { page, card, detail, escape } from './pages.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const markdown = new MarkdownIt({ html: false });
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const segment = /^(?!con$|prn$|aux$|nul$|com[0-9]$|lpt[0-9]$)[a-z0-9]+(?:-[a-z0-9]+)*$/;
const reserved = new Set(['assets', 'logos', 'images']);
const fields = ['name', 'url', 'open', 'tags', 'logo', 'description', 'rss', 'permalink'];

function validate(condition, source, message) {
  if (!condition) throw new Error(source + '：' + message);
}

function webUrl(value) {
  try { return ['http:', 'https:'].includes(new URL(value).protocol); }
  catch { return false; }
}

function siteImage(value) {
  return /^\/(?!\/)[a-zA-Z0-9_./-]+$/.test(value) &&
    value.slice(1).split('/').every(part => part && part !== '.' && part !== '..');
}

async function yaml(file, frontmatter = false) {
  const source = await readFile(join(root, file), 'utf8');
  try {
    if (!frontmatter) return parse(source);
    const match = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m.exec(source);
    validate(match?.index === 0, file, '缺少 YAML frontmatter');
    return { data: parse(match[1]), body: source.slice(match[0].length).trim() };
  } catch (error) {
    throw new Error(file + '：' + error.message);
  }
}

async function loadContent() {
  const config = 'content/categories.yml';
  const categories = await yaml(config);
  validate(Array.isArray(categories), config, '需要分类列表');
  const ids = new Set();
  const routes = new Map();
  for (const category of categories) {
    validate(category && typeof category.id === 'string' && slug.test(category.id) &&
      segment.test(category.id) && !reserved.has(category.id), config, '分类 ID 无效或被保留');
    const { id, name } = category;
    validate(typeof name === 'string' && name.trim(), config, id + ' 缺少分类名称');
    validate(!ids.has(id), config, '重复分类 ' + id);
    ids.add(id);
    category.links = [];
  }

  const base = 'content/links';
  for (const folder of await readdir(join(root, base), { withFileTypes: true })) {
    if (!folder.isDirectory() || folder.name.startsWith('.')) continue;
    validate(ids.has(folder.name), base, '未配置分类 ' + folder.name);
  }
  for (const category of categories) {
    const folder = base + '/' + category.id;
    const entries = await readdir(join(root, folder), { withFileTypes: true }).catch(error => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    const files = entries.filter(entry => entry.isFile() && entry.name.endsWith('.md') && !entry.name.startsWith('.'))
      .map(entry => entry.name).sort();
    for (const file of files) {
      const source = folder + '/' + file;
      const { data, body } = await yaml(source, true);
      validate(data && typeof data === 'object' && !Array.isArray(data), source, '属性必须是键值对');
      for (const field of Object.keys(data)) validate(fields.includes(field), source, '未知属性 ' + field);
      for (const field of fields.filter(field => field !== 'tags')) {
        if (field in data) validate(typeof data[field] === 'string', source, field + ' 必须是文本');
      }
      validate(data.name?.trim(), source, '缺少 name');
      validate(webUrl(data.url), source, 'url 必须是 HTTP 或 HTTPS 地址');
      validate(!('rss' in data) || webUrl(data.rss), source, 'rss 必须是 HTTP 或 HTTPS 地址');
      validate(!('logo' in data) || webUrl(data.logo) || siteImage(data.logo), source, 'logo 必须是图片 URL 或站内路径');
      validate(!('open' in data) || ['same-tab', 'new-tab'].includes(data.open), source, 'open 必须是 same-tab 或 new-tab');
      validate(!('tags' in data) || Array.isArray(data.tags) &&
        data.tags.every(tag => typeof tag === 'string' && tag.trim()), source, 'tags 必须是文本列表');
      const raw = data.permalink ?? '/' + category.id + '/' + file.slice(0, -3);
      const parts = raw.replace(/\/$/, '').slice(1).split('/');
      validate(raw.startsWith('/') && parts.every(part => segment.test(part)) &&
        !reserved.has(parts[0]), source, '详情页路径无效。请使用小写字母、数字和连字符');
      const route = '/' + parts.join('/') + '/';
      validate(!routes.has(route), source, '路径 ' + route + ' 与 ' + routes.get(route) + ' 冲突');
      routes.set(route, source);
      category.links.push({ ...data, body, bodyHtml: body ? markdown.render(body) : '', tags: [...new Set((data.tags ?? []).map(tag => tag.trim()))], route });
    }
  }
  return categories;
}

function renderPage(basePath, ...options) {
  const html = page(...options);
  if (!basePath) return html;
  return html.replace(/<[a-z][^>]*>/gi, tag =>
    tag.replace(/(\s(?:href|src)=")\/(?!\/)/gi, (_, prefix) => prefix + basePath + '/'));
}

async function build() {
  const basePath = (process.env.LINKSSG_BASE_PATH ?? '').replace(/\/$/, '');
  validate(/^(?:\/[a-z0-9._-]+)*$/i.test(basePath), 'LINKSSG_BASE_PATH', '站点子路径无效');
  const config = 'site.yml';
  const site = await yaml(config);
  validate(site && typeof site.name === 'string' && site.name.trim(), config, 'name 必须是非空文本');
  validate(site.homeTitle === undefined || typeof site.homeTitle === 'string' && site.homeTitle.trim(),
    config, 'homeTitle 必须是非空文本');
  validate(site.description === undefined || typeof site.description === 'string',
    config, 'description 必须是文本');
  const homeTitle = site.homeTitle || '链接导航';
  const categories = await loadContent();
  const dist = join(root, 'dist');
  const previous = join(root, '.dist-previous');
  const staging = join(root, '.dist-build');
  for (const path of [dist, previous, staging]) {
    const info = await lstat(path).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    validate(!info || info.isDirectory() && !info.isSymbolicLink(), path, '输出位置必须是普通目录');
  }
  await mkdir(staging);
  let promoted = false;
  try {
    for (const asset of await readdir(join(root, 'public'))) {
      await cp(join(root, 'public', asset), join(staging, asset), { recursive: true, force: false, errorOnExist: true });
    }
    const assets = join(staging, 'assets');
    await mkdir(assets, { recursive: true });
    for (const file of ['site.css', 'site.js']) {
      await cp(join(root, 'src', file), join(assets, file), { force: false, errorOnExist: true });
    }
    const cards = categories.flatMap(category => category.links.map(link => card(link, category))).join('');
    const banner = '<section class="banner" aria-label="搜索导航"><div class="banner-inner">' +

      '<label class="search"><span aria-hidden="true" class="search-icon"></span>' +
      '<input id="search" type="search" aria-label="搜索链接" placeholder="搜索网站、标签或用途"></label></div></section>';
    const results = '<div class="results"><div id="filter-state" hidden><span id="filter-label" role="status"></span>' +
      '<button id="clear-filter" type="button">清除筛选</button></div>' +
      '<p id="empty"' + (cards ? ' hidden' : '') + '>' + (cards ? '没找到匹配的链接。' : '还没有收藏。') +
      '</p><div class="grid">' + cards + '</div></div>';
    await writeFile(join(staging, 'index.html'), renderPage(basePath, site, homeTitle, banner + results, true), { flag: 'wx' });
    for (const category of categories) {
      for (const link of category.links) {
        const folder = join(staging, ...link.route.split('/').filter(Boolean));
        await mkdir(folder, { recursive: true });
        await writeFile(join(folder, 'index.html'), renderPage(basePath, site, link.name, detail(link), false, link.description), { flag: 'wx' });
      }
    }
    let moved = false;
    try {
      await rename(dist, previous);
      moved = true;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    try {
      await rename(staging, dist);
      promoted = true;
    } catch (error) {
      if (moved) await rename(previous, dist);
      throw error;
    }
    if (moved) await rm(previous, { recursive: true });
    console.log('已生成 dist，包含 ' + categories.reduce((sum, item) => sum + item.links.length, 0) + ' 条链接。');
  } finally {
    if (!promoted) await rm(staging, { recursive: true, force: true });
  }
}

build().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
