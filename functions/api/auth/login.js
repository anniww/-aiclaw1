import { json } from '../../_utils.js';

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  if (!env.ADMIN_USERNAME || !env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) {
    return json({ error: '后台环境变量未配置' }, { status: 500 });
  }
  if (body.username !== env.ADMIN_USERNAME || body.password !== env.ADMIN_PASSWORD) {
    return json({ error: '账号或密码错误' }, { status: 401 });
  }
  return json({ ok: true }, {
    headers: {
      'Set-Cookie': `admin_auth=${encodeURIComponent(env.ADMIN_SESSION_SECRET)}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax; Secure`
    }
  });
}
