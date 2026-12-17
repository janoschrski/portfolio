// Bestenliste für den Kamera Runner (liegt als kleine JSON-Datei im R2-Bucket)
import { json, doorWord, doorCookie } from '../../lib/auth.js';

const KEY = 'game/scores.json', MAX_FRAMES = 25 * 60 * 60; // höchstens 1 Stunde Timecode

async function load(env) {
  try { const o = await env.MEDIA.get(KEY); if (!o) return []; const a = await o.json(); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function clean(n) {
  return String(n || '').normalize('NFC').replace(/[^\p{L}\p{N} ._!?-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
}
const top5 = list => list.slice(0, 5).map(x => ({ name: x.name, score: x.score }));

export async function onRequestGet({ env }) {
  return json({ top: top5(await load(env)) });
}

export async function onRequestPost({ request, env }) {
  let b = {};
  try { b = await request.json(); } catch (e) {}
  const name = clean(b.name);
  if (!name) return json({ error: 'Bitte gib einen Namen ein.' }, 400);
  // Geheimes Wort statt Name: Tür zum Login öffnen, nichts speichern
  if (name.toLowerCase() === doorWord(env)) {
    return new Response(JSON.stringify({ door: true }), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'set-cookie': await doorCookie(env) } });
  }
  const score = Math.floor(Number(b.score));
  if (!(score > 0 && score < MAX_FRAMES)) return json({ error: 'Diese Zeit kann nicht stimmen.' }, 400);
  let list = await load(env);
  list.push({ name, score, at: Date.now() });
  list.sort((a, c) => c.score - a.score);
  list = list.slice(0, 50);
  await env.MEDIA.put(KEY, JSON.stringify(list), { httpMetadata: { contentType: 'application/json' } });
  const rank = list.findIndex(x => x.name === name && x.score === score) + 1;
  return json({ top: top5(list), rank });
}
