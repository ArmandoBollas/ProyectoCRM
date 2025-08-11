function Dashboard() {
    try {
        const [stats, setStats] = React.useState({
            totalCompras: 0,
            totalContactos: 0,
            totalNegocios: 0,
            totalTickets: 0,
            comprasPorEstado: { entregado: 0, pendiente: 0, enTransito: 0 },
            negociosPorEtapa: { prospecto: 0, calificado: 0, propuesta: 0, negociacion: 0, cerrado: 0 },
            ticketsPorPrioridad: { baja: 0, media: 0, alta: 0, critica: 0 },
            contactosPorAño: {}
        });
        const [loading, setLoading] = React.useState(true);

        React.useEffect(() => {
            loadDashboardData();
        }, []);

        const loadDashboardData = async () => {
            try {
                const [compras, contactos, negocios, tickets] = await Promise.all([
                    trickleListObjects('compra', 100, true),
                    trickleListObjects('contacto', 100, true),
                    trickleListObjects('negocio', 100, true),
                    trickleListObjects('ticket', 100, true)
                ]);

                const comprasPorEstado = { entregado: 0, pendiente: 0, enTransito: 0 };
                compras.items.forEach(c => {
                    const estado = c.objectData.estado?.toLowerCase();
                    if (estado === 'entregado') comprasPorEstado.entregado++;
                    else if (estado === 'pendiente') comprasPorEstado.pendiente++;
                    else if (estado === 'en tránsito') comprasPorEstado.enTransito++;
                });

                const negociosPorEtapa = { prospecto: 0, calificado: 0, propuesta: 0, negociacion: 0, cerrado: 0 };
                negocios.items.forEach(n => {
                    const etapa = n.objectData.etapa?.toLowerCase();
                    if (etapa === 'prospecto') negociosPorEtapa.prospecto++;
                    else if (etapa === 'calificado') negociosPorEtapa.calificado++;
                    else if (etapa === 'propuesta') negociosPorEtapa.propuesta++;
                    else if (etapa === 'negociación') negociosPorEtapa.negociacion++;
                    else if (etapa === 'cerrado') negociosPorEtapa.cerrado++;
                });

                const ticketsPorPrioridad = { baja: 0, media: 0, alta: 0, critica: 0 };
                tickets.items.forEach(t => {
                    const prioridad = t.objectData.prioridad?.toLowerCase();
                    if (prioridad === 'baja') ticketsPorPrioridad.baja++;
                    else if (prioridad === 'media') ticketsPorPrioridad.media++;
                    else if (prioridad === 'alta') ticketsPorPrioridad.alta++;
                    else if (prioridad === 'crítica') ticketsPorPrioridad.critica++;
                });

                const contactosPorAño = {};
                contactos.items.forEach(c => {
                    const fechaRegistro = c.objectData.fechaRegistro || c.createdAt;
                    // Usar la fecha directamente sin conversión para evitar problemas de zona horaria
                    let año;
                    if (c.objectData.fechaRegistro) {
                        // Si es una fecha en formato YYYY-MM-DD, extraer el año directamente
                        año = parseInt(fechaRegistro.split('-')[0]);
                    } else {
                        // Para createdAt usar getFullYear normalmente
                        año = new Date(fechaRegistro).getFullYear();
                    }
                    contactosPorAño[año] = (contactosPorAño[año] || 0) + 1;
                });

                setStats({
                    totalCompras: compras.items.length,
                    totalContactos: contactos.items.length,
                    totalNegocios: negocios.items.length,
                    totalTickets: tickets.items.length,
                    comprasPorEstado,
                    negociosPorEtapa,
                    ticketsPorPrioridad,
                    contactosPorAño
                });
            } catch (error) {
                console.error('Error loading dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        React.useEffect(() => {
            if (!loading && stats.totalCompras >= 0) {
                renderCharts();
            }
        }, [stats, loading]);

        const renderCharts = () => {
            setTimeout(() => {
                const comprasCanvas = document.getElementById('comprasChart');
                const negociosCanvas = document.getElementById('negociosChart');
                const ticketsCanvas = document.getElementById('ticketsChart');
                const contactosCanvas = document.getElementById('contactosChart');

                if (comprasCanvas && comprasCanvas.getContext) {
                    const ctx = comprasCanvas.getContext('2d');
                    const comprasData = [
                        stats.comprasPorEstado.entregado,
                        stats.comprasPorEstado.pendiente,
                        stats.comprasPorEstado.enTransito
                    ];
                    
                    // Solo mostrar gráfica si hay datos
                    if (comprasData.some(val => val > 0)) {
                        new ChartJS(ctx, {
                            type: 'doughnut',
                            data: {
                                labels: ['Entregado', 'Pendiente', 'En Tránsito'],
                                datasets: [{
                                    data: comprasData,
                                    backgroundColor: ['#10b981', '#f59e0b', '#3b82f6'],
                                    borderWidth: 2,
                                    borderColor: '#ffffff'
                                }]
                            },
                            options: { 
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { 
                                    legend: { 
                                        display: true, 
                                        position: 'bottom',
                                        labels: { 
                                            color: document.body.classList.contains('dark') ? '#ffffff' : '#374151',
                                            font: { size: 14, weight: 'bold' }
                                        }
                                    } 
                                }
                            }
                        });
                    }
                }

                if (negociosCanvas && negociosCanvas.getContext) {
                    const ctx = negociosCanvas.getContext('2d');
                    const negociosData = [
                        stats.negociosPorEtapa.prospecto,
                        stats.negociosPorEtapa.calificado,
                        stats.negociosPorEtapa.propuesta,
                        stats.negociosPorEtapa.negociacion,
                        stats.negociosPorEtapa.cerrado
                    ];
                    
                    if (negociosData.some(val => val > 0)) {
                        new ChartJS(ctx, {
                            type: 'bar',
                            data: {
                                labels: ['Prospecto', 'Calificado', 'Propuesta', 'Negociación', 'Cerrado'],
                                datasets: [{
                                    label: 'Negocios',
                                    data: negociosData,
                                    backgroundColor: ['#8b5cf6', '#6366f1', '#3b82f6', '#06b6d4', '#10b981'],
                                    borderRadius: 4
                                }]
                            },
                            options: { 
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: { 
                                    y: { 
                                        beginAtZero: true,
                                        ticks: { 
                                            color: document.body.classList.contains('dark') ? '#ffffff' : '#374151',
                                            font: { size: 14, weight: 'bold' }
                                        }
                                    },
                                    x: { 
                                        ticks: { 
                                            color: document.body.classList.contains('dark') ? '#ffffff' : '#374151',
                                            font: { size: 14, weight: 'bold' }
                                        }
                                    }
                                }
                            }
                        });
                    }
                }

                if (ticketsCanvas && ticketsCanvas.getContext) {
                    const ctx = ticketsCanvas.getContext('2d');
                    const ticketsData = [
                        stats.ticketsPorPrioridad.baja,
                        stats.ticketsPorPrioridad.media,
                        stats.ticketsPorPrioridad.alta,
                        stats.ticketsPorPrioridad.critica
                    ];
                    
                    if (ticketsData.some(val => val > 0)) {
                        new ChartJS(ctx, {
                            type: 'pie',
                            data: {
                                labels: ['Baja', 'Media', 'Alta', 'Crítica'],
                                datasets: [{
                                    data: ticketsData,
                                    backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
                                    borderWidth: 2,
                                    borderColor: '#ffffff'
                                }]
                            },
                            options: { 
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { 
                                    legend: { 
                                        display: true, 
                                        position: 'bottom',
                                        labels: { 
                                            color: document.body.classList.contains('dark') ? '#ffffff' : '#374151',
                                            font: { size: 14, weight: 'bold' }
                                        }
                                    } 
                                }
                            }
                        });
                    }
                }

                if (contactosCanvas && contactosCanvas.getContext) {
                    const ctx = contactosCanvas.getContext('2d');
                    const años = Object.keys(stats.contactosPorAño).sort();
                    const cantidades = años.map(año => stats.contactosPorAño[año]);
                    
                    if (años.length > 0 && cantidades.some(val => val > 0)) {
                        new ChartJS(ctx, {
                            type: 'bar',
                            data: {
                                labels: años,
                                datasets: [{
                                    label: 'Contactos Registrados',
                                    data: cantidades,
                                    backgroundColor: '#10b981',
                                    borderColor: '#059669',
                                    borderWidth: 1,
                                    borderRadius: 4
                                }]
                            },
                            options: { 
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: { 
                                    y: { 
                                        beginAtZero: true,
                                        ticks: { 
                                            color: document.body.classList.contains('dark') ? '#ffffff' : '#374151',
                                            font: { size: 14, weight: 'bold' }
                                        }
                                    },
                                    x: { 
                                        ticks: { 
                                            color: document.body.classList.contains('dark') ? '#ffffff' : '#374151',
                                            font: { size: 14, weight: 'bold' }
                                        }
                                    }
                                }
                            }
                        });
                    }
                }
            }, 100);
        };

        const cards = [
            { title: 'Compras', value: stats.totalCompras, icon: 'icon-shopping-cart', color: 'blue' },
            { title: 'Contactos', value: stats.totalContactos, icon: 'icon-users', color: 'green' },
            { title: 'Negocios', value: stats.totalNegocios, icon: 'icon-briefcase', color: 'purple' },
            { title: 'Tickets', value: stats.totalTickets, icon: 'icon-ticket', color: 'red' }
        ];

        if (loading) {
            return React.createElement('div', { className: 'p-6 flex items-center justify-center' },
                React.createElement('div', { className: 'text-gray-600 dark:text-gray-400' }, 'Cargando dashboard...')
            );
        }

        return React.createElement('div', {
            className: 'p-6',
            'data-name': 'dashboard',
            'data-file': 'components/Dashboard.js'
        },
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6' }, 'Dashboard'),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
                cards.map(card =>
                    React.createElement('div', {
                        key: card.title,
                        className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6'
                    },
                        React.createElement('div', { className: 'flex items-center' },
                            React.createElement('div', { className: `${card.icon} text-2xl text-${card.color}-600 mr-4` }),
                            React.createElement('div', null,
                                React.createElement('p', { className: 'text-sm font-medium text-gray-600 dark:text-gray-400' }, card.title),
                                React.createElement('p', { className: 'text-2xl font-bold text-gray-900 dark:text-gray-100' }, card.value)
                            )
                        )
                    )
                )
            ),
            React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-6' },
                React.createElement('div', { className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6' },
                    React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4' }, 'Compras por Estado'),
                    React.createElement('div', { className: 'relative h-64' },
                        React.createElement('canvas', { 
                            id: 'comprasChart',
                            width: '400',
                            height: '200'
                        })
                    )
                ),
                React.createElement('div', { className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6' },
                    React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4' }, 'Negocios por Etapa'),
                    React.createElement('div', { className: 'relative h-64' },
                        React.createElement('canvas', { 
                            id: 'negociosChart',
                            width: '400',
                            height: '200'
                        })
                    )
                ),
                React.createElement('div', { className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6' },
                    React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4' }, 'Tickets por Prioridad'),
                    React.createElement('div', { className: 'relative h-64' },
                        React.createElement('canvas', { 
                            id: 'ticketsChart',
                            width: '400',
                            height: '200'
                        })
                    )
                ),
                React.createElement('div', { className: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6' },
                    React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4' }, 'Contactos por Año'),
                    React.createElement('div', { className: 'relative h-64' },
                        React.createElement('canvas', { 
                            id: 'contactosChart',
                            width: '400',
                            height: '200'
                        })
                    )
                )
            )
        );
    } catch (error) {
        console.error('Dashboard component error:', error);
    }
}
