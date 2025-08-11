function App() {
    try {
        const { user, loading } = useAuth();
        const { currentPath, navigate } = useRouter();

        React.useEffect(() => {
            if (user && currentPath === '/') {
                navigate('/dashboard');
            }
        }, [user, currentPath, navigate]);

        if (loading) {
            return React.createElement('div', {
                className: 'min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900',
                'data-name': 'loading-container',
                'data-file': 'app.js'
            },
                React.createElement('div', { className: 'text-center' },
                    React.createElement('div', { className: 'icon-loader text-4xl text-blue-600 mb-4' }),
                    React.createElement('p', { className: 'text-gray-600 dark:text-gray-400' }, 'Cargando...')
                )
            );
        }

        if (!user) {
            return React.createElement(Login);
        }

        return React.createElement('div', {
            className: 'min-h-screen flex bg-gray-50 dark:bg-gray-900',
            'data-name': 'main-app-container',
            'data-file': 'app.js'
        },
            React.createElement(Sidebar),
            React.createElement('div', { className: 'flex-1 flex flex-col' },
                React.createElement(Header),
                React.createElement('main', { className: 'flex-1 overflow-auto' },
                    React.createElement(Route, { path: '/dashboard', component: Dashboard }),
                    React.createElement(Route, { path: '/compras', component: Compras }),
                    React.createElement(Route, { path: '/contactos', component: Contactos }),
                    React.createElement(Route, { path: '/negocios', component: Negocios }),
                    React.createElement(Route, { path: '/tickets', component: Tickets })
                )
            )
        );
    } catch (error) {
        console.error('App component error:', error);
    }
}

function CRMApp() {
    try {
        return React.createElement(ErrorBoundary, null,
            React.createElement(AuthProvider, null,
                React.createElement(Router, null,
                    React.createElement(App)
                )
            )
        );
    } catch (error) {
        console.error('CRMApp component error:', error);
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(CRMApp));