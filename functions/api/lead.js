import { json } from '../_utils.js';

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || '').trim();
  const contact = String(body.contact || '').trim();

  if (!name || !contact) {
    return json({ error: 'name 和 contact 必填' }, { status: 400 });
  }

  if (env.DB) {
    await env.DB
      .prepare(
        "INSERT INTO leads (name, contact, industry, market, message, source, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, datetime('now'))"
      )
      .bind(
        name,
        contact,
        body.industry || '',
        body.market || '',
        body.message || '',
        body.source || 'website'
      )
      .run();
  }

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    const text = [
      '【新官网线索】',
      `姓名：${name}`,
      `联系方式：${contact}`,
      `行业：${body.industry || '-'}`,
      `市场：${body.market || '-'}`,
      `来源：${body.source || 'website'}`,
      `需求：${body.message || '-'}`,
    ].join('\n');

    await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text })
    }).catch(() => null);
  }

  return json({ ok: true });
}
