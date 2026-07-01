import Redis from 'ioredis'

export const redis = new Redis(process.env.REDIS_URL as string, {
  maxRetriesPerRequest: null,
  retryStrategy: (times) => {
    // Stop retrying after 3 attempts
    if (times > 3) {
      return null;
    }
    return Math.min(times * 50, 2000);
  }
});

redis.on('error', (err) => {
  console.error('[Redis Error]', err.message);
});