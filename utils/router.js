const RouterContext = React.createContext();

function Router({ children }) {
    try {
        const [currentPath, setCurrentPath] = React.useState(window.location.hash.slice(1) || '/');

        React.useEffect(() => {
            const handleHashChange = () => {
                setCurrentPath(window.location.hash.slice(1) || '/');
            };

            window.addEventListener('hashchange', handleHashChange);
            return () => window.removeEventListener('hashchange', handleHashChange);
        }, []);

        const navigate = (path) => {
            window.location.hash = path;
            setCurrentPath(path);
        };

        const value = {
            currentPath,
            navigate
        };

        return React.createElement(RouterContext.Provider, { value }, children);
    } catch (error) {
        console.error('Router error:', error);
    }
}

function useRouter() {
    const context = React.useContext(RouterContext);
    if (!context) {
        throw new Error('useRouter must be used within Router');
    }
    return context;
}

function Route({ path, component: Component }) {
    try {
        const { currentPath } = useRouter();
        return currentPath === path ? React.createElement(Component) : null;
    } catch (error) {
        console.error('Route error:', error);
    }
}