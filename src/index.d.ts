/**
 * upstash-sdk TypeScript declarations
 */
export interface UpstashOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Upstash {
  constructor(options?: UpstashOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Upstash;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
