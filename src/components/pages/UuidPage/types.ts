export type UuidVersion = 'v1' | 'v4' | 'v6' | 'v7';

export interface UuidResult {
  id: string;
  uuid: string;
  version: UuidVersion;
  timestamp: string;
}
