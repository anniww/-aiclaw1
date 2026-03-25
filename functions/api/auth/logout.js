import { json } from '../../_utils.js';

export async function onRequestPost() {
  return json({ ok: true }, {
    headers: {
      'Set-Cookie': 'admin_auth=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax; Secure'
    }
  });
}
