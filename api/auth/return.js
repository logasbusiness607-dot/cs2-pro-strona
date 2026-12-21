// Krok 2: Steam odsyła gracza tutaj. Serwer pyta Steama, czy logowanie jest prawdziwe,
// a dopiero potem tworzy sesję. Bez tego sprawdzenia każdy mógłby podać cudzy SteamID.
import { baseUrl, redirect, setSession } from '../_lib.js';

export default async function handler(req, res) {
  const base = baseUrl(req);
  const q = new URL(req.url, base).searchParams;

  try {
    if (q.get('openid.mode') !== 'id_res') throw new Error('anulowano');

    // Odpowiedź musi wracać na nasz adres
    const returnTo = q.get('openid.return_to') || '';
    if (!returnTo.startsWith(`${base}/api/auth/return`)) throw new Error('zły return_to');

    // Weryfikacja u Steama
    const body = new URLSearchParams();
    for (const [k, v] of q) if (k.startsWith('openid.')) body.set(k, v);
    body.set('openid.mode', 'check_authentication');
    const check = await fetch('https://steamcommunity.com/openid/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    const text = await check.text();
    if (!/is_valid\s*:\s*true/.test(text)) throw new Error('Steam nie potwierdził logowania');

    const m = (q.get('openid.claimed_id') || '').match(/^https:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/);
    if (!m) throw new Error('brak SteamID');
    const steamid = m[1];

    // Nick i avatar z Steam Web API (opcjonalnie, jeśli jest klucz)
    let name = 'Gracz', avatar = '', profile = `https://steamcommunity.com/profiles/${steamid}`;
    if (process.env.STEAM_API_KEY) {
      const r = await fetch(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${process.env.STEAM_API_KEY}&steamids=${steamid}`);
      const p = (await r.json())?.response?.players?.[0];
      if (p) { name = p.personaname; avatar = p.avatarfull; profile = p.profileurl; }
    }

    setSession(res, { steamid, name, avatar, profile });
    redirect(res, `${base}/#steam`);
  } catch (e) {
    console.error('Logowanie Steam:', e.message);
    redirect(res, `${base}/?login=blad#steam`);
  }
}
