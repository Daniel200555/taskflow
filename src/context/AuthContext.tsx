
import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserRole = 'admin' | 'manager' | 'reader';

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    loginHandle: string;
    role: UserRole;
}

export interface SpIdentity {
    id: number;
    name: string;
    firstName: string;
    lastName: string;
    email: string;
    loginHandle: string;
}

interface AuthContextValue {
    user: AuthUser | null;
    spIdentity: SpIdentity | null;
    isAdmin: boolean;
    isManager: boolean;
    isReader: boolean;
    spAuthLoading: boolean;
    spAuthError: boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [spIdentity, setSpIdentity] = useState<SpIdentity | null>(null);
    const [spAuthLoading, setSpAuthLoading] = useState(true);
    const [spAuthError, setSpAuthError] = useState(false);

    useEffect(() => {
        import('../api/SpAuth').then(({resolveSpUser}) => 
            resolveSpUser().then((result) => {
                if (result) {
                    setSpIdentity(result.identity);
                    setUser(result.user);
                } else {
                    setSpAuthError(true);
                }
                setSpAuthLoading(false);
            })
        )
    }, []);
    return (
        <AuthContext.Provider value={{user, spIdentity, isAdmin: user?.role === 'admin', isManager: user?.role === 'manager', isReader: user?.role === 'reader', spAuthLoading, spAuthError}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
    return ctx;
}