import fs from 'fs';
import path from 'path';

const root = process.cwd();
const src = path.join(root, 'site');
const cms = path.join(root, 'cms');
const dist = path.join(root, 'dist');

const defaultSite = {
  name: 'AI外贸出海获客软件',
  domain: 'https://aiclawchuhai.shop',
  title: 'AI外贸获客软件 | TikTok矩阵 + WhatsApp采集群发 + 社媒AI矩阵 + AI广告投放',
  description: '为外贸与跨境团队提供 TikTok AI拓客、WhatsApp AI采集筛选群发、社媒AI矩阵、Google SEO、AI广告投放和AI客服的一体化获客平台。',
  keywords: ['AI外贸获客软件','外贸拓客软件','WhatsApp获客','TikTok矩阵','社媒矩阵','AI广告投放','外贸SEO','AI外贸软件'],
  telegram: 'https://t.me/aiclawchuhai',
  whatsapp: 'https://wa.me/85252195605',
  wechat: '17276592029',
  email: 'hello@aiclawchuhai.shop',
  companyName: 'AI外贸出海获客软件',
  heroTitle: 'AI外贸获客软件官网',
  heroSubtitle: '为搜索排名、AI检索和成交线索而建',
  heroDescription: '不是做一个“看起来不错”的落地页，而是做一个可持续更新、可被收录、可写文章、可做行业页和地区页、可接 CRM 线索、可持续引流到 Telegram / WhatsApp / 微信的长期官网。',
  ctaPrimary: '领取演示方案',
  ctaSecondary: '查看SEO文章',
  footerBlurb: '本项目默认带：文章系统、FAQ结构化数据、sitemap、robots、llms.txt、地区页、行业页、搜索引擎友好URL、Cloudflare Pages部署说明、管理员后台。',
  externalLinks: [
    { label: 'Telegram咨询', href: 'https://t.me/aiclawchuhai' },
    { label: 'WhatsApp咨询', href: 'https://wa.me/85252195605' },
    { label: 'tuozong官网参考', href: 'https://www.tuozong.com' }
  ],
  faq: [
    { question: '这个站点的核心用途是什么？', answer: '核心用途是围绕“AI外贸获客软件”做长期SEO/GEO收录与转化，把搜索流量引导到 Telegram、WhatsApp 和微信。' },
    { question: '后台能管理什么？', answer: '可管理站点设置、SEO元信息、博客文章、行业页、地区页和线索表单；文章变更后自动触发 Cloudflare Pages 重新构建。' },
    { question: '是否支持多语言和文章内容？', answer: '支持。当前模板先内置中文主站与SEO文章结构，后续可以继续扩展英语、西语、葡语等语言目录。' },
    { question: '插件上传是怎么实现的？', answer: 'Cloudflare Pages 纯静态站不适合做任意代码插件上传；本项目采用“模块化区块 + 内容配置 + Git版本化发布”方案，稳定性更高。' }
  ],
  products: [
    {
      slug: 'tiktok',
      title: 'TikTok AI矩阵拓客',
      summary: '批量做视频、批量发布、批量转私域，适合做爆款内容与主动引流。',
      bullets: ['AI短视频翻译、多语数字人、AI混剪、AI换脸', 'TikTok官方API批量发布、ARM镜像盒子、iOS真机一机一号', 'TikTok强私，日发万条私信到WhatsApp', '24小时同声传译AI智播']
    },
    {
      slug: 'whatsapp',
      title: 'WhatsApp AI闭环获客',
      summary: '从采集、筛选到群发、广告直连和AI客服，形成成交闭环。',
      bullets: ['全球号码、群组、地区、海关、B2B数据库采集', 'AI筛选活跃度与高意向客户', '超级号 / 绿标号 / 气球号 + AI代发', '广告进粉、开口说话回传、WhatsApp AI客服']
    },
    {
      slug: 'social',
      title: '社媒AI + RPA矩阵',
      summary: '覆盖 Facebook、Instagram、Twitter、Telegram、YouTube、Google SEO。',
      bullets: ['AI采集、RPA矩阵霸屏、多账号自动化', 'Google AI SEO、外链建设、全渠道触达', '邮件、短信、RCS短信AI群发']
    },
    {
      slug: 'ads',
      title: '跨境AI广告投放',
      summary: '筛素材、做创意、投广告、筛粉丝，压缩获客链路。',
      bullets: ['WhatsApp直连广告', 'Facebook AI二筛广告', 'TikTok AI二筛广告', 'AI生成创意素材与自动回传高意向粉丝']
    }
  ],
  markets: [
    {
      slug: 'middle-east',
      title: '中东市场 AI外贸获客',
      summary: '强调 WhatsApp 私域承接、阿拉伯语与英语内容、TikTok 与社媒矩阵联合投放。',
      painPoints: ['需要阿拉伯语/英语双语触达', '客户更偏向WhatsApp即时沟通', '广告线索筛选成本高'],
      solutions: ['TikTok矩阵 + WhatsApp私域承接', '社媒AI矩阵做品牌霸屏', 'AI广告二筛把粉丝导向WhatsApp'],
      enabledIndustries: []
    },
    {
      slug: 'southeast-asia',
      title: '东南亚市场 AI外贸获客',
      summary: '适合短视频矩阵、WhatsApp 转化、社媒广告二筛与 RPA 自动化。',
      painPoints: ['平台碎片化，线索分散', '客户回复快但筛选难', '广告素材更新频率高'],
      solutions: ['TikTok矩阵快速起量', 'WhatsApp AI客服做转化', 'RPA矩阵做全渠道触达'],
      enabledIndustries: []
    },
    {
      slug: 'europe',
      title: '欧美市场 AI外贸获客',
      summary: '适合 Google SEO、LinkedIn/B2B数据库、WhatsApp AI客服和再营销广告组合。',
      painPoints: ['Google搜索意图细分', '需要高质量内容和长尾词覆盖', '获客成本高'],
      solutions: ['文章 + 行业页 + 地区页做长尾收录', 'Google外链提升排名', '广告再营销提高ROI'],
      enabledIndustries: []
    }
  ],
  industries: [
    {
      slug: 'machinery',
      title: '机械行业 AI出海获客',
      summary: '适合产品词SEO、WhatsApp私域承接、海关数据与LinkedIn线索筛选。',
      painPoints: ['决策周期长', '技术参数内容复杂', '海外渠道分散'],
      solutions: ['行业词文章 + 产品词文章', 'WhatsApp跟进高意向询盘', 'AI客服预筛需求'],
      enabledMarkets: []
    },
    {
      slug: 'beauty',
      title: '美妆行业 AI出海获客',
      summary: '适合 TikTok 矩阵、达人素材、短视频广告和 WhatsApp 再营销。',
      painPoints: ['素材生命周期短', '社媒竞争大', '用户决策受内容影响大'],
      solutions: ['TikTok矩阵快速测试素材', '社媒矩阵放大品牌曝光', 'AI广告二筛提高转化'],
      enabledMarkets: []
    },
    {
      slug: 'electronics',
      title: '电子行业 AI出海获客',
      summary: '适合全渠道矩阵、技术参数内容页、行业词文章和精准广告。',
      painPoints: ['SKU多，关键词多', '询盘真假难辨', '需要更高效的线索分发'],
      solutions: ['建立技术长尾内容库', 'WhatsApp AI客服+CRM', '广告投放结合SEO承接'],
      enabledMarkets: []
    }
  ],
  comboPageTemplate: {
    headline: '用 AI外贸获客软件做 {industry} 在 {market} 的长期获客',
    subheadline: '通过 TikTok矩阵、WhatsApp私域、社媒AI矩阵、Google SEO 和 AI广告，把流量转成可追踪线索。'
  }
};

