// Remove characters that could be used to inject HTML or JavaScript (XSS),
// and trim extra spaces from the start and end
export function sanitizeInput(value) {
  return value.replace(/[<>"'`&]/g, '').trim();
}

// Usernames may only use letters, numbers and underscores (3 to 20 characters)
export function isValidUsername(username) {
  return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}