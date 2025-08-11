function Contactos() {
    try {
        const [contactos, setContactos] = React.useState([]);
        const [loading, setLoading] = React.useState(true);
        const [showModal, setShowModal] = React.useState(false);
        const [showViewModal, setShowViewModal] = React.useState(false);
        const [editingContacto, setEditingContacto] = React.useState(null);
        const [selectedContacto, setSelectedContacto] = React.useState(null);
        const [formData, setFormData] = React.useState({
            nombre: '', email: '', telefono: '', empresa: '', cargo: '', fechaRegistro: ''
        });

        React.useEffect(() => {
            loadContactos();
        }, []);

        const loadContactos = async () => {
            try {
                const response = await trickleListObjects('contacto', 100, true);
                setContactos(response.items);
            } catch (error) {
                console.error('Error loading contactos:', error);
            } finally {
                setLoading(false);
            }
        };

        const handleSave = async (e) => {
            e.preventDefault();
            try {
                const contactoData = { 
                    ...formData, 
                    fechaRegistro: editingContacto ? formData.fechaRegistro : new Date().toISOString().split('T')[0] 
                };
                
                if (editingContacto) {
                    await trickleUpdateObject('contacto', editingContacto.objectId, contactoData);
                } else {
                    await trickleCreateObject('contacto', contactoData);
                }
                
                loadContactos();
                setShowModal(false);
                setEditingContacto(null);
                setFormData({ nombre: '', email: '', telefono: '', empresa: '', cargo: '', fechaRegistro: '' });
            } catch (error) {
                console.error('Error saving contacto:', error);
            }
        };

        const handleEdit = (contacto) => {
            setEditingContacto(contacto);
            setFormData({
                nombre: contacto.objectData.nombre || '',
                email: contacto.objectData.email || '',
                telefono: contacto.objectData.telefono || '',
                empresa: contacto.objectData.empresa || '',
                cargo: contacto.objectData.cargo || '',
                fechaRegistro: contacto.objectData.fechaRegistro || ''
            });
            setShowModal(true);
        };

        const handleDelete = async (contacto) => {
            if (confirm('¿Estás seguro de eliminar este contacto?')) {
                try {
                    await trickleDeleteObject('contacto', contacto.objectId);
                    loadContactos();
                } catch (error) {
                    console.error('Error deleting contacto:', error);
                }
            }
        };

        const handleView = (contacto) => {
            setSelectedContacto(contacto);
            setShowViewModal(true);
        };

        if (loading) {
            return React.createElement('div', { className: 'p-6 flex items-center justify-center' },
                React.createElement('div', { className: 'text-gray-600 dark:text-gray-400' }, 'Cargando contactos...')
            );
        }

        return React.createElement('div', {
            className: 'p-6',
            'data-name': 'contactos',
            'data-file': 'components/Contactos.js'
        },
            React.createElement('div', { className: 'flex justify-between items-center mb-6' },
                React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 dark:text-gray-100' }, 'Gestión de Contactos'),
                React.createElement('button', {
                    onClick: () => setShowModal(true),
                    className: 'bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2'
                },
                    React.createElement('div', { className: 'icon-plus text-lg' }),
                    React.createElement('span', null, 'Nuevo Contacto')
                )
            ),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
                contactos.length > 0 ? contactos.map(contacto =>
                    React.createElement('div', { 
                        key: contacto.objectId, 
                        className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 relative'
                    },
                        React.createElement('div', { className: 'absolute bottom-4 right-4' },
                            React.createElement(ActionMenu, {
                                onView: () => handleView(contacto),
                                onEdit: () => handleEdit(contacto),
                                onDelete: () => handleDelete(contacto)
                            })
                        ),
                        React.createElement('div', { className: 'flex items-center mb-4' },
                            React.createElement('div', { 
                                className: 'w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold text-lg mr-4'
                            }, contacto.objectData.nombre?.charAt(0) || 'C'),
                            React.createElement('div', null,
                                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100' }, contacto.objectData.nombre || 'Sin nombre'),
                                React.createElement('p', { className: 'text-sm text-gray-600 dark:text-gray-400' }, contacto.objectData.cargo || 'Sin cargo')
                            )
                        ),
                        React.createElement('div', { className: 'space-y-2' },
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-building text-lg mr-2' }),
                                React.createElement('span', null, contacto.objectData.empresa || 'Sin empresa')
                            ),
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-mail text-lg mr-2' }),
                                React.createElement('span', null, contacto.objectData.email || 'Sin email')
                            ),
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-phone text-lg mr-2' }),
                                React.createElement('span', null, contacto.objectData.telefono || 'Sin teléfono')
                            )
                        )
                    )
                ) : React.createElement('div', {
                    className: 'col-span-full text-center py-12'
                },
                    React.createElement('div', { className: 'icon-users text-6xl text-gray-400 mb-4' }),
                    React.createElement('p', { className: 'text-gray-600 dark:text-gray-400' }, 'No hay contactos registrados')
                )
            ),
            React.createElement(Modal, {
                isOpen: showModal,
                onClose: () => { setShowModal(false); setEditingContacto(null); setFormData({ nombre: '', email: '', telefono: '', empresa: '', cargo: '', fechaRegistro: '' }); },
                title: editingContacto ? 'Editar Contacto' : 'Nuevo Contacto',
                size: 'lg'
            },
                React.createElement('div', { className: 'bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg' },
                    React.createElement('form', { onSubmit: handleSave, className: 'space-y-6' },
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Nombre completo'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-3 focus:ring-green-300 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.nombre,
                                    onChange: (e) => setFormData({ ...formData, nombre: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Email'),
                                React.createElement('input', {
                                    type: 'email',
                                    className: 'w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-3 focus:ring-green-300 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.email,
                                    onChange: (e) => setFormData({ ...formData, email: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Teléfono'),
                                React.createElement('input', {
                                    type: 'tel',
                                    className: 'w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-3 focus:ring-green-300 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.telefono,
                                    onChange: (e) => setFormData({ ...formData, telefono: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Empresa'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-3 focus:ring-green-300 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.empresa,
                                    onChange: (e) => setFormData({ ...formData, empresa: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Cargo'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-3 focus:ring-green-300 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.cargo,
                                    onChange: (e) => setFormData({ ...formData, cargo: e.target.value }),
                                    required: true
                                })
                            ),
                            editingContacto && React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Fecha de registro'),
                                React.createElement('input', {
                                    type: 'date',
                                    className: 'w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:ring-3 focus:ring-green-300 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.fechaRegistro,
                                    onChange: (e) => setFormData({ ...formData, fechaRegistro: e.target.value })
                                })
                            )
                        ),
                        React.createElement('div', { className: 'flex space-x-3 pt-4' },
                            React.createElement('button', {
                                type: 'submit',
                                className: 'flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-xl hover:from-green-700 hover:to-green-800 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, editingContacto ? 'Actualizar Contacto' : 'Guardar Contacto'),
                            React.createElement('button', {
                                type: 'button',
                                onClick: () => { setShowModal(false); setEditingContacto(null); setFormData({ nombre: '', email: '', telefono: '', empresa: '', cargo: '', fechaRegistro: '' }); },
                                className: 'flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 px-6 rounded-xl hover:from-gray-500 hover:to-gray-600 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, 'Cancelar')
                        )
                    )
                )
            ),
            React.createElement(Modal, {
                isOpen: showViewModal,
                onClose: () => setShowViewModal(false),
                title: 'Detalle de Contacto',
                size: 'xl'
            },
                selectedContacto && React.createElement('div', { className: 'space-y-6' },
                    React.createElement('div', { className: 'flex items-center space-x-4 p-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white' },
                        React.createElement('div', { className: 'w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-2xl font-bold' },
                            selectedContacto.objectData.nombre?.charAt(0) || 'C'
                        ),
                        React.createElement('div', null,
                            React.createElement('h3', { className: 'text-xl font-bold' }, selectedContacto.objectData.nombre),
                            React.createElement('p', { className: 'text-green-100' }, selectedContacto.objectData.cargo),
                            React.createElement('p', { className: 'text-green-100 text-sm' }, selectedContacto.objectData.empresa)
                        )
                    ),
                    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-mail text-blue-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase' }, 'Email')
                            ),
                            React.createElement('p', { 
                                className: 'text-gray-900 dark:text-gray-100 break-all text-sm',
                                style: { wordBreak: 'break-all' }
                            }, selectedContacto.objectData.email)
                        ),
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-phone text-purple-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase' }, 'Teléfono')
                            ),
                            React.createElement('p', { className: 'text-gray-900 dark:text-gray-100 font-medium' }, selectedContacto.objectData.telefono)
                        )
                    ),
                    React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                            React.createElement('div', { className: 'icon-calendar text-green-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-green-600 dark:text-green-400 uppercase' }, 'Información adicional')
                        ),
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4 mt-3' },
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Fecha de registro'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedContacto.createdAt).toLocaleDateString())
                            ),
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Última actualización'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedContacto.updatedAt).toLocaleDateString())
                            )
                        )
                    )
                )
            )
        );
    } catch (error) {
        console.error('Contactos component error:', error);
    }
}