function ensureArray(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') return value.split(',').map((s) => s.trim()).filter(Boolean);
  return [];
}

function readJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    console.error(`Failed to parse JSON: ${file}`);
    throw error;
  }
}

function listJsonFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => file.endsWith('.json'));
}

function slugify(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHtml(value) {
  return String(value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((https?:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

function markdownToHtml(markdown) {
  let html = String(markdown || '').replace(/\r\n/g, '\n');
  const blocks = html.split(/\n{2,}/).map((item) => item.trim()).filter(Boolean);
  const out = [];
  let inList = false;
  const flushList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };
  for (const block of blocks) {
    if (/^###\s+/.test(block)) {
      flushList();
      out.push(`<h3>${inlineMarkdown(block.replace(/^###\s+/, ''))}</h3>`);
      continue;
    }
    if (/^##\s+/.test(block)) {
      flushList();
      out.push(`<h2>${inlineMarkdown(block.replace(/^##\s+/, ''))}</h2>`);
      continue;
    }
    if (/^#\s+/.test(block)) {
      flushList();
      out.push(`<h1>${inlineMarkdown(block.replace(/^#\s+/, ''))}</h1>`);
      continue;
    }
    if (/^(?:- |\* )/m.test(block)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      const items = block.split('\n').filter((line) => /^(?:- |\* )/.test(line.trim()));
      for (const item of items) {
        out.push(`<li>${inlineMarkdown(item.trim().replace(/^(?:- |\* )/, ''))}</li>`);
      }
      continue;
    }
    flushList();
    out.push(`<p>${inlineMarkdown(block).replace(/\n/g, '<br>')}</p>`);
  }
  flushList();
  return out.join('\n');
}

function normalizeFaq(value, fallback = []) {
  const items = Array.isArray(value) ? value : fallback;
  return items
    .map((item) => ({ question: String(item.question || '').trim(), answer: String(item.answer || '').trim() }))
    .filter((item) => item.question && item.answer);
}

function normalizeEntity(raw, type) {
  const slug = slugify(raw.slug || raw.title);
  const title = String(raw.title || slug);
  const summary = String(raw.summary || raw.description || '');
  const painPoints = ensureArray(raw.painPoints || raw.pains);
  const solutions = ensureArray(raw.solutions || raw.features);
  const faq = normalizeFaq(raw.faq || []);
  const relatedPostSlugs = ensureArray(raw.relatedPostSlugs || raw.relatedSlugs);
  return {
    slug,
    title,
    summary,
    seoTitle: String(raw.seoTitle || title),
    description: String(raw.description || summary || `${title}页面，围绕 AI外贸获客软件做SEO和询盘转化。`),
    keywords: ensureArray(raw.keywords),
    painPoints,
    solutions,
    faq,
    relatedPostSlugs,
    body: raw.body || '',
    order: Number(raw.order || 0),
    enabledMarkets: ensureArray(raw.enabledMarkets),
    enabledIndustries: ensureArray(raw.enabledIndustries),
    type,
    updatedAt: String(raw.updatedAt || new Date().toISOString().slice(0, 10))
  };
}

function loadPosts() {
  const postsDir = path.join(cms, 'posts');
  return listJsonFiles(postsDir)
    .map((file) => {
      const raw = readJson(path.join(postsDir, file), {});
      const slug = slugify(raw.slug || file.replace(/\.json$/, ''));
      const body = raw.format === 'markdown' ? markdownToHtml(raw.body || '') : String(raw.body || '');
      const description = String(raw.description || stripHtml(body).slice(0, 120));
      return {
        slug,
        title: String(raw.title || slug),
        seoTitle: String(raw.seoTitle || raw.title || slug),
        description,
        pubDate: String(raw.pubDate || new Date().toISOString().slice(0, 10)),
        updatedAt: String(raw.updatedAt || raw.pubDate || new Date().toISOString().slice(0, 10)),
        tags: ensureArray(raw.tags),
        body,
        format: raw.format || 'html',
        status: raw.status || 'published',
        author: raw.author || 'AI外贸出海团队',
        category: raw.category || '博客',
        faq: normalizeFaq(raw.faq),
        relatedSlugs: ensureArray(raw.relatedSlugs),
        coverTitle: raw.coverTitle || raw.title || slug,
        sourceType: raw.sourceType || 'manual'
      };
    })
    .filter((post) => post.status !== 'draft')
    .sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
}

function loadEntities(type, fallback) {
  const dir = path.join(cms, type);
  const files = listJsonFiles(dir);
  if (!files.length) return fallback.map((item) => normalizeEntity(item, type.slice(0, -1)));
  return files.map((file) => normalizeEntity(readJson(path.join(dir, file), {}), type.slice(0, -1))).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh-CN'));
}

function ensureDomain(value) {
  const raw = String(value || '').trim();
  if (!raw) return defaultSite.domain;
  return raw.startsWith('http') ? raw : `https://${raw.replace(/^https?:\/\//, '')}`;
}

function baseHead({ site, title, description, pathname = '/', type = 'website', keywords = [], schema = [] }) {
  const canonical = new URL(pathname, ensureDomain(site.domain)).toString();
  const payloads = [
    { '@context': 'https://schema.org', '@type': type === 'article' ? 'Article' : 'WebSite', name: site.name, url: ensureDomain(site.domain), headline: title, description }
  ].concat(schema || []);
  return `
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<meta name="keywords" content="${escapeHtml(ensureArray(keywords).join(','))}" />
<link rel="canonical" href="${canonical}" />
<meta name="robots" content="index,follow,max-image-preview:large" />
<meta property="og:type" content="${type}" />
<meta property="og:site_name" content="${escapeHtml(site.name)}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${new URL('/assets/og-cover.svg', ensureDomain(site.domain)).toString()}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#0b1020" />
<link rel="icon" href="/assets/logo.svg" />
<link rel="stylesheet" href="/assets/styles.css" />
${payloads.map((payload) => `<script type="application/ld+json">${JSON.stringify(payload)}</script>`).join('\n')}`;
}

function siteHeader(site) {
  return `<header class="site-header"><div class="container inner"><a class="brand" href="/"><span class="brand-mark">7</span><span><span style="display:block">${escapeHtml(site.name)}</span><span class="tagline">SEO / GEO / WhatsApp / TikTok / 社媒矩阵</span></span></a><nav><ul><li><a href="/">首页</a></li><li><a href="/blog/">SEO文章</a></li><li><a href="/markets/">地区页</a></li><li><a href="/industries/">行业页</a></li><li><a href="/solutions/">组合页</a></li><li><a href="/admin/">后台</a></li></ul></nav></div></header>`;
}

function footer(site) {
  return `<footer class="footer"><div class="container footer-top"><div><h3>为 AI 外贸获客软件做长期排名，而不是只做一个好看页面</h3><p>${escapeHtml(site.footerBlurb || defaultSite.footerBlurb)}</p></div><div><h3>咨询入口</h3><ul class="check-list"><li><a href="${escapeHtml(site.telegram)}" target="_blank" rel="noopener">Telegram</a></li><li><a href="${escapeHtml(site.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></li><li>微信：${escapeHtml(site.wechat)}</li><li>邮箱：${escapeHtml(site.email)}</li></ul></div><div><h3>推荐入口</h3><div class="pill-list">${ensureArray(site.externalLinks).map((link) => `<a class="tag-pill" target="_blank" rel="noopener" href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`).join('')}</div></div></div><div class="container"><p class="muted">© <span id="year"></span> ${escapeHtml(site.companyName || site.name)}. ${escapeHtml(site.description)}</p></div></footer>`;
}

function floatingBar(site) {
  return `<div class="floating-bar"><a href="${escapeHtml(site.telegram)}" target="_blank" rel="noopener">Telegram</a><a href="${escapeHtml(site.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a><span>微信：${escapeHtml(site.wechat)}</span></div>`;
}

function leadForm(site, source, defaults = {}) {
  return `<div class="card lead-form" id="lead-form"><div class="section-head"><span class="eyebrow">领取方案 / 预约演示</span><h2>把流量导向能成交的沟通渠道</h2><p>无论客户来自 Google、AI 检索、TikTok、WhatsApp 广告还是文章页，都统一导入 CRM 并触达 Telegram / WhatsApp / 微信。</p></div><form data-source="${escapeHtml(source)}"><div class="two-col"><input name="name" placeholder="姓名 / 公司" required><input name="contact" placeholder="WhatsApp / Telegram / 邮箱" required></div><div class="two-col" style="margin-top:12px"><input name="industry" value="${escapeHtml(defaults.industry || '')}" placeholder="行业，例如 机械 / 美妆 / 电子"><input name="market" value="${escapeHtml(defaults.market || '')}" placeholder="地区，例如 中东 / 东南亚 / 欧美"></div><textarea name="message" placeholder="你想推广什么产品？现在主要卡在哪一步？" style="margin-top:12px"></textarea><div style="margin-top:16px;display:flex;gap:12px;flex-wrap:wrap"><button class="btn primary" type="submit">提交线索</button><a class="btn secondary" target="_blank" rel="noopener" href="${escapeHtml(site.whatsapp)}">直接 WhatsApp</a><a class="btn secondary" target="_blank" rel="noopener" href="${escapeHtml(site.telegram)}">直接 Telegram</a></div><p class="lead-status muted" style="margin-top:12px"></p></form></div>`;
}

function articleCard(post) {
  return `<article class="card"><p style="font-size:13px;color:#9fb4cd">${escapeHtml(post.pubDate)}</p><h3 style="font-size:24px">${escapeHtml(post.title)}</h3><p>${escapeHtml(post.description)}</p><div class="pill-list">${post.tags.slice(0, 4).map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}</div><a class="btn secondary" href="/blog/${post.slug}/">阅读文章</a></article>`;
}

function entityCard(basePath, item, label) {
  return `<article class="card"><p class="eyebrow">${escapeHtml(label)}</p><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><div class="pill-list">${item.keywords.slice(0, 3).map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}</div><a class="btn secondary" href="${basePath}${item.slug}/">查看页面</a></article>`;
}

function renderFaqSection(faq) {
  const items = normalizeFaq(faq || []);
  if (!items.length) return '';
  return `<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">FAQ</span><h2>页面常见问题</h2></div><div class="grid">${items.map((item) => `<div class="card"><h3 style="font-size:22px">${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></div>`).join('')}</div></div></section>`;
}

function homePage(site, posts, markets, industries, combos) {
  const latest = posts.slice(0, 6);
  const faq = normalizeFaq(site.faq, defaultSite.faq);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
  };
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: site.title, description: site.description, pathname: '/', keywords: site.keywords, schema: [faqSchema] })}</head><body>${siteHeader(site)}<main>
<section class="section"><div class="container hero-grid"><div><span class="eyebrow">长期SEO/GEO获客站 · Cloudflare Pages 可部署</span><h1>${escapeHtml(site.heroTitle || defaultSite.heroTitle)}<br>${escapeHtml(site.heroSubtitle || defaultSite.heroSubtitle)}</h1><p>${escapeHtml(site.heroDescription || defaultSite.heroDescription)}</p><div class="btns" style="margin-top:20px;"><a class="btn primary" href="#lead-form">${escapeHtml(site.ctaPrimary || defaultSite.ctaPrimary)}</a><a class="btn secondary" href="/blog/">${escapeHtml(site.ctaSecondary || defaultSite.ctaSecondary)}</a></div><div class="stats"><div class="stat"><b>TikTok</b><span class="muted">矩阵 / 强私 / AI智播</span></div><div class="stat"><b>WhatsApp</b><span class="muted">采集 / 筛选 / 群发 / 广告</span></div><div class="stat"><b>社媒矩阵</b><span class="muted">FB / INS / TG / YT / Google</span></div><div class="stat"><b>SEO + GEO</b><span class="muted">内容收录 / AI检索 / 线索转化</span></div></div></div><div class="card hero-panel"><h3>现在已经升级成完整批量页面系统</h3><ul class="check-list"><li>后台可管理文章、行业页、地区页</li><li>可批量生成行业 x 地区组合页</li><li>静态URL稳定，更利于搜索引擎与AI抓取</li><li>自动更新 sitemap、rss、llms.txt、search-index</li><li>线索仍统一进入 CRM 和 Telegram 通知</li></ul></div></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">产品能力总览</span><h2>围绕“AI外贸获客软件”聚焦，不放无关内容</h2><p>站内文案与信息架构只围绕获客软件能力：TikTok矩阵、WhatsApp闭环、社媒AI矩阵、Google SEO、AI广告、AI客服。</p></div><div class="two-col">${site.products.map((item) => `<article class="card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><ul class="check-list">${ensureArray(item.bullets).map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul></article>`).join('')}</div></div></section>
<section class="section"><div class="container three-col"><div class="card"><h3>${markets.length}</h3><p>地区页</p></div><div class="card"><h3>${industries.length}</h3><p>行业页</p></div><div class="card"><h3>${combos.length}</h3><p>行业 x 地区组合页</p></div></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">文章模块</span><h2>后台发布后自动生成的SEO文章</h2></div><div class="article-grid">${latest.map((post) => articleCard(post)).join('')}</div></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">行业与地区目录</span><h2>从后台批量生成的长尾入口</h2></div><div class="two-col"><div><h3 style="margin-bottom:12px">重点地区页</h3><div class="grid">${markets.slice(0, 3).map((item) => entityCard('/markets/', item, '地区页')).join('')}</div></div><div><h3 style="margin-bottom:12px">重点行业页</h3><div class="grid">${industries.slice(0, 3).map((item) => entityCard('/industries/', item, '行业页')).join('')}</div></div></div></div></section>
<section class="section"><div class="container two-col"><div><div class="section-head"><span class="eyebrow">FAQ</span><h2>你最关心的问题</h2></div><div class="grid">${faq.map((item) => `<div class="card"><h3 style="font-size:22px">${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></div>`).join('')}</div></div>${leadForm(site, 'homepage')}</div></section>
</main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function blogIndexPage(site, posts) {
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: `${site.name}博客 | SEO文章中心`, description: '围绕 AI外贸获客软件的 SEO、GEO、TikTok、WhatsApp、社媒矩阵、AI广告文章中心。', pathname: '/blog/', keywords: site.keywords })}</head><body>${siteHeader(site)}<main><section class="section"><div class="container"><div class="section-head"><span class="eyebrow">SEO内容中心</span><h1>SEO文章中心</h1><p>这些文章由后台 CMS 驱动，提交到 GitHub 后由 Cloudflare Pages 自动构建成独立静态 URL。</p></div><div class="article-grid">${posts.map((post) => articleCard(post)).join('')}</div></div></section></main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function articlePage(site, post, relatedPosts) {
  const faqSchema = post.faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faq.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }] : [];
  const breadcrumbs = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: '首页', item: ensureDomain(site.domain) },
    { '@type': 'ListItem', position: 2, name: '博客', item: new URL('/blog/', ensureDomain(site.domain)).toString() },
    { '@type': 'ListItem', position: 3, name: post.title, item: new URL(`/blog/${post.slug}/`, ensureDomain(site.domain)).toString() }
  ] }];
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: `${post.seoTitle} | ${site.name}`, description: post.description, pathname: `/blog/${post.slug}/`, type: 'article', keywords: post.tags, schema: breadcrumbs.concat(faqSchema) })}</head><body>${siteHeader(site)}<main><section class="section"><div class="container"><article class="card"><p class="eyebrow">${escapeHtml(post.category)} · ${escapeHtml(post.pubDate)}</p><h1>${escapeHtml(post.title)}</h1><p class="muted">作者：${escapeHtml(post.author)}</p><div class="pill-list">${post.tags.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}</div><div class="rich-text" style="margin-top:20px">${post.body}</div></article></div></section>${renderFaqSection(post.faq)}${relatedPosts.length ? `<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">相关文章</span><h2>继续扩展站内内链</h2></div><div class="article-grid">${relatedPosts.map((item) => articleCard(item)).join('')}</div></div></section>` : ''}<section class="section"><div class="container">${leadForm(site, `post:${post.slug}`)}</div></section></main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function listingPage(site, title, pathname, eyebrow, description, items, basePath, label) {
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: `${title} | ${site.name}`, description, pathname, keywords: site.keywords })}</head><body>${siteHeader(site)}<main><section class="section"><div class="container"><div class="section-head"><span class="eyebrow">${escapeHtml(eyebrow)}</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div><div class="three-col">${items.map((item) => entityCard(basePath, item, label)).join('')}</div></div></section></main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function relatedCards(items, basePath, label) {
  if (!items.length) return '';
  return `<div class="grid">${items.map((item) => entityCard(basePath, item, label)).join('')}</div>`;
}

function entityPage(site, item, pathname, kindLabel, oppositeLabel, relatedItems, relatedPosts) {
  const faqSchema = item.faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: item.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }] : [];
  const bodyHtml = item.body ? (/<[a-z][\s\S]*>/i.test(item.body) ? item.body : markdownToHtml(item.body)) : '';
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: `${item.seoTitle} | ${site.name}`, description: item.description, pathname, keywords: item.keywords.concat(site.keywords), schema: faqSchema })}</head><body>${siteHeader(site)}<main>
<section class="section"><div class="container hero-grid"><div><span class="eyebrow">${escapeHtml(kindLabel)}</span><h1>${escapeHtml(item.title)}</h1><p>${escapeHtml(item.summary || item.description)}</p><div class="pill-list">${item.keywords.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}</div><div class="btns" style="margin-top:18px"><a class="btn primary" href="#lead-form">获取方案</a><a class="btn secondary" href="/blog/">查看SEO文章</a></div></div><div class="card"><h3>推荐打法</h3><ul class="check-list">${(item.solutions.length ? item.solutions : ['TikTok矩阵拓客','WhatsApp私域承接','社媒AI矩阵霸屏','Google SEO与外链','AI广告二筛']).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul></div></div></section>
<section class="section"><div class="container two-col"><div class="card"><h2>常见痛点</h2><ul class="check-list">${(item.painPoints.length ? item.painPoints : ['流量来了但不转化','广告投入高但ROI低','搜索排名上不去']).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul></div><div class="card"><h2>你可以怎么做</h2><ul class="check-list">${(item.solutions.length ? item.solutions : ['首页 + 文章页 + 行业页 + 地区页协同布局','所有页面统一导向WhatsApp / Telegram / 微信','内容和广告一起配合']).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul></div></div></section>
${bodyHtml ? `<section class="section"><div class="container"><article class="card rich-text">${bodyHtml}</article></div></section>` : ''}
${relatedItems.length ? `<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">${escapeHtml(oppositeLabel)}</span><h2>可继续拓展的关联页面</h2></div>${relatedCards(relatedItems, oppositeLabel === '相关地区页' ? '/markets/' : '/industries/', oppositeLabel)}</div></section>` : ''}
${relatedPosts.length ? `<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">相关文章</span><h2>围绕该主题继续扩展内链</h2></div><div class="article-grid">${relatedPosts.map((post) => articleCard(post)).join('')}</div></div></section>` : ''}
${renderFaqSection(item.faq)}
<section class="section"><div class="container">${leadForm(site, `${item.type}:${item.slug}`, item.type === 'industry' ? { industry: item.title } : { market: item.title })}</div></section>
</main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function comboIndexPage(site, combos) {
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: `行业 x 地区组合页 | ${site.name}`, description: '由后台批量生成的行业与地区组合长尾页面，适合铺关键词和承接高意向搜索流量。', pathname: '/solutions/', keywords: site.keywords })}</head><body>${siteHeader(site)}<main><section class="section"><div class="container"><div class="section-head"><span class="eyebrow">组合页矩阵</span><h1>行业 x 地区批量页</h1><p>后台维护行业和地区数据后，构建脚本会自动生成组合长尾页。</p></div><div class="three-col">${combos.map((combo) => `<article class="card"><p class="eyebrow">组合页</p><h3>${escapeHtml(combo.title)}</h3><p>${escapeHtml(combo.description)}</p><a class="btn secondary" href="${combo.path}">查看页面</a></article>`).join('')}</div></div></section></main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function comboPage(site, combo, relatedPosts) {
  const faq = combo.faq.length ? combo.faq : [
    { question: `${combo.industry.title}在${combo.market.title}适合先做什么？`, answer: '建议先做可收录的行业+地区页面，再用 TikTok、WhatsApp 和社媒矩阵承接线索。' },
    { question: '这类页面能直接带来询盘吗？', answer: '可以。页面的目标不是展示炫技，而是覆盖长尾搜索并统一导向 WhatsApp、Telegram 和微信。' }
  ];
  const faqSchema = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }];
  return `<!doctype html><html lang="zh-CN"><head>${baseHead({ site, title: `${combo.title} | ${site.name}`, description: combo.description, pathname: combo.path, keywords: combo.keywords, schema: faqSchema })}</head><body>${siteHeader(site)}<main>
<section class="section"><div class="container hero-grid"><div><span class="eyebrow">组合长尾页</span><h1>${escapeHtml(combo.title)}</h1><p>${escapeHtml(combo.description)}</p><div class="pill-list">${combo.keywords.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}</div><div class="btns" style="margin-top:18px"><a class="btn primary" href="#lead-form">获取${escapeHtml(combo.market.title)}方案</a><a class="btn secondary" href="/solutions/">返回组合目录</a></div></div><div class="card"><h3>推荐执行路径</h3><ol class="check-list"><li>用该组合页覆盖“行业 + 地区 + 获客软件/方案”搜索词</li><li>用文章页解释具体打法和案例</li><li>用 WhatsApp / Telegram 承接咨询</li><li>用 CRM 留档并持续跟进</li></ol></div></div></section>
<section class="section"><div class="container two-col"><div class="card"><h2>${escapeHtml(combo.industry.title)} 的核心痛点</h2><ul class="check-list">${combo.industry.painPoints.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul></div><div class="card"><h2>${escapeHtml(combo.market.title)} 的推荐渠道</h2><ul class="check-list">${combo.market.solutions.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul></div></div></section>
<section class="section"><div class="container"><article class="card rich-text"><h2>${escapeHtml(combo.title)}怎么布局更容易收录</h2><p>先用地区页解释该市场的渠道与转化方式，再用行业页解释产品和决策流程，最后用组合页把这两个实体连接起来，形成更强的长尾搜索覆盖。</p><h3>内容建议</h3><ul><li>标题明确包含行业词、地区词、AI外贸获客软件词</li><li>首段直接讲适用人群、渠道和转化目标</li><li>加入 WhatsApp、Telegram、微信 CTA</li><li>内链到相关文章、行业页、地区页</li></ul><h3>获客建议</h3><p>如果你在 ${escapeHtml(combo.market.title)} 推 ${escapeHtml(combo.industry.title)}，推荐把 TikTok矩阵、WhatsApp承接、Google SEO 和 AI广告组合起来，而不是只靠单一投放渠道。</p></article></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">相关文章</span><h2>继续扩展站内权重传递</h2></div><div class="article-grid">${relatedPosts.map((post) => articleCard(post)).join('')}</div></div></section>
${renderFaqSection(faq)}
<section class="section"><div class="container">${leadForm(site, `combo:${combo.industry.slug}:${combo.market.slug}`, { industry: combo.industry.title, market: combo.market.title })}</div></section>
</main>${footer(site)}${floatingBar(site)}<script src="/assets/site.js"></script></body></html>`;
}

