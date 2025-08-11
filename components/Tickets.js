function Tickets() {
    try {
        const [tickets, setTickets] = React.useState([]);
        const [loading, setLoading] = React.useState(true);
        const [showModal, setShowModal] = React.useState(false);
        const [showViewModal, setShowViewModal] = React.useState(false);
        const [editingTicket, setEditingTicket] = React.useState(null);
        const [selectedTicket, setSelectedTicket] = React.useState(null);
        const [formData, setFormData] = React.useState({
            titulo: '', cliente: '', prioridad: 'Media', estado: 'Abierto', descripcion: '', fechaCreacion: ''
        });

        React.useEffect(() => {
            loadTickets();
        }, []);

        const loadTickets = async () => {
            try {
                const response = await trickleListObjects('ticket', 100, true);
                setTickets(response.items);
            } catch (error) {
                console.error('Error loading tickets:', error);
            } finally {
                setLoading(false);
            }
        };

        const handleSave = async (e) => {
            e.preventDefault();
            try {
                const ticketData = { 
                    ...formData, 
                    fechaCreacion: editingTicket ? formData.fechaCreacion : new Date().toISOString().split('T')[0] 
                };
                
                if (editingTicket) {
                    await trickleUpdateObject('ticket', editingTicket.objectId, ticketData);
                } else {
                    await trickleCreateObject('ticket', ticketData);
                }
                
                loadTickets();
                setShowModal(false);
                setEditingTicket(null);
                setFormData({ titulo: '', cliente: '', prioridad: 'Media', estado: 'Abierto', descripcion: '', fechaCreacion: '' });
            } catch (error) {
                console.error('Error saving ticket:', error);
            }
        };

        const handleEdit = (ticket) => {
            setEditingTicket(ticket);
            setFormData(ticket.objectData);
            setShowModal(true);
        };

        const handleDelete = async (ticket) => {
            if (confirm('¿Estás seguro de eliminar este ticket?')) {
                try {
                    await trickleDeleteObject('ticket', ticket.objectId);
                    loadTickets();
                } catch (error) {
                    console.error('Error deleting ticket:', error);
                }
            }
        };

        const handleView = (ticket) => {
            setSelectedTicket(ticket);
            setShowViewModal(true);
        };

        const getPrioridadColor = (prioridad) => {
            const colors = {
                'Baja': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                'Media': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                'Alta': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
                'Crítica': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
            };
            return colors[prioridad] || 'bg-gray-100 text-gray-800';
        };

        const getEstadoColor = (estado) => {
            const colors = {
                'Abierto': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                'En Progreso': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
                'Pendiente': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                'Resuelto': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                'Cerrado': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
            };
            return colors[estado] || 'bg-gray-100 text-gray-800';
        };

        if (loading) {
            return React.createElement('div', { className: 'p-6 flex items-center justify-center' },
                React.createElement('div', { className: 'text-gray-600 dark:text-gray-400' }, 'Cargando tickets...')
            );
        }

        return React.createElement('div', {
            className: 'p-6',
            'data-name': 'tickets',
            'data-file': 'components/Tickets.js'
        },
            React.createElement('div', { className: 'flex justify-between items-center mb-6' },
                React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 dark:text-gray-100' }, 'Gestión de Tickets'),
                React.createElement('button', {
                    onClick: () => setShowModal(true),
                    className: 'bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center space-x-2'
                },
                    React.createElement('div', { className: 'icon-plus text-lg' }),
                    React.createElement('span', null, 'Nuevo Ticket')
                )
            ),
            React.createElement('div', { className: 'space-y-4' },
                tickets.length > 0 ? tickets.map(ticket =>
                    React.createElement('div', { 
                        key: ticket.objectId, 
                        className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 relative'
                    },
                        React.createElement('div', { className: 'absolute bottom-4 right-4' },
                            React.createElement(ActionMenu, {
                                onView: () => handleView(ticket),
                                onEdit: () => handleEdit(ticket),
                                onDelete: () => handleDelete(ticket)
                            })
                        ),
                        React.createElement('div', { className: 'flex justify-between items-start mb-4' },
                            React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100' }, ticket.objectData.titulo),
                            React.createElement('div', { className: 'flex space-x-2' },
                                React.createElement('span', { 
                                    className: `px-2 py-1 text-xs font-semibold rounded-full ${getPrioridadColor(ticket.objectData.prioridad)}` 
                                }, ticket.objectData.prioridad),
                                React.createElement('span', { 
                                    className: `px-2 py-1 text-xs font-semibold rounded-full ${getEstadoColor(ticket.objectData.estado)}` 
                                }, ticket.objectData.estado)
                            )
                        ),
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4' },
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-user text-lg mr-2' }),
                                React.createElement('span', null, ticket.objectData.cliente)
                            ),
                            React.createElement('div', { className: 'flex items-center text-sm text-gray-600 dark:text-gray-400' },
                                React.createElement('div', { className: 'icon-calendar text-lg mr-2' }),
                                React.createElement('span', null, ticket.objectData.fechaCreacion)
                            )
                        ),
                        React.createElement('p', { className: 'text-sm text-gray-600 dark:text-gray-400' }, ticket.objectData.descripcion)
                    )
                ) : React.createElement('div', {
                    className: 'text-center py-12'
                },
                    React.createElement('div', { className: 'icon-ticket text-6xl text-gray-400 mb-4' }),
                    React.createElement('p', { className: 'text-gray-600 dark:text-gray-400' }, 'No hay tickets registrados')
                )
            ),
            React.createElement(Modal, {
                isOpen: showModal,
                onClose: () => { setShowModal(false); setEditingTicket(null); setFormData({ titulo: '', cliente: '', prioridad: 'Media', estado: 'Abierto', descripcion: '', fechaCreacion: '' }); },
                title: editingTicket ? 'Editar Ticket' : 'Nuevo Ticket',
                size: 'lg'
            },
                React.createElement('div', { className: 'bg-gradient-to-br from-red-50 to-pink-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg' },
                    React.createElement('form', { onSubmit: handleSave, className: 'space-y-6' },
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Título'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-red-200 rounded-xl focus:ring-3 focus:ring-red-300 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.titulo,
                                    onChange: (e) => setFormData({ ...formData, titulo: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Cliente'),
                                React.createElement('input', {
                                    type: 'text',
                                    className: 'w-full px-4 py-3 border-2 border-red-200 rounded-xl focus:ring-3 focus:ring-red-300 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.cliente,
                                    onChange: (e) => setFormData({ ...formData, cliente: e.target.value }),
                                    required: true
                                })
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Prioridad'),
                                React.createElement('select', {
                                    className: 'w-full px-4 py-3 border-2 border-red-200 rounded-xl focus:ring-3 focus:ring-red-300 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.prioridad,
                                    onChange: (e) => setFormData({ ...formData, prioridad: e.target.value })
                                },
                                    ['Baja', 'Media', 'Alta', 'Crítica'].map(prioridad =>
                                        React.createElement('option', { key: prioridad, value: prioridad }, prioridad)
                                    )
                                )
                            ),
                            React.createElement('div', null,
                                React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Estado'),
                                React.createElement('select', {
                                    className: 'w-full px-4 py-3 border-2 border-red-200 rounded-xl focus:ring-3 focus:ring-red-300 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                    value: formData.estado,
                                    onChange: (e) => setFormData({ ...formData, estado: e.target.value })
                                },
                                    ['Abierto', 'En Progreso', 'Pendiente', 'Resuelto', 'Cerrado'].map(estado =>
                                        React.createElement('option', { key: estado, value: estado }, estado)
                                    )
                                )
                            )
                        ),
                        editingTicket && React.createElement('div', null,
                            React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Fecha de creación'),
                            React.createElement('input', {
                                type: 'date',
                                className: 'w-full px-4 py-3 border-2 border-red-200 rounded-xl focus:ring-3 focus:ring-red-300 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                value: formData.fechaCreacion,
                                onChange: (e) => setFormData({ ...formData, fechaCreacion: e.target.value })
                            })
                        ),
                        React.createElement('div', null,
                            React.createElement('label', { className: 'block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2' }, 'Descripción'),
                            React.createElement('textarea', {
                                className: 'w-full px-4 py-3 border-2 border-red-200 rounded-xl focus:ring-3 focus:ring-red-300 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-all',
                                rows: 4,
                                value: formData.descripcion,
                                onChange: (e) => setFormData({ ...formData, descripcion: e.target.value }),
                                placeholder: 'Describe el problema o solicitud en detalle...',
                                required: true
                            })
                        ),
                        React.createElement('div', { className: 'flex space-x-3 pt-4' },
                            React.createElement('button', {
                                type: 'submit',
                                className: 'flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-6 rounded-xl hover:from-red-700 hover:to-red-800 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, editingTicket ? 'Actualizar Ticket' : 'Guardar Ticket'),
                            React.createElement('button', {
                                type: 'button',
                                onClick: () => { setShowModal(false); setEditingTicket(null); setFormData({ titulo: '', cliente: '', prioridad: 'Media', estado: 'Abierto', descripcion: '', fechaCreacion: '' }); },
                                className: 'flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 px-6 rounded-xl hover:from-gray-500 hover:to-gray-600 font-bold shadow-lg transform hover:scale-105 transition-all duration-200'
                            }, 'Cancelar')
                        )
                    )
                )
            ),
            React.createElement(Modal, {
                isOpen: showViewModal,
                onClose: () => setShowViewModal(false),
                title: 'Detalle de Ticket',
                size: 'xl'
            },
                selectedTicket && React.createElement('div', { className: 'space-y-6' },
                    React.createElement('div', { className: 'flex items-center space-x-4 p-6 bg-gradient-to-r from-red-600 to-pink-700 rounded-lg text-white' },
                        React.createElement('div', { className: 'w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center' },
                            React.createElement('div', { className: 'icon-ticket text-2xl text-white' })
                        ),
                        React.createElement('div', { className: 'flex-1' },
                            React.createElement('h3', { className: 'text-xl font-bold' }, selectedTicket.objectData.titulo),
                            React.createElement('p', { className: 'text-red-100' }, selectedTicket.objectData.cliente),
                            React.createElement('p', { className: 'text-red-100 text-sm' }, `Fecha de creación: ${selectedTicket.objectData.fechaCreacion}`)
                        ),
                        React.createElement('div', { className: 'text-right space-y-2' },
                            React.createElement('span', { 
                                className: `inline-block px-3 py-1 text-xs font-bold rounded-full ${getPrioridadColor(selectedTicket.objectData.prioridad)}` 
                            }, selectedTicket.objectData.prioridad),
                            React.createElement('br'),
                            React.createElement('span', { 
                                className: `inline-block px-3 py-1 text-xs font-bold rounded-full ${getEstadoColor(selectedTicket.objectData.estado)}` 
                            }, selectedTicket.objectData.estado)
                        )
                    ),
                    React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-3' },
                            React.createElement('div', { className: 'icon-file-text text-indigo-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase' }, 'Descripción del problema')
                        ),
                        React.createElement('p', { className: 'text-gray-900 dark:text-gray-100 leading-relaxed' }, selectedTicket.objectData.descripcion)
                    ),
                    React.createElement('div', { className: 'bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-3' },
                            React.createElement('div', { className: 'icon-calendar text-purple-500' }),
                            React.createElement('h4', { className: 'text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase' }, 'Información de seguimiento')
                        ),
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Fecha de creación'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, selectedTicket.objectData.fechaCreacion || new Date(selectedTicket.createdAt).toLocaleDateString())
                            ),
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-xs text-gray-500 dark:text-gray-400 uppercase font-medium' }, 'Última actualización'),
                                React.createElement('p', { className: 'text-gray-900 dark:text-gray-100' }, new Date(selectedTicket.updatedAt).toLocaleDateString())
                            )
                        )
                    )
                )
            )
        );
    } catch (error) {
        console.error('Tickets component error:', error);
    }
}