import { sanitizeInput, isValidUsername } from '../utils/sanitize';

// Tests for the security helpers in utils/sanitize.js.
describe('Security helpers - clean user input and validate usernames to prevent XSS', () => {
    test('sanitizeInput removes HTML and script characters', () => {
        // Clean a typical XSS attack string
        const result = sanitizeInput('<script>alert("hacked")</script>');
        expect(result).toBe('scriptalert(hacked)/script');
    });

    test('sanitizeInput trims spaces and keeps normal text the same', () => {
        // Clean a normal value with extra spaces
        const result = sanitizeInput('  Brazil  ');
        expect(result).toBe('Brazil');
    });

    test('isValidUsername accepts letters, numbers and underscores', () => {
        expect(isValidUsername('nick_123')).toBe(true);
    });

    test('isValidUsername rejects HTML, spaces and usernames that are too short', () => {
        expect(isValidUsername('<b>nick</b>')).toBe(false);
        expect(isValidUsername('nick ferreira')).toBe(false);
        expect(isValidUsername('ab')).toBe(false);
    });
}); 