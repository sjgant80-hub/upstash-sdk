/**
 * upstash-sdk · sovereign wrapper for Upstash
 * Database/Queue
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://upstash.com/docs/redis/features/restapi
 * Homepage: https://upstash.com
 */

export class Upstash {
  constructor({ apiKey, baseURL = 'https://upstash.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://upstash.com/docs/redis/features/restapi. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('upstash ' + res.status);
    return res.json();
  }
}

export default Upstash;

// Metadata
export const meta = {
  "name": "Upstash",
  "category": "Database/Queue",
  "homepage": "https://upstash.com",
  "docs_url": "https://upstash.com/docs/redis/features/restapi",
  "endpoints_count": 0
};
