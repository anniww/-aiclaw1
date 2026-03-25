import { json, requireAuth } from '../_utils.js';

export async function onRequestGet({ request, env }) {
  const denied = requireAuth(request, env);
  if (denied) return denied;
  if (!env.DB) return json({ items: [] });
  const out = await env.DB.prepare('SELECT id, name, contact, industry, market, message, source, created_at FROM leads ORDER BY id DESC LIMIT 200').all();
  return json({ items: out.results || [] });
}
