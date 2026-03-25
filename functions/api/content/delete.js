import { deleteRepoFile, json, requireAuth } from '../../_utils.js';

const TYPE_MAP = {
  post: 'cms/posts',
  market: 'cms/markets',
  industry: 'cms/industries'
};

export async function onRequestPost({ request, env }) {
  const denied = requireAuth(request, env);
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  const slug = String(body.slug || '').trim();
  const basePath = TYPE_MAP[body.type || 'post'];
  if (!slug) return json({ error: 'slug 不能为空' }, { status: 400 });
  if (!basePath) return json({ error: '不支持的删除类型' }, { status: 400 });

  try {
    await deleteRepoFile(`${basePath}/${slug}.json`, `delete ${body.type || 'post'} ${slug} from admin`, env);
    return json({ ok: true, message: '内容已删除，Cloudflare Pages 将自动重建。' });
  } catch (error) {
    return json({ error: error.message || '删除失败' }, { status: 500 });
  }
}
