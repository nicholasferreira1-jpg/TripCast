// Get the CSRF token for this browser session.
// A new random token is made the first time, then reused until the tab is closed.
export function getCsrfToken() {
  let token = sessionStorage.getItem('csrfToken');

  if (!token) {
    token = crypto.randomUUID();
    sessionStorage.setItem('csrfToken', token);
  }

  return token;
}

// Check that the token sent with a form matches the one saved for this session
export function isValidCsrfToken(token) {
  return Boolean(token) && token === sessionStorage.getItem('csrfToken');
}