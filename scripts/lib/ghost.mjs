// Minimal Ghost Admin API client (no dependencies). The key is read from the environment
// and never printed. Docs: https://docs.ghost.org/admin-api/
import { createHmac } from 'node:crypto';

const b64url = (buf) => Buffer.from(buf).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

export function makeToken(adminKey, now = Math.floor(Date.now() / 1000)) {
  const [id, secret] = String(adminKey || '').split(':');
  if (!id || !secret) throw new Error('GHOST_ADMIN_API_KEY must look like <id>:<secret> (copy the Admin API key from the custom integration)');
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT', kid: id }));
  const payload = b64url(JSON.stringify({ iat: now, exp: now + 5 * 60, aud: '/admin/' }));
  const sig = b64url(createHmac('sha256', Buffer.from(secret, 'hex')).update(`${header}.${payload}`).digest());
  return `${header}.${payload}.${sig}`;
}

export class GhostAdmin {
  constructor(url, key) {
    if (!url) throw new Error('GHOST_ADMIN_API_URL is not set (example: https://cyberskolen.ghost.io)');
    this.base = url.replace(/\/+$/, '').replace(/\/ghost(\/api(\/admin)?)?$/, '') + '/ghost/api/admin';
    this.key = key;
    makeToken(key); // validate format early
  }

  async request(method, path, body) {
    for (let attempt = 1; ; attempt++) {
      const res = await fetch(this.base + path, {
        method,
        headers: {
          Authorization: `Ghost ${makeToken(this.key)}`,
          'Accept-Version': 'v5.0',
          'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (res.ok) return res.status === 204 ? null : res.json();
      const text = await res.text();
      if ((res.status === 429 || res.status >= 500) && attempt < 4) {
        await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
        continue;
      }
      let msg = text;
      try { const j = JSON.parse(text); msg = j.errors?.map((e) => [e.message, e.context].filter(Boolean).join(': ')).join('; ') || text; } catch {}
      throw new Error(`${method} ${path} -> ${res.status}: ${msg}`);
    }
  }

  // resource: 'posts' | 'pages'. Returns Map slug -> {id, slug, status, updated_at, codeinjection_foot}
  async findBySlugs(resource, slugs) {
    const found = new Map();
    const fields = 'id,slug,status,updated_at,codeinjection_foot,feature_image,og_image,twitter_image';
    for (let i = 0; i < slugs.length; i += 40) {
      const chunk = slugs.slice(i, i + 40);
      const filter = encodeURIComponent(`slug:[${chunk.join(',')}]`);
      const json = await this.request('GET', `/${resource}/?filter=${filter}&fields=${fields}&limit=100`);
      for (const item of json[resource]) found.set(item.slug, item);
    }
    return found;
  }

  // routes.yaml: Ghost keeps the active file and serves it back on GET.
  async getRoutes() {
    const res = await fetch(`${this.base}/settings/routes/yaml/`, {
      headers: { Authorization: `Ghost ${makeToken(this.key)}`, 'Accept-Version': 'v5.0' },
    });
    if (!res.ok) throw new Error(`GET /settings/routes/yaml/ -> ${res.status}: ${await res.text()}`);
    return res.text();
  }

  async uploadRoutes(yamlText) {
    const form = new FormData();
    form.append('routes', new Blob([yamlText], { type: 'text/yaml' }), 'routes.yaml');
    const res = await fetch(`${this.base}/settings/routes/yaml/`, {
      method: 'POST',
      headers: { Authorization: `Ghost ${makeToken(this.key)}`, 'Accept-Version': 'v5.0' },
      body: form,
    });
    if (!res.ok) {
      const text = await res.text();
      const hint = res.status === 403 ? ' (this Ghost site does not let integrations change routes; upload ghost/routes.yaml by hand in Settings → Labs)' : '';
      throw new Error(`POST /settings/routes/yaml/ -> ${res.status}: ${text}${hint}`);
    }
  }

  // Upload a picture (JPEG, PNG, SVG …) to Ghost's image store. Returns its public URL.
  async uploadImage(buffer, filename, type) {
    for (let attempt = 1; ; attempt++) {
      const form = new FormData();
      form.append('file', new Blob([buffer], { type }), filename);
      form.append('purpose', 'image');
      form.append('ref', filename);
      const res = await fetch(`${this.base}/images/upload/`, {
        method: 'POST',
        headers: { Authorization: `Ghost ${makeToken(this.key)}`, 'Accept-Version': 'v5.0' },
        body: form,
      });
      if (res.ok) return (await res.json()).images[0].url;
      const text = await res.text();
      if ((res.status === 429 || res.status >= 500) && attempt < 4) { await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt)); continue; }
      throw new Error(`POST /images/upload/ (${filename}) -> ${res.status}: ${text.slice(0, 300)}`);
    }
  }

  create(resource, doc) {
    return this.request('POST', `/${resource}/`, { [resource]: [doc] });
  }

  update(resource, id, doc) {
    return this.request('PUT', `/${resource}/${id}/`, { [resource]: [doc] });
  }
}
