import { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // TODO: [BACKEND_INTEGRATION] - Check auth status on load
        // Mocking auth check delay
        const initAuth = async () => {
            setTimeout(() => {
                setUser({
                    name: "Deku",
                    level: 45,
                    xp: 75, // 75%
                    avatar: null // Placeholder
                });
                setLoading(false);
            }, 500);
        };

        initAuth();
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser, loading, setLoading }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
