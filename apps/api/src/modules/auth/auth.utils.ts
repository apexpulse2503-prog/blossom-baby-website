import { createHash, randomBytes } from 'node:crypto';

export const opaqueToken = () => randomBytes(48).toString('base64url');
export const hashToken = (value: string) =>
  createHash('sha256').update(value).digest('hex');
export const hashIp = (value: string) =>
  createHash('sha256').update(`blossom-baby:${value}`).digest('hex');
