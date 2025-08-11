function Compras() {
    try {
        const [compras, setCompras] = React.useState([]);
        const [loading, setLoading] = React.useState(true);
        const [showModal, setShowModal] = React.useState(false);
        const [showViewModal, setShowViewModal] = React.useState(false);
        const [editingCompra, setEditingCompra] = React.useState(null);
        const [selectedCompra, setSelectedCompra] = React.useState(null);
        const [formData, setFormData] = React.useState({
            proveedor: '', producto: '', cantidad: '', precio: '', estado: 'Pendiente'
        });

        React.useEffect(() => {
            loadCompras();
        }, []);

        const loadCompras = async () => {
            try {
                const response = await trickleListObjects('compra', 100, true);
                setCompras(response.items);
            } catch (error) {
                console.error('Error loading compras:', error);
            } finally {
                setLoading(false);
            }
        };

        const handleSave = async (e) => {
            e.preventDefault();
            try {
                const total = parseFloat(formData.cantidad) * parseFloat(formData.precio);
                const compraData = { ...formData, cantidad: parseInt(formData.cantidad), precio: parseFloat(formData.precio), total, fecha: new Date().toISOString() };
                
                if (editingCompra) {
                    await trickleUpdateObject('compra', editingCompra.objectId, compraData);
                } else {
                    await trickleCreateObject('compra', compraData);
                }
                
                loadCompras();
                setShowModal(false);
                setEditingCompra(null);
                setFormData({ proveedor: '', producto: '', cantidad: '', precio: '', estado: 'Pendiente' });
            } catch (error) {
                console.error('Error saving compra:', error);
            }
        };

        const handleEdit = (compra) => {
            setEditingCompra(compra);
            setFormData(compra.objectData);
            setShowModal(true);
        };

        const handleDelete = async (compra) => {
            if (confirm('¿Estás seguro de eliminar esta compra?')) {
                try {
                    await trickleDeleteObject('compra', compra.objectId);
                    loadCompras();
                } catch (error) {
                    console.error('Error deleting compra:', error);
                }
            }
        };

        const handleView = (compra) => {
            setSelectedCompra(compra);
            setShowViewModal(true);
        };

        const getEstadoColor = (estado) => {
            const colors = {
                'Entregado': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                'Pendiente': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                'En Tránsito': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
            };
            return colors[estado] || 'bg-gray-100 text-gray-800';
        };

        if (loading) {
            return React.createElement('div', { className: 'p-6 flex items-center justify-center' },
                React.createElement('div', { className: 'text-gray-600 dark:text-gray-400' }, 'Cargando compras...')
            );
        }

        return React.createElement('div', {
            className: 'p-6',
            'data-name': 'compras',
            'data-file': 'components/Compras.js'
        },
            React.createElement('div', { className: 'flex justify-between items-center mb-6' },
                React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 dark:text-gray-100' }, 'Gestión de Compras'),
                React.createElement('button', {
                    onClick: () => setShowModal(true),
                    className: 'bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2'
                },
                    React.createElement('div', { className: 'icon-plus text-lg' }),
                    React.createElement('span', null, 'Nueva Compra')
                )
            ),
            React.createElement('div', { className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden' },
                React.createElement('div', { className: 'overflow-x-auto' },
                    React.createElement('table', { className: 'w-full' },
                        React.createElement('thead', { className: 'bg-blue-600 text-white' },
                            React.createElement('tr', null,
                                ['Proveedor', 'Producto', 'Cantidad', 'Precio', 'Total', 'Estado', 'Acciones'].map(header =>
                                    React.createElement('th', { key: header, className: 'px-6 py-4 text-left text-sm font-bold uppercase tracking-wider' }, header)
                                )
                            )
                        ),
                        React.createElement('tbody', { className: 'divide-y divide-gray-200 dark:divide-gray-700' },
                            compras.map(compra =>
                                React.createElement('tr', { key: compra.objectId, className: 'hover:bg-gray-50 dark:hover:bg-gray-700' },
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100' }, compra.objectData.proveedor),
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400' }, compra.objectData.producto),
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400' }, compra.objectData.cantidad),
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400' }, `$${compra.objectData.precio}`),
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100' }, `$${compra.objectData.total}`),
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                                        React.createElement('span', { className: `px-2 py-1 text-xs font-semibold rounded-full ${getEstadoColor(compra.objectData.estado)}` }, compra.objectData.estado)
                                    ),
                                    React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                                        React.createElement('button', {
                                            onClick: () => handleView(compra),
                                            className: 'mr-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-md text-sm font-medium transition-colors'
                                        }, 'Ver'),
                                        React.createElement('button', {
                                            onClick: () => handleEdit(compra),
                                            className: 'mr-2 bg-green-100 hover:bg-green-200 text-green-700 px-3 py-1 rounded-md text-sm font-medium transition-colors'
                                        }, 'Editar'),
                                        React.createElement('button', {
                                            onClick: () => handleDelete(compra),
                                            className: 'bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded-md text-sm font-medium transition-colors'
                                        }, 'Eliminar')
                                    )
                                )
                            )
                        )
                    )
                )
            ),
            React.createElement(Modal, {
                isOpen: showModal,
                onClose: () => { setShowModal(false); setEditingCompra(null); setFormData({ proveedor: '', producto: '', cantidad: '', precio: '', estado: 'Pendiente' }); },
                title: editingCompra ? 'Editar Compra' : 'Nueva Compra',
                size: 'lg'
            },
                React.createElement('div', { className: 'bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg' },
                    React.createElement('form', { onSubmit: handleSave, className: 'space-y-6' },
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Proveedor'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.proveedor,
                                    onChange: (e) => setFormData({ ...formData, proveedor: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Producto'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.producto,
                                    onChange: (e) => setFormData({ ...formData, producto: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Cantidad'),
                                React.createElement('input', {
                                    type: 'number',
                                    className: 'w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.cantidad,
                                    onChange: (e) => setFormData({ ...formData, cantidad: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Precio unitario'),
                                React.createElement('input', {
                                    type: 'number',
                                    step: '0.01',
                                    className: 'w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.precio,
                                    onChange: (e) => setFormData({ ...formData, precio: e.target.value }),
                                    required: true
                                })
                            )
                        ),
                        React.createElement('div', null,
                            React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Estado'),
                            React.createElement('select', {
                                className: 'w-full px-4 py-3 border-2 border-blue-200 rounded-xl focus:ring-3 focus:ring-blue-300 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                value: formData.estado,
                                onChange: (e) => setFormData({ ...formData, estado: e.target.value })
                            },
                                ['Pendiente', 'En Tránsito', 'Entregado'].map(estado =>
                                    React.createElement('option', { key: estado, value: estado }, estado)
                                )
                            )
                        ),
                        React.createElement('div', { className: 'flex space-x-3 pt-4' },
                            React.createElement('button', {
                                type: 'submit',
                                className: 'flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, editingCompra ? 'Actualizar Compra' : 'Guardar Compra'),
                            React.createElement('button', {
                                type: 'button',
                                onClick: () => { setShowModal(false); setEditingCompra(null); },
                                className: 'flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 px-6 rounded-xl hover:from-gray-500 hover:to-gray-600 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, 'Cancelar')
                        )
                    )
                )
            ),
            React.createElement(Modal, {
                isOpen: showViewModal,
                onClose: () => setShowViewModal(false),
                title: 'Detalle de Compra',
                size: 'xl'
            },
                selectedCompra && React.createElement('div', { className: 'space-y-6' },
                    React.createElement('div', { className: 'flex items-center space-x-4 p-6 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg text-white' },
                        React.createElement('div', { className: 'w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center' },
                            React.createElement('div', { className: 'icon-shopping-cart text-2xl text-white' })
                        ),
                        React.createElement('div', null,
                            React.createElement('h3', { className: 'text-xl font-bold' }, selectedCompra.objectData.producto),
                            React.createElement('p', { className: 'text-blue-100' }, selectedCompra.objectData.proveedor),
                            React.createElement('p', { className: 'text-blue-100 text-sm' }, `Fecha: ${new Date(selectedCompra.createdAt).toLocaleDateString()}`)
                        ),
                        React.createElement('div', { className: 'ml-auto text-right' },
                            React.createElement('p', { className: 'text-2xl font-bold' }, `$${selectedCompra.objectData.total?.toLocaleString()}`),
                            React.createElement('span', { 
                                className: `inline-block px-3 py-1 text-xs font-bold rounded-full ${getEstadoColor(selectedCompra.objectData.estado)} mt-2` 
                            }, selectedCompra.objectData.estado)
                        )
                    ),
                    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-4' },
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-package text-blue-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase' }, 'Cantidad')
                            ),
                            React.createElement('p', { className: 'text-2xl font-bold text-gray-900 dark:text-gray-100' }, selectedCompra.objectData.cantidad),
                            React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400' }, 'unidades')
                        ),
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-dollar-sign text-green-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-green-600 dark:text-green-400 uppercase' }, 'Precio Unitario')
                            ),
                            React.createElement('p', { className: 'text-2xl font-bold text-gray-900 dark:text-gray-100' }, `$${selectedCompra.objectData.precio?.toLocaleString()}`),
                            React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400' }, 'por unidad')
                        ),
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-calculator text-purple-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase' }, 'Cálculo')
                            ),
                            React.createElement('p', { className: 'text-sm text-gray-600 dark:text-gray-400' }, `${selectedCompra.objectData.cantidad} × $${selectedCompra.objectData.precio}`),
                            React.createElement('p', { className: 'text-lg font-bold text-purple-600 dark:text-purple-400' }, `= $${selectedCompra.objectData.total?.toLocaleString()}`)
                        )
                    ),
                    React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-3' },
                            React.createElement('div', { className: 'icon-info text-indigo-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase' }, 'Información adicional')
                        ),
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Fecha de compra'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedCompra.createdAt).toLocaleDateString())
                            ),
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Última actualización'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedCompra.updatedAt).toLocaleDateString())
                            )
                        )
                    )
                )
            )
        );
    } catch (error) {
        console.error('Compras component error:', error);
    }
}