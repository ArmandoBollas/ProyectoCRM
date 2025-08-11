function Login() {
    try {
        const [email, setEmail] = React.useState('');
        const [password, setPassword] = React.useState('');
        const [loading, setLoading] = React.useState(false);
        const [error, setError] = React.useState('');
        const { login } = useAuth();

        const handleSubmit = async (e) => {
            e.preventDefault();
            setLoading(true);
            setError('');

            const result = await login(email, password);
            
            if (!result.success) {
                setError(result.error);
            }
            
            setLoading(false);
        };

        return React.createElement('div', {
            className: 'min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden',
            'data-name': 'login-container',
            'data-file': 'components/Login.js'
        }, 
            React.createElement('div', {
                className: 'absolute inset-0 bg-black opacity-20'
            }),
            React.createElement('div', {
                className: 'absolute top-0 left-0 w-full h-full'
            },
                React.createElement('div', {
                    className: 'absolute top-20 left-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse'
                }),
                React.createElement('div', {
                    className: 'absolute top-40 right-20 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse'
                }),
                React.createElement('div', {
                    className: 'absolute bottom-20 left-1/2 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse'
                })
            ),
            React.createElement('div', {
                className: 'relative bg-white dark:bg-gray-800 backdrop-blur-lg bg-opacity-95 dark:bg-opacity-95 rounded-3xl shadow-2xl p-8 w-full max-w-md border border-gray-200 dark:border-gray-700'
            },
                React.createElement('div', { className: 'text-center mb-8' },
                    React.createElement('div', { 
                        className: 'w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg' 
                    },
                        React.createElement('div', { className: 'icon-building text-3xl text-white' })
                    ),
                    React.createElement('h1', { 
                        className: 'text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2' 
                    }, 'CRM System'),
                    React.createElement('p', { 
                        className: 'text-gray-600 dark:text-gray-400 font-medium' 
                    }, 'Gestión empresarial inteligente')
                ),
                React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-6' },
                    React.createElement('div', null,
                        React.createElement('label', { 
                            className: 'block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3' 
                        }, 'Correo electrónico'),
                        React.createElement('div', { className: 'relative' },
                            React.createElement('div', {
                                className: 'absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'
                            },
                                React.createElement('div', { className: 'icon-mail text-gray-400' })
                            ),
                            React.createElement('input', {
                                type: 'email',
                                className: 'w-full pl-12 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all duration-200 font-medium',
                                value: email,
                                onChange: (e) => setEmail(e.target.value),
                                placeholder: 'admin@crm.com',
                                required: true
                            })
                        )
                    ),
                    React.createElement('div', null,
                        React.createElement('label', { 
                            className: 'block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3' 
                        }, 'Contraseña'),
                        React.createElement('div', { className: 'relative' },
                            React.createElement('div', {
                                className: 'absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'
                            },
                                React.createElement('div', { className: 'icon-lock text-gray-400' })
                            ),
                            React.createElement('input', {
                                type: 'password',
                                className: 'w-full pl-12 pr-4 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all duration-200 font-medium',
                                value: password,
                                onChange: (e) => setPassword(e.target.value),
                                placeholder: 'admin123',
                                required: true
                            })
                        )
                    ),
                    error && React.createElement('div', { 
                        className: 'bg-red-50 dark:bg-red-900 border-2 border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl font-medium flex items-center space-x-2' 
                    }, 
                        React.createElement('div', { className: 'icon-alert-circle text-red-500' }),
                        React.createElement('span', null, error)
                    ),
                    React.createElement('button', {
                        type: 'submit',
                        className: 'w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 font-bold text-lg shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
                        disabled: loading
                    }, 
                        loading ? React.createElement('div', { className: 'flex items-center justify-center space-x-2' },
                            React.createElement('div', { className: 'icon-loader animate-spin' }),
                            React.createElement('span', null, 'Iniciando sesión...')
                        ) : 'Iniciar Sesión'
                    )
                ),
                React.createElement('div', { className: 'mt-8 pt-6 border-t border-gray-200 dark:border-gray-700' },
                    React.createElement('div', { className: 'text-center text-sm text-gray-500 dark:text-gray-400' },
                        React.createElement('p', { className: 'mb-2 font-medium' }, 'Credenciales de prueba:'),
                        React.createElement('p', null, 'Email: admin@crm.com'),
                        React.createElement('p', null, 'Contraseña: admin123')
                    )
                )
            )
        );
    } catch (error) {
        console.error('Login component error:', error);
    }
}
