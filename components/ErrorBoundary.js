class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return React.createElement('div', {
                className: 'min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900'
            },
                React.createElement('div', {
                    className: 'text-center p-8'
                },
                    React.createElement('div', {
                        className: 'icon-alert-circle text-6xl text-red-500 mb-4'
                    }),
                    React.createElement('h1', {
                        className: 'text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2'
                    }, 'Algo salió mal'),
                    React.createElement('p', {
                        className: 'text-gray-600 dark:text-gray-400 mb-4'
                    }, 'Ha ocurrido un error inesperado'),
                    React.createElement('button', {
                        className: 'bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700',
                        onClick: () => window.location.reload()
                    }, 'Recargar página')
                )
            );
        }

        return this.props.children;
    }
}