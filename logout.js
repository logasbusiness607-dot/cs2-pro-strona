// Wylogowanie
import { baseUrl, clearSession, redirect } from './_lib.js';

export default function handler(req, res) {
  clearSession(res);
  redirect(res, `${baseUrl(req)}/`);
}
