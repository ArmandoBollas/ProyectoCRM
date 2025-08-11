function Sidebar() {
    try {
        const { currentPath, navigate } = useRouter();
        const [collapsed, setCollapsed] = React.useState(false);

        const menuItems = [
            { path: '/dashboard', icon: 'icon-layout-dashboard', label: 'Dashboard' },
            { path: '/compras', icon: 'icon-shopping-cart', label: 'Compras' },
            { path: '/contactos', icon: 'icon-users', label: 'Contactos' },
            { path: '/negocios', icon: 'icon-briefcase', label: 'Negocios' },
            { path: '/tickets', icon: 'icon-ticket', label: 'Tickets' }
        ];

        const { user } = useAuth();

        return React.createElement('aside', {
            className: `${collapsed ? 'w-16' : 'w-64'} bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300`,
            'data-name': 'sidebar',
            'data-file': 'components/Sidebar.js'
        },
            React.createElement('div', { className: 'p-4' },
                React.createElement('button', {
                    onClick: () => setCollapsed(!collapsed),
                    className: 'w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 mb-4'
                },
                    React.createElement('div', { className: 'icon-menu text-xl text-gray-600 dark:text-gray-400' })
                )
            ),
            React.createElement('div', { className: `px-4 pb-4 ${collapsed ? 'text-center' : ''}` },
                React.createElement('div', { className: 'flex items-center space-x-3' },
                    React.createElement('div', { className: 'w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0' },
                        React.createElement('span', { className: 'text-white text-sm font-medium' }, 
                            user?.name?.charAt(0) || 'A'
                        )
                    ),
                    !collapsed && React.createElement('div', { className: 'min-w-0 flex-1' },
                        React.createElement('p', { className: 'text-sm font-medium text-gray-900 dark:text-gray-100 truncate' }, user?.name || 'Administrador'),
                        React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 truncate' }, user?.email || 'admin@crm.com')
                    )
                )
            ),
            React.createElement('hr', { className: 'border-gray-200 dark:border-gray-700 mx-2 mb-4' }),
            React.createElement('nav', { className: 'px-2 space-y-1' },
                menuItems.map(item =>
                    React.createElement('button', {
                        key: item.path,
                        onClick: () => navigate(item.path),
                        className: `w-full flex items-center ${collapsed ? 'justify-center' : 'justify-start'} px-3 py-3 rounded-lg transition-colors ${
                            currentPath === item.path 
                                ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' 
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`,
                        title: collapsed ? item.label : ''
                    },
                        React.createElement('div', { className: `${item.icon} text-xl` }),
                        !collapsed && React.createElement('span', { className: 'ml-3 font-medium' }, item.label)
                    )
                )
            )
        );
    } catch (error) {
        console.error('Sidebar component error:', error);
    }
}