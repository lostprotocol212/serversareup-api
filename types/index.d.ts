export interface SauClientOptions {
  apiToken?: string;
  apiBase?: string;
  timeoutMs?: number;
}

export interface SauInstance {
  id: string;
  name: string;
  status: string;
  publicIp?: string | null;
  hostname?: string | null;
  selectedOs?: string | null;
}

export interface SauApiClient {
  getVersion(): Promise<Record<string, unknown>>;
  getCatalog(opts?: { format?: 'json' | 'toon' }): Promise<string | Record<string, unknown>>;
  listInstances(): Promise<{ instances: SauInstance[]; total?: number }>;
}

export declare function createSauClient(opts?: SauClientOptions): SauApiClient;
