// GitHub token storage. The token lives ONLY in this browser. By default it is
// kept in sessionStorage (cleared when the tab closes); the user may opt in to
// localStorage. Pagecraft has no server, so the token is sent only to GitHub.

const KEY = 'pc-gh-token';

export function getToken(): string | null {
  return sessionStorage.getItem(KEY) || localStorage.getItem(KEY);
}

export function setToken(token: string, remember: boolean) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(KEY, token);
}

export function clearToken() {
  sessionStorage.removeItem(KEY);
  localStorage.removeItem(KEY);
}

export const TOKEN_CREATE_URL =
  'https://github.com/settings/tokens?type=beta';
