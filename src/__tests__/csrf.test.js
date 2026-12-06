import { getCsrfToken, isValidCsrfToken } from '../utils/csrf';

// Tests for the CSRF helpers in utils/csrf.js.
describe('CSRF helpers - create a session token and reject forms without the right token', () => {
    beforeEach(() => {
        // Start every test with no saved token
        sessionStorage.clear();
    });

    test('creates a random token and saves it in sessionStorage', () => {
        const token = getCsrfToken();

        expect(token).toHaveLength(36);
        expect(sessionStorage.getItem('csrfToken')).toBe(token);
    });

    test('reuses the same token for the rest of the session', () => {
        // Act - ask for a token twice
        const firstToken = getCsrfToken();
        const secondToken = getCsrfToken();

        // Assert - both are the same token
        expect(secondToken).toBe(firstToken);
    });

    test('accepts the token saved for this session', () => {
        // Arrange - create the session token
        const token = getCsrfToken();

        // Assert - the matching token is valid
        expect(isValidCsrfToken(token)).toBe(true);
    });

    test('rejects a missing or wrong token, like one from a fake form on another site', () => {
        // Arrange - create the session token
        getCsrfToken();

        // Assert - an empty token and a made-up token are both rejected
        expect(isValidCsrfToken('')).toBe(false);
        expect(isValidCsrfToken('fake-token-from-another-site')).toBe(false);
    });
});
