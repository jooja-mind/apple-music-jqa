import { JqaClient } from 'jooja-quick-auth';

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

async function main() {
  const uuid = requiredEnv('JQA_UUID');
  const secret = requiredEnv('JQA_SECRET');
  const providerId = process.env.JQA_PROVIDER || 'applemusic';
  const baseUrl = process.env.JQA_BASE_URL; // optional

  const client = new JqaClient({ uuid, secret, baseUrl });

  // Apple Music needs TWO tokens:
  // - accessToken: Developer Token (JWT)
  // - musicUserToken: Music User Token
  const token = await client.tokenAccess({
    providerId,
    minTtlSec: 120
  });

  const developerToken = token.accessToken;
  const musicUserToken = token.musicUserToken;

  if (!developerToken) throw new Error('JQA did not return accessToken (developer token).');
  if (!musicUserToken) throw new Error('JQA did not return musicUserToken. Reconnect Apple Music in JQA.');

  const res = await fetch('https://api.music.apple.com/v1/me/storefront', {
    headers: {
      Authorization: `Bearer ${developerToken}`,
      'Music-User-Token': musicUserToken
    }
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Apple Music API failed: ${res.status} ${text}`);
  }

  const json = JSON.parse(text);
  const storefront = json?.data?.[0];

  if (!storefront) {
    console.log('No storefront returned. Raw response:', json);
    return;
  }

  console.log(`Your Apple Music storefront: ${storefront.id}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
