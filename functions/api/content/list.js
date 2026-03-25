import { decodeBase64, getRepoFile, githubRequest, json, requireAuth } from '../../_utils.js';

const COLLECTIONS = {
  posts: 'cms/posts',
  markets: 'cms/markets',
  industries: 'cms/industries'
};

async function loadCollection(type, env) {
  const basePath = COLLECTIONS[type];
  const res = await githubRequest(`/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${basePath}?ref=${env.GITHUB_BRANCH || 'main'}`, env);
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`读取 ${type} 失败`);
  const files = await res.json();
  const items = [];
  for (const item of files.filter((file) => file.name.endsWith('.json')).slice(0, 500)) {
    const file = await getRepoFile(`${basePath}/${item.name}`, env);
    const content = JSON.parse(decodeBase64(file?.content || '{}'));
    items.push({
      name: item.name.replace(/\.json$/, ''),
      slug: content.slug || item.name.replace(/\.json$/, ''),
      content,
      sha: file?.sha || ''
    });
  }
  items.sort((a, b) => String(a.content?.title || a.slug).localeCompare(String(b.content?.title || b.slug), 'zh-CN'));
  return items;
}

export async function onRequestGet({ request, env }) {
  const denied = requireAuth(request, env);
  if (denied) return denied;
  if (!env.GITHUB_TOKEN || !env.GITHUB_OWNER || !env.GITHUB_REPO) {
    return json({ error: 'GitHub 环境变量未配置' }, { status: 500 });
  }

  const url = new URL(request.url);
  const type = url.searchParams.get('type') || 'posts';

  try {
    if (type === 'site') {
      const file = await getRepoFile('cms/site.json', env);
      return json({ type, content: file ? JSON.parse(decodeBase64(file.content)) : null });
    }
    if (!COLLECTIONS[type]) return json({ error: '不支持的内容类型' }, { status: 400 });
    const items = await loadCollection(type, env);
    return json({ type, items });
  } catch (error) {
    return json({ error: error.message || '读取内容失败' }, { status: 500 });
  }
}
