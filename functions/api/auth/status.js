import { isAuthed, json } from '../../_utils.js';

export async function onRequestGet({ request, env }) {
  return json({ ok: true, authenticated: isAuthed(request, env) });
}
