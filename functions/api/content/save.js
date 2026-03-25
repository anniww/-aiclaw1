import { json, requireAuth, saveRepoFile } from '../../_utils.js';

const TYPE_MAP = {
  post: 'cms/posts',
  market: 'cms/markets',
  industry: 'cms/industries'
};

function parseFaq(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}

function parseList(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  return String(value || '').split(/\n|,/).map((item) => item.trim()).filter(Boolean);
}

export async function onRequestPost({ request, env }) {
  const denied = requireAuth(request, env);
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));

  try {
    if (body.type === 'site') {
      const content = {
        ...body.content,
        updatedAt: new Date().toISOString()
      };
      await saveRepoFile('cms/site.json', JSON.stringify(content, null, 2), 'update site settings from admin', env);
      return json({ ok: true, message: '站点设置已提交，Cloudflare Pages 将自动重建。' });
    }

    const targetDir = TYPE_MAP[body.type];
    if (!targetDir) return json({ error: '不支持的保存类型' }, { status: 400 });

    const slug = String(body.slug || '').trim();
    if (!slug) return json({ error: 'slug 不能为空' }, { status: 400 });

    if (body.type === 'post') {
      const content = {
        slug,
        title: body.title || '',
        seoTitle: body.seoTitle || body.title || '',
        description: body.description || '',
        pubDate: body.pubDate || new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
        tags: parseList(body.tags),
        format: body.format || 'html',
        status: body.status || 'published',
        category: body.category || '博客',
        author: body.author || 'AI外贸出海团队',
        body: body.body || '',
        faq: parseFaq(body.faq),
        relatedSlugs: parseList(body.relatedSlugs),
        sourceType: body.sourceType || 'manual'
      };
      await saveRepoFile(`${targetDir}/${slug}.json`, JSON.stringify(content, null, 2), `update post ${slug} from admin`, env);
      return json({ ok: true, message: '文章已提交，Cloudflare Pages 将自动重建静态页面。' });
    }

    const content = {
      slug,
      title: body.title || '',
      seoTitle: body.seoTitle || body.title || '',
      summary: body.summary || '',
      description: body.description || body.summary || '',
      keywords: parseList(body.keywords),
      painPoints: parseList(body.painPoints),
      solutions: parseList(body.solutions),
      relatedPostSlugs: parseList(body.relatedPostSlugs),
      faq: parseFaq(body.faq),
      body: body.body || '',
      order: Number(body.order || 0),
      enabledMarkets: body.type === 'industry' ? parseList(body.enabledMarkets) : undefined,
      enabledIndustries: body.type === 'market' ? parseList(body.enabledIndustries) : undefined,
      updatedAt: new Date().toISOString().slice(0, 10)
    };

    await saveRepoFile(`${targetDir}/${slug}.json`, JSON.stringify(content, null, 2), `update ${body.type} ${slug} from admin`, env);
    return json({ ok: true, message: `${body.type === 'market' ? '地区页' : '行业页'}已提交，Cloudflare Pages 将自动重建静态页面与组合页。` });
  } catch (error) {
    return json({ error: error.message || '保存失败' }, { status: 500 });
  }
}
