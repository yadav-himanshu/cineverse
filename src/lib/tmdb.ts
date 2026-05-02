import https from 'node:https';

const TMDB_BASE = 'api.themoviedb.org';

export const IMAGE_BASE = 'https://image.tmdb.org/t/p';

// Persistent agent to reuse connections (often bypasses ISP resets)
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 10,
  timeout: 10000,
});

export async function tmdbFetch(endpoint: string, retries = 3): Promise<any> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN?.trim();

  if (!token) {
    throw new Error('MISSING_TMDB_TOKEN');
  }

  const attempt = async (remaining: number): Promise<any> => {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: TMDB_BASE,
        path: `/3${endpoint}`,
        method: 'GET',
        agent, // Use persistent agent
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/json',
        },
        timeout: 10000,
      };

      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            try { resolve(JSON.parse(data)); } catch (e) { reject(new Error('JSON_PARSE_ERROR')); }
          } else {
            reject(new Error(`API_STATUS_${res.statusCode}`));
          }
        });
      });

      req.on('error', async (error: any) => {
        // If it's a reset and we have retries, wait and try again
        if ((error.code === 'ECONNRESET' || error.code === 'ETIMEDOUT') && remaining > 0) {
          console.warn(`TMDB Retry (${retries - remaining + 1}/${retries}) for ${endpoint} due to ${error.code}`);
          await new Promise(r => setTimeout(r, 1000));
          resolve(attempt(remaining - 1));
        } else {
          console.error(`TMDB Final Failure (${endpoint}):`, error.message);
          reject(error);
        }
      });

      req.on('timeout', () => {
        req.destroy();
      });

      req.end();
    });
  };

  return attempt(retries);
}
