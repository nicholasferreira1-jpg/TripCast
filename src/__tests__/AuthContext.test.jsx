import { renderHook, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

// Tests for AuthContext (authentication state).
describe('AuthContext (auth state) - registers, logs in and logs out users with a mock JWT token', () => {
    // useAuth() only works inside AuthProvider, so every test wraps the hook with it
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    beforeEach(() => {
        // Start every test with empty storage, so no user or token is left from another test
        localStorage.clear();
    });

    test('starts logged out when there is no saved token', () => {
        // Act - use the context
        const { result } = renderHook(() => useAuth(), { wrapper });

        // Assert - nobody is logged in
        expect(result.current.isAuthenticated).toBe(false);
        expect(result.current.user).toBeNull();
    });

    test('logs in the preset admin and saves a JWT-shaped token', () => {
        // Arrange - use the context
        const { result } = renderHook(() => useAuth(), { wrapper });
        let response;

        // Act - log in with the admin account
        act(() => {
            response = result.current.login('admin', 'admin123');
        });

        // Assert - login worked, the user is an admin, and the token has 3 parts (header.payload.signature)
        expect(response.success).toBe(true);
        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.hasRole('admin')).toBe(true);
        expect(localStorage.getItem('authToken').split('.')).toHaveLength(3);
    });

    test('rejects a wrong password with an error message', () => {
        // Arrange - use the context
        const { result } = renderHook(() => useAuth(), { wrapper });
        let response;

        // Act - try to log in with the wrong password
        act(() => {
            response = result.current.login('admin', 'wrongpassword');
        });

        // Assert - login failed, an error message is returned, and nobody is logged in
        expect(response.success).toBe(false);
        expect(response.message).toBe('Incorrect username or password.');
        expect(result.current.isAuthenticated).toBe(false);
    });

    test('registers a new user as a traveler and logs them in', () => {
        // Arrange - use the context
        const { result } = renderHook(() => useAuth(), { wrapper });
        let response;

        // Act - register a new account
        act(() => {
            response = result.current.register('nick', 'pass1234');
        });

        // Assert - the new user is logged in with the traveler role (never admin)
        expect(response.success).toBe(true);
        expect(result.current.user.username).toBe('nick');
        expect(result.current.hasRole('traveler')).toBe(true);
        expect(result.current.hasRole('admin')).toBe(false);
    });

    test('does not allow two accounts with the same username', () => {
        // Arrange - register "nick" once
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => {
            result.current.register('nick', 'pass1234');
        });
        let response;

        // Act - try to register "nick" again
        act(() => {
            response = result.current.register('nick', 'another123');
        });

        // Assert - the second registration fails with a clear message
        expect(response.success).toBe(false);
        expect(response.message).toBe('That username is already taken.');
    });

    test('logout removes the user and deletes the token', () => {
        // Arrange - log in first
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => {
            result.current.login('admin', 'admin123');
        });

        // Act - log out
        act(() => {
            result.current.logout();
        });

        // Assert - nobody is logged in and the token is gone from localStorage
        expect(result.current.isAuthenticated).toBe(false);
        expect(localStorage.getItem('authToken')).toBeNull();
    });

    test('ignores and deletes an expired token when the app loads', () => {
        // Arrange - save a token whose expiration time is already in the past
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username: 'admin', role: 'admin', exp: Date.now() - 1000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);

        // Act - load the context, like refreshing the page
        const { result } = renderHook(() => useAuth(), { wrapper });

        // Assert - the user is logged out and the expired token was removed
        expect(result.current.isAuthenticated).toBe(false);
        expect(localStorage.getItem('authToken')).toBeNull();
    });

    test('logs the user out automatically when the token expires', () => {
        // Arrange - use fake timers so we can skip ahead in time without waiting
        vi.useFakeTimers();
        const { result } = renderHook(() => useAuth(), { wrapper });
        act(() => {
            result.current.login('admin', 'admin123');
        });
        expect(result.current.isAuthenticated).toBe(true);

        // Act - jump forward 1 hour, the token's lifetime
        act(() => {
            vi.advanceTimersByTime(60 * 60 * 1000);
        });

        // Assert - the user was logged out and the token was removed
        expect(result.current.isAuthenticated).toBe(false);
        expect(localStorage.getItem('authToken')).toBeNull();

        // Clean up - go back to real timers for the other tests
        vi.useRealTimers();
    });

    test('stays logged in after a refresh when the saved token is still valid', () => {
        // Arrange - log in once, which saves the token
        const first = renderHook(() => useAuth(), { wrapper });
        act(() => {
            first.result.current.login('admin', 'admin123');
        });

        // Act - load the context again, like refreshing the page
        const { result } = renderHook(() => useAuth(), { wrapper });

        // Assert - the user is restored from the saved token
        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.user.username).toBe('admin');
    });
});