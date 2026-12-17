// Bestenliste für den Kamera Runner (liegt als kleine JSON-Datei im R2-Bucket)
import { json, doorWord, doorCookie, passwordOk, isAuthed } from '../../lib/auth.js';

const KEY = 'game/scores.json', MAX_FRAMES = 25 * 60 * 60; // höchstens 1 Stunde Timecode

async function load(env) {
  let a = [];
  try { const o = await env.MEDIA.get(KEY); if (o) { const j = await o.json(); if (Array.isArray(j)) a = j; } } catch (e) {}
  // Sicherheitsnetz: Einträge, die dem Passwort oder dem geheimen Wort entsprechen, nie anzeigen und beim nächsten Speichern entfernen
  const out = [];
  for (const x of a) if (!(await secretName(env, x.name))) out.push(x);
  return out;
}
async function secretName(env, name) {
  const n = String(name || '').trim();
  return n.toLowerCase() === doorWord(env) || (await passwordOk(env, n));
}
function clean(n) {
  return String(n || '').normalize('NFC').replace(/[^\p{L}\p{N} ._!?-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
}
const top5 = list => list.slice(0, 5).map(x => ({ name: x.name, score: x.score }));

export async function onRequestGet({ request, env }) {
  const all = new URL(request.url).searchParams.has('all');
  if (all) { // komplette Liste für den Editor
    if (!(await isAuthed(request, env))) return json({ error: 'Nicht angemeldet.' }, 401);
    return json({ all: (await load(env)).map(x => ({ name: x.name, score: x.score, at: x.at || 0 })) });
  }
  return json({ top: top5(await load(env)) });
}

// Editor: einzelnen Eintrag löschen ({name, score, at}) oder alles leeren ({all: true})
export async function onRequestDelete({ request, env }) {
  if (!(await isAuthed(request, env))) return json({ error: 'Nicht angemeldet.' }, 401);
  let b = {};
  try { b = await request.json(); } catch (e) {}
  let list = await load(env);
  if (b.all) list = [];
  else list = list.filter(x => !(x.name === b.name && x.score === b.score && (x.at || 0) === (b.at || 0)));
  await env.MEDIA.put(KEY, JSON.stringify(list), { httpMetadata: { contentType: 'application/json' } });
  return json({ all: list.map(x => ({ name: x.name, score: x.score, at: x.at || 0 })) });
}

export async function onRequestPost({ request, env }) {
  let b = {};
  try { b = await request.json(); } catch (e) {}
  const raw = String(b.name || '').trim(), name = clean(raw);
  if (!name) return json({ error: 'Bitte gib einen Namen ein.' }, 400);
  // Geheimes Wort oder versehentlich das Passwort statt Name: Tür zum Login öffnen, nichts speichern
  if (name.toLowerCase() === doorWord(env) || (await passwordOk(env, raw))) {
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
