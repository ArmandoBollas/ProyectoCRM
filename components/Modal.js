function Modal({ isOpen, onClose, title, children, size = 'md' }) {
    try {
        const sizeClasses = {
            sm: 'max-w-sm',
            md: 'max-w-md',
            lg: 'max-w-lg',
            xl: 'max-w-2xl'
        };

        React.useEffect(() => {
            if (!isOpen) return;
            
            const handleEscape = (e) => {
                if (e.key === 'Escape') onClose();
            };
            document.addEventListener('keydown', handleEscape);
            return () => document.removeEventListener('keydown', handleEscape);
        }, [isOpen, onClose]);

        if (!isOpen) {
            return null;
        }

        return React.createElement('div', {
            className: 'fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50',
            'data-name': 'modal-overlay',
            'data-file': 'components/Modal.js'
        },
            React.createElement('div', { 
                className: 'flex items-center justify-center min-h-screen px-4',
                onClick: (e) => {
                    if (e.target === e.currentTarget) onClose();
                }
            },
                React.createElement('div', {
                    className: `relative bg-white dark:bg-gray-800 rounded-lg shadow-xl ${sizeClasses[size]} w-full p-6`
                },
                    React.createElement('div', { className: 'flex justify-between items-center mb-4' },
                        React.createElement('h3', { 
                            className: 'text-lg font-semibold text-gray-900 dark:text-gray-100' 
                        }, title),
                        React.createElement('button', {
                            onClick: onClose,
                            className: 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                        },
                            React.createElement('div', { className: 'icon-x text-xl' })
                        )
                    ),
                    children
                )
            )
        );
    } catch (error) {
        console.error('Modal component error:', error);
        return null;
    }
}
