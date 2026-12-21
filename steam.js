// Krok 1: wysyła gracza na stronę logowania Steama (OpenID 2.0)
import { baseUrl, redirect } from '../_lib.js';

export default function handler(req, res) {
  const base = baseUrl(req);
  const params = new URLSearchParams({
    'openid.ns': 'http://specs.openid.net/auth/2.0',
    'openid.mode': 'checkid_setup',
    'openid.return_to': `${base}/api/auth/return`,
    'openid.realm': `${base}/`,
    'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
    'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
  });
  redirect(res, `https://steamcommunity.com/openid/login?${params}`);
}