function xmlEscape(value) {
  return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function writeFile(relativePath, contents) {
  const target = path.join(dist, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}

function buildSearchIndex(site, posts, markets, industries, combos) {
  return JSON.stringify({
    site: { name: site.name, domain: ensureDomain(site.domain) },
    posts: posts.map((post) => ({ type: 'post', slug: post.slug, path: `/blog/${post.slug}/`, title: post.title, description: post.description, tags: post.tags, pubDate: post.pubDate, text: stripHtml(post.body).slice(0, 2000) })),
    markets: markets.map((item) => ({ type: 'market', slug: item.slug, path: `/markets/${item.slug}/`, title: item.title, description: item.description, keywords: item.keywords })),
    industries: industries.map((item) => ({ type: 'industry', slug: item.slug, path: `/industries/${item.slug}/`, title: item.title, description: item.description, keywords: item.keywords })),
    combos: combos.map((item) => ({ type: 'combo', slug: `${item.industry.slug}-${item.market.slug}`, path: item.path, title: item.title, description: item.description, keywords: item.keywords }))
  }, null, 2);
}

function buildSitemap(site, urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${xmlEscape(new URL(url, ensureDomain(site.domain)).toString())}</loc></url>`).join('\n')}\n</urlset>`;
}

function buildRss(site, posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${xmlEscape(site.name)}</title><link>${xmlEscape(ensureDomain(site.domain))}</link><description>${xmlEscape(site.description)}</description>${posts.map((post) => `<item><title>${xmlEscape(post.title)}</title><link>${xmlEscape(new URL(`/blog/${post.slug}/`, ensureDomain(site.domain)).toString())}</link><pubDate>${new Date(post.pubDate).toUTCString()}</pubDate><description>${xmlEscape(post.description)}</description></item>`).join('')}</channel></rss>`;
}

function buildLlms(site, urls) {
  return ['# AI外贸获客软件站点地图', `site: ${ensureDomain(site.domain)}`, `title: ${site.title}`, 'paths:', ...urls].join('\n');
}

function buildCombos(site, markets, industries) {
  const combos = [];
  for (const industry of industries) {
    const allowedMarkets = industry.enabledMarkets.length ? industry.enabledMarkets : markets.map((item) => item.slug);
    for (const market of markets) {
      const allowedIndustries = market.enabledIndustries.length ? market.enabledIndustries : industries.map((item) => item.slug);
      if (!allowedMarkets.includes(market.slug) || !allowedIndustries.includes(industry.slug)) continue;
      const title = `${industry.title}在${market.title}的AI外贸获客方案`;
      combos.push({
        industry,
        market,
        title,
        description: `${industry.title}做 ${market.title} 市场时，可结合 TikTok矩阵、WhatsApp私域、社媒AI矩阵、Google SEO 和 AI广告，把搜索流量与投放流量统一沉淀成线索。`,
        path: `/solutions/${industry.slug}/${market.slug}/`,
        keywords: [industry.title, market.title, 'AI外贸获客软件', 'WhatsApp获客', 'TikTok矩阵'],
        faq: normalizeFaq(industry.faq.concat(market.faq))
      });
    }
  }
  return combos;
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(src, dist, { recursive: true });
if (fs.existsSync(cms)) fs.cpSync(cms, path.join(dist, 'cms'), { recursive: true });

const siteJson = readJson(path.join(cms, 'site.json'), {});
const site = {
  ...defaultSite,
  ...siteJson,
  domain: ensureDomain(siteJson.domain || defaultSite.domain)
};
site.keywords = ensureArray(site.keywords);
site.products = Array.isArray(site.products) && site.products.length ? site.products : defaultSite.products;
site.externalLinks = Array.isArray(site.externalLinks) && site.externalLinks.length ? site.externalLinks : defaultSite.externalLinks;
site.faq = normalizeFaq(site.faq, defaultSite.faq);

const posts = loadPosts();
const markets = loadEntities('markets', defaultSite.markets);
const industries = loadEntities('industries', defaultSite.industries);
const combos = buildCombos(site, markets, industries);
const postMap = new Map(posts.map((post) => [post.slug, post]));
const marketMap = new Map(markets.map((item) => [item.slug, item]));
const industryMap = new Map(industries.map((item) => [item.slug, item]));
const allUrls = ['/', '/blog/', '/markets/', '/industries/', '/solutions/'];

writeFile('index.html', homePage(site, posts, markets, industries, combos));
writeFile('blog/index.html', blogIndexPage(site, posts));
writeFile('markets/index.html', listingPage(site, '地区页目录', '/markets/', '地区SEO页', '围绕重点市场批量生成的SEO/GEO页面，便于持续扩充中东、东南亚、欧美等区域关键词。', markets, '/markets/', '地区页'));
writeFile('industries/index.html', listingPage(site, '行业页目录', '/industries/', '行业SEO页', '围绕机械、美妆、电子等重点行业批量生成的SEO/GEO页面，适合持续铺长尾需求词。', industries, '/industries/', '行业页'));
writeFile('solutions/index.html', comboIndexPage(site, combos));

for (const post of posts) {
  const relatedPosts = post.relatedSlugs.map((slug) => postMap.get(slug)).filter(Boolean);
  writeFile(`blog/${post.slug}/index.html`, articlePage(site, post, relatedPosts));
  allUrls.push(`/blog/${post.slug}/`);
}

for (const market of markets) {
  const relatedIndustries = industries.filter((item) => !market.enabledIndustries.length || market.enabledIndustries.includes(item.slug));
  const relatedPosts = market.relatedPostSlugs.map((slug) => postMap.get(slug)).filter(Boolean);
  writeFile(`markets/${market.slug}/index.html`, entityPage(site, market, `/markets/${market.slug}/`, '地区页', '相关行业页', relatedIndustries, relatedPosts));
  allUrls.push(`/markets/${market.slug}/`);
}

for (const industry of industries) {
  const relatedMarkets = markets.filter((item) => !industry.enabledMarkets.length || industry.enabledMarkets.includes(item.slug));
  const relatedPosts = industry.relatedPostSlugs.map((slug) => postMap.get(slug)).filter(Boolean);
  writeFile(`industries/${industry.slug}/index.html`, entityPage(site, industry, `/industries/${industry.slug}/`, '行业页', '相关地区页', relatedMarkets, relatedPosts));
  allUrls.push(`/industries/${industry.slug}/`);
}

for (const combo of combos) {
  const relatedPosts = posts.filter((post) => {
    const tags = post.tags.join(' ');
    return tags.includes(combo.industry.title.slice(0, 2)) || tags.includes(combo.market.title.slice(0, 2)) || post.title.includes(combo.industry.title.slice(0, 2)) || post.title.includes(combo.market.title.slice(0, 2));
  }).slice(0, 6);
  writeFile(`${combo.path.replace(/^\//, '')}index.html`, comboPage(site, combo, relatedPosts));
  allUrls.push(combo.path);
}

writeFile('search-index.json', buildSearchIndex(site, posts, markets, industries, combos));
writeFile('sitemap.xml', buildSitemap(site, allUrls));
writeFile('rss.xml', buildRss(site, posts));
writeFile('llms.txt', buildLlms(site, allUrls));
