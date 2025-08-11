const AuthContext = React.createContext();

function AuthProvider({ children }) {
    try {
        const [user, setUser] = React.useState(null);
        const [loading, setLoading] = React.useState(true);
        const [isDarkTheme, setIsDarkTheme] = React.useState(false);

        React.useEffect(() => {
            const savedUser = localStorage.getItem('crmUser');
            const savedTheme = localStorage.getItem('crmTheme');
            
            if (savedUser) {
                setUser(JSON.parse(savedUser));
            }
            
            const isDark = savedTheme === 'dark';
            setIsDarkTheme(isDark);
            
            if (isDark) {
                document.documentElement.classList.add('dark');
                document.body.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
                document.body.classList.remove('dark');
            }
            
            setLoading(false);
        }, []);

        React.useEffect(() => {
            if (isDarkTheme) {
                document.documentElement.classList.add('dark');
                document.body.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
                document.body.classList.remove('dark');
            }
        }, [isDarkTheme]);

        const login = async (email, password) => {
            try {
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                if (email === 'admin@crm.com' && password === 'admin123') {
                    const userData = {
                        id: '1',
                        email: email,
                        name: 'Administrador',
                        role: 'admin'
                    };
                    setUser(userData);
                    localStorage.setItem('crmUser', JSON.stringify(userData));
                    return { success: true };
                } else {
                    return { success: false, error: 'Credenciales inválidas' };
                }
            } catch (error) {
                return { success: false, error: 'Error de conexión' };
            }
        };

        const logout = () => {
            setUser(null);
            localStorage.removeItem('crmUser');
        };

        const toggleTheme = () => {
            const newTheme = !isDarkTheme;
            setIsDarkTheme(newTheme);
            localStorage.setItem('crmTheme', newTheme ? 'dark' : 'light');
        };

        const value = {
            user,
            login,
            logout,
            loading,
            isDarkTheme,
            toggleTheme
        };

        return React.createElement(AuthContext.Provider, { value }, children);
    } catch (error) {
        console.error('Auth provider error:', error);
    }
}

function useAuth() {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}