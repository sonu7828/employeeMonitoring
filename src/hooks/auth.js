import { useState, useCallback } from 'react';

const AUTH_KEY = 'ems_auth_session';

export const auth = {
    login: (email, password) => {
        // Mock authentication logic
        // Any email/password is valid for this demo
        const session = {
            id: '1',
            email: email,
            name: 'Jane Smith',
            role: 'Admin',
            token: 'mock-jwt-token-' + Date.now()
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(session));
        return session;
    },
    logout: () => {
        localStorage.removeItem(AUTH_KEY);
    },
    isAuthenticated: () => {
        return !!localStorage.getItem(AUTH_KEY);
    },
    getUser: () => {
        const session = localStorage.getItem(AUTH_KEY);
        return session ? JSON.parse(session) : null;
    }
};

export function useAuth() {
    const [user, setUser] = useState(auth.getUser());

    const login = useCallback((email, password) => {
        const newUser = auth.login(email, password);
        setUser(newUser);
        return newUser;
    }, []);

    const logout = useCallback(() => {
        auth.logout();
        setUser(null);
    }, []);

    return {
        user,
        isAuthenticated: !!user,
        login,
        logout
    };
}
