function Negocios() {
    try {
        const [negocios, setNegocios] = React.useState([]);
        const [loading, setLoading] = React.useState(true);
        const [showModal, setShowModal] = React.useState(false);
        const [showViewModal, setShowViewModal] = React.useState(false);
        const [editingNegocio, setEditingNegocio] = React.useState(null);
        const [selectedNegocio, setSelectedNegocio] = React.useState(null);
        const [formData, setFormData] = React.useState({
            nombre: '', cliente: '', valor: '', etapa: 'Prospecto', fechaCierre: '', 
            descripcion: '', probabilidad: '10', contacto: '', origen: '', notas: ''
        });

        React.useEffect(() => {
            loadNegocios();
        }, []);

        const loadNegocios = async () => {
            try {
                const response = await trickleListObjects('negocio', 100, true);
                setNegocios(response.items);
            } catch (error) {
                console.error('Error loading negocios:', error);
            } finally {
                setLoading(false);
            }
        };

        const handleSave = async (e) => {
            e.preventDefault();
            try {
                const negocioData = { 
                    ...formData, 
                    valor: parseFloat(formData.valor), 
                    probabilidad: parseInt(formData.probabilidad) 
                };
                
                if (editingNegocio) {
                    await trickleUpdateObject('negocio', editingNegocio.objectId, negocioData);
                } else {
                    await trickleCreateObject('negocio', negocioData);
                }
                
                loadNegocios();
                setShowModal(false);
                setEditingNegocio(null);
                setFormData({
                    nombre: '', cliente: '', valor: '', etapa: 'Prospecto', fechaCierre: '', 
                    descripcion: '', probabilidad: '10', contacto: '', origen: '', notas: ''
                });
            } catch (error) {
                console.error('Error saving negocio:', error);
            }
        };

        const handleEdit = (negocio) => {
            setEditingNegocio(negocio);
            setFormData(negocio.objectData);
            setShowModal(true);
        };

        const handleDelete = async (negocio) => {
            if (confirm('¿Estás seguro de eliminar este negocio?')) {
                try {
                    await trickleDeleteObject('negocio', negocio.objectId);
                    loadNegocios();
                } catch (error) {
                    console.error('Error deleting negocio:', error);
                }
            }
        };

        const handleView = (negocio) => {
            setSelectedNegocio(negocio);
            setShowViewModal(true);
        };

        const getEtapaColor = (etapa) => {
            const colors = {
                'Prospecto': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
                'Calificado': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                'Propuesta': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                'Negociación': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
                'Cerrado': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            };
            return colors[etapa] || 'bg-gray-100 text-gray-800';
        };

        if (loading) {
            return React.createElement('div', { className: 'p-6 flex items-center justify-center' },
                React.createElement('div', { className: 'text-gray-600 dark:text-gray-400' }, 'Cargando negocios...')
            );
        }

        return React.createElement('div', {
            className: 'p-6',
            'data-name': 'negocios',
            'data-file': 'components/Negocios.js'
        },
            React.createElement('div', { className: 'flex justify-between items-center mb-6' },
                React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 dark:text-gray-100' }, 'Gestión de Negocios'),
                React.createElement('button', {
                    onClick: () => setShowModal(true),
                    className: 'bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2'
                },
                    React.createElement('div', { className: 'icon-plus text-lg' }),
                    React.createElement('span', null, 'Nuevo Negocio')
                )
            ),
            React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-6' },
                negocios.length > 0 ? negocios.map(negocio =>
                    React.createElement('div', { 
                        key: negocio.objectId, 
                        className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 relative'
                    },
                        React.createElement('div', { className: 'absolute bottom-4 right-4' },
                            React.createElement(ActionMenu, {
                                onView: () => handleView(negocio),
                                onEdit: () => handleEdit(negocio),
                                onDelete: () => handleDelete(negocio)
                            })
                        ),
                        React.createElement('div', { className: 'flex justify-between items-start mb-4' },
                            React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100' }, negocio.objectData.nombre),
                            React.createElement('span', { 
                                className: `px-2 py-1 text-xs font-semibold rounded-full ${getEtapaColor(negocio.objectData.etapa)}` 
                            }, negocio.objectData.etapa)
                        ),
                        React.createElement('div', { className: 'space-y-3' },
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-user text-lg mr-2' }),
                                React.createElement('span', null, negocio.objectData.cliente)
                            ),
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-dollar-sign text-lg mr-2' }),
                                React.createElement('span', { className: 'font-medium text-gray-900 dark:text-gray-100' }, `$${negocio.objectData.valor?.toLocaleString()}`)
                            ),
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-calendar text-lg mr-2' }),
                                React.createElement('span', null, negocio.objectData.fechaCierre)
                            ),
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-trending-up text-lg mr-2' }),
                                React.createElement('span', null, `${negocio.objectData.probabilidad}% probabilidad`)
                            )
                        ),
                        React.createElement('p', { className: 'mt-4 text-sm text-gray-600 dark:text-gray-400' }, negocio.objectData.descripcion)
                    )
                ) : React.createElement('div', {
                    className: 'col-span-full text-center py-12'
                },
                    React.createElement('div', { className: 'icon-briefcase text-6xl text-gray-400 mb-4' }),
                    React.createElement('p', { className: 'text-gray-600 dark:text-gray-400' }, 'No hay negocios registrados')
                )
            ),
            React.createElement(Modal, {
                isOpen: showModal,
                onClose: () => { 
                    setShowModal(false); 
                    setEditingNegocio(null); 
                    setFormData({
                        nombre: '', cliente: '', valor: '', etapa: 'Prospecto', fechaCierre: '', 
                        descripcion: '', probabilidad: '10', contacto: '', origen: '', notas: ''
                    }); 
                },
                title: editingNegocio ? 'Editar Negocio' : 'Nuevo Negocio',
                size: 'xl'
            },
                React.createElement('div', { className: 'bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg' },
                    React.createElement('form', { onSubmit: handleSave, className: 'space-y-6' },
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Nombre del negocio'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.nombre,
                                    onChange: (e) => setFormData({ ...formData, nombre: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Cliente'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.cliente,
                                    onChange: (e) => setFormData({ ...formData, cliente: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Valor estimado'),
                                React.createElement('input', {
                                    type: 'number',
                                    step: '0.01',
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.valor,
                                    onChange: (e) => setFormData({ ...formData, valor: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Etapa'),
                                React.createElement('select', {
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.etapa,
                                    onChange: (e) => setFormData({ ...formData, etapa: e.target.value })
                                },
                                    ['Prospecto', 'Calificado', 'Propuesta', 'Negociación', 'Cerrado'].map(etapa =>
                                        React.createElement('option', { key: etapa, value: etapa }, etapa)
                                    )
                                )
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Fecha de cierre'),
                                React.createElement('input', {
                                    type: 'date',
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.fechaCierre,
                                    onChange: (e) => setFormData({ ...formData, fechaCierre: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Probabilidad (%)'),
                                React.createElement('select', {
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.probabilidad,
                                    onChange: (e) => setFormData({ ...formData, probabilidad: e.target.value })
                                },
                                    ['10', '25', '50', '75', '90', '100'].map(prob =>
                                        React.createElement('option', { key: prob, value: prob }, `${prob}%`)
                                    )
                                )
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Contacto'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.contacto,
                                    onChange: (e) => setFormData({ ...formData, contacto: e.target.value }),
                                    placeholder: 'Persona de contacto principal'
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Origen'),
                                React.createElement('select', {
                                    className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.origen,
                                    onChange: (e) => setFormData({ ...formData, origen: e.target.value })
                                },
                                    React.createElement('option', { value: '' }, 'Seleccionar origen'),
                                    ['Referido', 'Web', 'Email', 'Teléfono', 'Redes Sociales', 'Evento'].map(origen =>
                                        React.createElement('option', { key: origen, value: origen }, origen)
                                    )
                                )
                            )
                        ),
                        React.createElement('div', null,
                            React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Descripción'),
                            React.createElement('textarea', {
                                className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                rows: 3,
                                value: formData.descripcion,
                                onChange: (e) => setFormData({ ...formData, descripcion: e.target.value }),
                                placeholder: 'Describe los detalles del negocio...'
                            })
                        ),
                        React.createElement('div', null,
                            React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Notas adicionales'),
                            React.createElement('textarea', {
                                className: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:ring-3 focus:ring-purple-300 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                rows: 2,
                                value: formData.notas,
                                onChange: (e) => setFormData({ ...formData, notas: e.target.value }),
                                placeholder: 'Notas internas o comentarios adicionales...'
                            })
                        ),
                        React.createElement('div', { className: 'flex space-x-3 pt-4' },
                            React.createElement('button', {
                                type: 'submit',
                                className: 'flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl hover:from-purple-700 hover:to-purple-800 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, editingNegocio ? 'Actualizar Negocio' : 'Guardar Negocio'),
                            React.createElement('button', {
                                type: 'button',
                                onClick: () => { setShowModal(false); setEditingNegocio(null); },
                                className: 'flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 px-6 rounded-xl hover:from-gray-500 hover:to-gray-600 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, 'Cancelar')
                        )
                    )
                )
            ),
            React.createElement(Modal, {
                isOpen: showViewModal,
                onClose: () => setShowViewModal(false),
                title: 'Detalle de Negocio',
                size: 'xl'
            },
                selectedNegocio && React.createElement('div', { className: 'space-y-6' },
                    React.createElement('div', { className: 'flex items-center space-x-4 p-6 bg-gradient-to-r from-purple-600 to-indigo-700 rounded-lg text-white' },
                        React.createElement('div', { className: 'w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center' },
                            React.createElement('div', { className: 'icon-briefcase text-2xl text-white' })
                        ),
                        React.createElement('div', { className: 'flex-1' },
                            React.createElement('h3', { className: 'text-xl font-bold' }, selectedNegocio.objectData.nombre),
                            React.createElement('p', { className: 'text-purple-100' }, selectedNegocio.objectData.cliente),
                            React.createElement('p', { className: 'text-purple-100 text-sm' }, `Fecha de cierre: ${selectedNegocio.objectData.fechaCierre}`)
                        ),
                        React.createElement('div', { className: 'text-right' },
                            React.createElement('p', { className: 'text-2xl font-bold' }, `$${selectedNegocio.objectData.valor?.toLocaleString()}`),
                            React.createElement('span', { 
                                className: `inline-block px-3 py-1 text-xs font-bold rounded-full ${getEtapaColor(selectedNegocio.objectData.etapa)} mt-2` 
                            }, selectedNegocio.objectData.etapa)
                        )
                    ),
                    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-4' },
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-trending-up text-green-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-green-600 dark:text-green-400 uppercase' }, 'Probabilidad')
                            ),
                            React.createElement('p', { className: 'text-2xl font-bold text-gray-900 dark:text-gray-100' }, `${selectedNegocio.objectData.probabilidad}%`),
                            React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400' }, 'de éxito')
                        ),
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-user text-blue-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase' }, 'Contacto')
                            ),
                            React.createElement('p', { className: 'text-gray-900 dark:text-gray-100 font-medium break-all' }, selectedNegocio.objectData.contacto || 'No especificado')
                        ),
                        React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                            React.createElement('div', { className: 'flex items-center space-x-2 mb-2' },
                                React.createElement('div', { className: 'icon-map-pin text-orange-500' }),
                                React.createElement('h4', { className: 'text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase' }, 'Origen')
                            ),
                            React.createElement('p', { className: 'text-gray-900 dark:text-gray-100 font-medium' }, selectedNegocio.objectData.origen || 'No especificado')
                        )
                    ),
                    selectedNegocio.objectData.descripcion && React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-3' },
                            React.createElement('div', { className: 'icon-file-text text-indigo-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase' }, 'Descripción del negocio')
                        ),
                        React.createElement('p', { className: 'text-gray-900 dark:text-gray-100 leading-relaxed' }, selectedNegocio.objectData.descripcion)
                    ),
                    selectedNegocio.objectData.notas && React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-3' },
                            React.createElement('div', { className: 'icon-sticky-note text-yellow-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-yellow-600 dark:text-yellow-400 uppercase' }, 'Notas adicionales')
                        ),
                        React.createElement('p', { className: 'text-gray-900 dark:text-gray-100 leading-relaxed' }, selectedNegocio.objectData.notas)
                    ),
                    React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-3' },
                            React.createElement('div', { className: 'icon-calendar text-purple-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase' }, 'Información de seguimiento')
                        ),
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Fecha de creación'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedNegocio.createdAt).toLocaleDateString())
                            ),
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Última actualización'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedNegocio.updatedAt).toLocaleDateString())
                            )
                        )
                    )
                )
            )
        );
    } catch (error) {
        console.error('Negocios component error:', error);
    }
}