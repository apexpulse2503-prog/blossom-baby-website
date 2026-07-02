import { hashIp, hashToken, opaqueToken } from './auth.utils';

describe('auth utilities', () => {
  it('creates opaque high-entropy tokens', () => {
    const first = opaqueToken();
    const second = opaqueToken();
    expect(first).toHaveLength(64);
    expect(first).not.toEqual(second);
  });

  it('hashes credentials deterministically without retaining the source', () => {
    expect(hashToken('secret')).toEqual(hashToken('secret'));
    expect(hashToken('secret')).not.toContain('secret');
    expect(hashIp('127.0.0.1')).not.toEqual(hashIp('127.0.0.2'));
  });
});
