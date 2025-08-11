function Header() {
    try {
        const { user, logout, isDarkTheme, toggleTheme } = useAuth();
        const [showUserDropdown, setShowUserDropdown] = React.useState(false);

        const handleLogout = () => {
            logout();
            setShowUserDropdown(false);
        };

        React.useEffect(() => {
            const handleClickOutside = (event) => {
                if (!event.target.closest('.user-dropdown')) {
                    setShowUserDropdown(false);
                }
            };
            document.addEventListener('click', handleClickOutside);
            return () => document.removeEventListener('click', handleClickOutside);
        }, []);

        return React.createElement('header', {
            className: 'bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 py-4',
            'data-name': 'header',
            'data-file': 'components/Header.js'
        },
            React.createElement('div', { className: 'flex items-center justify-between' },
                React.createElement('div', { className: 'flex items-center space-x-4' },
                    React.createElement('div', { className: 'icon-building text-2xl text-blue-600' }),
                    React.createElement('h1', { className: 'text-2xl font-bold text-gray-900 dark:text-gray-100' }, 'CRM System')
                ),
                React.createElement('div', { className: 'flex items-center space-x-4' },
                    React.createElement('button', {
                        onClick: toggleTheme,
                        className: 'p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
                    },
                        React.createElement('div', { 
                            className: `${isDarkTheme ? 'icon-sun' : 'icon-moon'} text-xl text-gray-600 dark:text-gray-400` 
                        })
                    ),
                    React.createElement('div', { className: 'user-dropdown relative' },
                        React.createElement('button', {
                            onClick: () => setShowUserDropdown(!showUserDropdown),
                            className: 'flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
                        },
                            React.createElement('div', { className: 'w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center' },
                                React.createElement('span', { className: 'text-white text-sm font-medium' }, 
                                    user?.name?.charAt(0) || 'A'
                                )
                            ),
                            React.createElement('span', { className: 'text-gray-700 dark:text-gray-300' }, user?.name),
                            React.createElement('div', { className: 'icon-chevron-down text-sm text-gray-500' })
                        ),
                        showUserDropdown && React.createElement('div', {
                            className: 'absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2'
                        },
                            React.createElement('button', {
                                onClick: () => setShowUserDropdown(false),
                                className: 'w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2'
                            },
                                React.createElement('div', { className: 'icon-settings text-lg' }),
                                React.createElement('span', null, 'Configuración')
                            ),
                            React.createElement('hr', { className: 'border-gray-200 dark:border-gray-700 my-1' }),
                            React.createElement('button', {
                                onClick: handleLogout,
                                className: 'w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2'
                            },
                                React.createElement('div', { className: 'icon-log-out text-lg' }),
                                React.createElement('span', null, 'Cerrar Sesión')
                            )
                        )
                    )
                )
            )
        );
    } catch (error) {
        console.error('Header component error:', error);
    }
}