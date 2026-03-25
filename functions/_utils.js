export function getCookie(request, name) {
  const cookie = request.headers.get('cookie') || '';
  const match = cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...(init.headers || {})
    }
  });
}

export function isAuthed(request, env) {
  const token = getCookie(request, 'admin_auth');
  return Boolean(token && env.ADMIN_SESSION_SECRET && token === env.ADMIN_SESSION_SECRET);
}

export function requireAuth(request, env) {
  if (!isAuthed(request, env)) return json({ error: 'Unauthorized' }, { status: 401 });
  return null;
}

export async function githubRequest(path, env, init = {}) {
  return fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      'User-Agent': 'aiclawchuhai-pages-cms',
      ...(init.headers || {})
    }
  });
}

export async function getRepoFile(filePath, env) {
  const res = await githubRequest(`/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${filePath}?ref=${env.GITHUB_BRANCH || 'main'}`, env);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub read failed: ${res.status}`);
  return res.json();
}

export function encodeBase64(content) {
  return btoa(unescape(encodeURIComponent(content)));
}

export function decodeBase64(content) {
  return content ? decodeURIComponent(escape(atob(content.replace(/\n/g, '')))) : '';
}

export async function saveRepoFile(filePath, content, message, env) {
  const existing = await getRepoFile(filePath, env);
  const payload = {
    message,
    branch: env.GITHUB_BRANCH || 'main',
    content: encodeBase64(content)
  };
  if (existing?.sha) payload.sha = existing.sha;
  const res = await githubRequest(`/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${filePath}`, env, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteRepoFile(filePath, message, env) {
  const existing = await getRepoFile(filePath, env);
  if (!existing?.sha) return { ok: true, skipped: true };
  const res = await githubRequest(`/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${filePath}`, env, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, sha: existing.sha, branch: env.GITHUB_BRANCH || 'main' })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
