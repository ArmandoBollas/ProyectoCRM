function ActionMenu({ onView, onEdit, onDelete }) {
    try {
        const [isOpen, setIsOpen] = React.useState(false);

        React.useEffect(() => {
            const handleClickOutside = (event) => {
                if (!event.target.closest('.action-menu')) {
                    setIsOpen(false);
                }
            };
            document.addEventListener('click', handleClickOutside);
            return () => document.removeEventListener('click', handleClickOutside);
        }, []);

        return React.createElement('div', {
            className: 'action-menu relative',
            'data-name': 'action-menu',
            'data-file': 'components/ActionMenu.js'
        },
            React.createElement('button', {
                onClick: () => setIsOpen(!isOpen),
                className: 'p-3 rounded-full bg-gray-800 hover:bg-gray-900 dark:bg-gray-600 dark:hover:bg-gray-500 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center'
            },
                React.createElement('div', { className: 'flex flex-col space-y-1' },
                    React.createElement('div', { className: 'w-1 h-1 bg-white rounded-full' }),
                    React.createElement('div', { className: 'w-1 h-1 bg-white rounded-full' }),
                    React.createElement('div', { className: 'w-1 h-1 bg-white rounded-full' })
                )
            ),
            isOpen && React.createElement('div', {
                className: 'absolute right-0 bottom-full mb-2 w-36 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-20'
            },
                React.createElement('button', {
                    onClick: () => { onView(); setIsOpen(false); },
                    className: 'w-full text-left px-4 py-3 text-sm text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900 flex items-center space-x-3 transition-colors'
                },
                    React.createElement('div', { className: 'icon-eye text-base' }),
                    React.createElement('span', { className: 'font-medium' }, 'Ver detalle')
                ),
                React.createElement('hr', { className: 'border-gray-200 dark:border-gray-700 my-1' }),
                React.createElement('button', {
                    onClick: () => { onEdit(); setIsOpen(false); },
                    className: 'w-full text-left px-4 py-3 text-sm text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900 flex items-center space-x-3 transition-colors'
                },
                    React.createElement('div', { className: 'icon-edit text-base' }),
                    React.createElement('span', { className: 'font-medium' }, 'Editar')
                ),
                React.createElement('hr', { className: 'border-gray-200 dark:border-gray-700 my-1' }),
                React.createElement('button', {
                    onClick: () => { onDelete(); setIsOpen(false); },
                    className: 'w-full text-left px-4 py-3 text-sm text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-900 flex items-center space-x-3 transition-colors'
                },
                    React.createElement('div', { className: 'icon-trash text-base' }),
                    React.createElement('span', { className: 'font-medium' }, 'Eliminar')
                )
            )
        );
    } catch (error) {
        console.error('ActionMenu component error:', error);
    }
}
