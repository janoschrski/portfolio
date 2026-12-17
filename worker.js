// Einstiegspunkt, wenn die Seite als Cloudflare Worker läuft (Adresse …workers.dev).
// Leitet /api/* und /media/* an die Funktionen weiter, alles andere sind die Dateien aus /public.
import * as health from './functions/api/health.js';
import * as login from './functions/api/login.js';
import * as content from './functions/api/content.js';
import * as upload from './functions/api/upload.js';
import * as uploadLarge from './functions/api/upload-large.js';
import * as usage from './functions/api/usage.js';
import * as unlock from './functions/api/unlock.js';
import * as contact from './functions/api/contact.js';
import * as inquiries from './functions/api/inquiries.js';
import * as publish from './functions/api/publish.js';
import * as scores from './functions/api/scores.js';
import { doorOk } from './lib/auth.js';
import * as media from './functions/media/[[path]].js';
import { renderPage, robots, sitemap } from './lib/seo.js';

const ROUTES = {
  '/api/health': health,
  '/api/login': login,
  '/api/content': content,
  '/api/upload': upload,
  '/api/upload-large': uploadLarge,
  '/api/usage': usage,
  '/api/unlock': unlock,
  '/api/contact': contact,
  '/api/inquiries': inquiries,
  '/api/publish': publish,
  '/api/scores': scores
};

function handlerFor(mod, method) {
  const m = method.charAt(0) + method.slice(1).toLowerCase();
  return mod['onRequest' + m] || mod.onRequest;
}

// YouTube-Vorschaubilder über den eigenen Server laden, damit Besucher ohne Klick keine Verbindung zu Google aufbauen.
async function ytThumb(id, request, ctx) {
  const cache = caches.default, key = new Request(new URL('/yt-thumb/' + id, request.url).toString());
  let res = await cache.match(key);
  if (res) return res;
  let up;
  try { up = await fetch('https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'); } catch (e) { up = null; }
  if (!up || !up.ok) return new Response('Nicht gefunden', { status: 404 });
  res = new Response(up.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=86400' } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) return renderPage(request, env);
    // Editor nur über die geheime Tür im Spiel erreichbar (sonst geht's zum Kamera Runner)
    if (/^\/edit(\.html)?\/?$/.test(url.pathname) && env.ADMIN_PASSWORD && !(await doorOk(request, env))) return Response.redirect(new URL('/spiel.html', url).toString(), 302);
    if (url.pathname === '/robots.txt') return robots(request);
    if (url.pathname === '/sitemap.xml') return sitemap(request);
    const yt = url.pathname.match(/^\/yt-thumb\/([\w-]{11})(?:\.jpg)?$/);
    if (yt) return ytThumb(yt[1], request, ctx);
    let mod = ROUTES[url.pathname.replace(/\/$/, '')], params = {};
    if (!mod && url.pathname.startsWith('/media/')) {
      mod = media;
      params.path = url.pathname.slice('/media/'.length).split('/').map(decodeURIComponent);
    }
    if (mod) {
      const h = handlerFor(mod, request.method === 'HEAD' ? 'GET' : request.method);
      if (!h) return new Response('Methode nicht erlaubt', { status: 405 });
      return h({ request, env, params, waitUntil: ctx.waitUntil.bind(ctx) });
    }
    return env.ASSETS.fetch(request);
  }
};
