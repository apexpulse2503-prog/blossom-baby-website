import Redis from 'ioredis';

const redisUrl = process.env.STAGING_REDIS_URL;
if (!redisUrl) throw new Error('STAGING_REDIS_URL is required; this script never falls back to REDIS_URL.');
const client = new Redis(redisUrl, { connectTimeout: 10_000, maxRetriesPerRequest: 1 });
const key = `blossom:staging:verify:${Date.now()}`;
try {
  if (await client.ping() !== 'PONG') throw new Error('Redis PING failed');
  await client.set(key, 'ok', 'EX', 60);
  if (await client.get(key) !== 'ok') throw new Error('Redis read/write verification failed');
  await client.del(key);
  console.log('Redis staging verification passed: ping, cache write/read/delete.');
} finally {
  await client.quit();
}
