// Zwraca zalogowanego gracza (albo null)
import { getSession } from './_lib.js';

export default function handler(req, res) {
  const s = getSession(req);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(s ? { steamid: s.steamid, name: s.name, avatar: s.avatar, profile: s.profile } : null));
}
