// app.js - Aplicación principal

const App = {
    // Inicializar aplicación
    init() {
        console.log('Oficinas de Partes Digital - Iniciado');

        // Inicializar storage
        StorageManager.init();

        // Agregar event listeners globales
        this.setupGlobalEventListeners();
    },

    // Configurar event listeners globales
    setupGlobalEventListeners() {
        // Prevenir envío de formularios por defecto
        document.addEventListener('submit', (e) => {
            const form = e.target;
            if (form.classList.contains('needs-validation')) {
                e.preventDefault();
                e.stopPropagation();
                form.classList.add('was-validated');
            }
        });

        // Cerrar alertas automáticamente
        const alerts = document.querySelectorAll('.alert:not(.alert-permanent)');
        alerts.forEach(alert => {
            setTimeout(() => {
                alert.classList.remove('show');
            }, 5000);
        });
    },

    // Renderizar tabla de solicitudes
    renderTablaSolicitudes(solicitudes, containerId, opciones = {}) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (solicitudes.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="bi bi-inbox"></i>
                    <p>No hay solicitudes para mostrar</p>
                </div>
            `;
            return;
        }

        let html = `
            <div class="table-responsive">
                <table class="table table-solicitudes table-hover">
                    <thead>
                        <tr>
                            ${opciones.mostrarSolicitante !== false ? '<th>Solicitante</th>' : ''}
                            <th>ID</th>
                            <th>Título</th>
                            <th>Fecha Ingreso</th>
                            ${opciones.mostrarOrigen !== false ? '<th>Origen</th>' : ''}
                            ${opciones.mostrarUnidad ? '<th>Unidad Técnica</th>' : ''}
                            <th>Estado</th>
                            <th>Días</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        solicitudes.forEach(solicitud => {
            const usuario = StorageManager.getUsuarioById(solicitud.usuarioId);
            const nombreSolicitante = usuario ? Auth.getNombreCompleto(usuario) : 'Desconocido';
            const fechaLegible = Utils.formatearFechaLegible(solicitud.fechaIngreso);
            const diasHabiles = Utils.calcularDiasHabiles(solicitud.fechaIngreso);
            const claseDias = Utils.getClaseContadorDias(diasHabiles);

            html += `
                <tr onclick="verDetalleSolicitud('${solicitud.id}')" class="cursor-pointer">
                    ${opciones.mostrarSolicitante !== false ? `<td>${nombreSolicitante}</td>` : ''}
                    <td><strong>${solicitud.id}</strong></td>
                    <td>${Utils.truncarTexto(solicitud.titulo, 50)}</td>
                    <td>${fechaLegible}</td>
                    ${opciones.mostrarOrigen !== false ? `<td><span class="badge bg-secondary">${solicitud.origen}</span></td>` : ''}
                    ${opciones.mostrarUnidad ? `<td>${solicitud.unidadTecnica || '-'}</td>` : ''}
                    <td>${Utils.getBadgeEstado(solicitud.estado)}</td>
                    <td><span class="${claseDias}">${diasHabiles} días</span></td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="event.stopPropagation(); verDetalleSolicitud('${solicitud.id}')">
                            <i class="bi bi-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        });

        html += `
                    </tbody>
                </table>
            </div>
        `;

        container.innerHTML = html;
    },

    // Renderizar cards de solicitudes
    renderCardsSolicitudes(solicitudes, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (solicitudes.length === 0) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="empty-state">
                        <i class="bi bi-inbox"></i>
                        <p>No hay solicitudes para mostrar</p>
                    </div>
                </div>
            `;
            return;
        }

        let html = '';

        solicitudes.forEach(solicitud => {
            const fechaLegible = Utils.formatearFechaLegible(solicitud.fechaIngreso);
            const diasHabiles = Utils.calcularDiasHabiles(solicitud.fechaIngreso);
            const claseDias = Utils.getClaseContadorDias(diasHabiles);

            html += `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 shadow-sm hover-card" onclick="verDetalleSolicitud('${solicitud.id}')">
                        <div class="card-body">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <h6 class="card-title mb-0">${solicitud.id}</h6>
                                ${Utils.getBadgeEstado(solicitud.estado)}
                            </div>
                            <p class="card-text text-truncate-2">${solicitud.titulo}</p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <small class="text-muted">${fechaLegible}</small>
                                <span class="${claseDias}">${diasHabiles} días</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    },

    // Renderizar historial de estados
    renderHistorial(solicitud, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = '<div class="historial-list">';

        solicitud.historial.forEach((item, index) => {
            const fechaHora = Utils.formatearFechaHora(item.fecha);
            const esUltimo = index === solicitud.historial.length - 1;

            html += `
                <div class="historial-item">
                    <div class="historial-dot${esUltimo ? ' bg-primary' : ''}"></div>
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            ${Utils.getBadgeEstado(item.estado)}
                            <small class="text-muted">${fechaHora}</small>
                        </div>
                        ${item.comentario ? `<p class="mb-1">${item.comentario}</p>` : ''}
                        ${item.usuario ? `<small class="text-muted">Por: ${item.usuario}</small>` : ''}
                    </div>
                </div>
            `;
        });

        html += '</div>';

        container.innerHTML = html;
    },

    // Renderizar selects de opciones
    renderSelectLocalidades(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;

        const localidades = StorageManager.getLocalidades();

        select.innerHTML = '<option value="">Seleccione una localidad</option>';

        localidades.forEach(localidad => {
            const option = document.createElement('option');
            option.value = localidad.nombre;
            option.textContent = localidad.nombre;
            select.appendChild(option);
        });
    },

    renderSelectUnidadesTecnicas(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;

        const unidades = StorageManager.getUnidadesTecnicas();

        select.innerHTML = '<option value="">Seleccione una unidad</option>';

        unidades.forEach(unidad => {
            const option = document.createElement('option');
            option.value = unidad.nombre;
            option.textContent = `${unidad.nombre} - ${unidad.descripcion}`;
            select.appendChild(option);
        });
    },

    // Renderizar filtros
    renderFiltros(containerId, opciones = {}) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = '<div class="row g-3">';

        // Filtro por estado
        if (opciones.mostrarEstado !== false) {
            html += `
                <div class="col-md-3">
                    <label class="form-label">Estado</label>
                    <select class="form-select" id="filtro-estado">
                        <option value="">Todos</option>
                        <option value="Ingresada">Ingresada</option>
                        <option value="Derivada">Derivada</option>
                        <option value="Devuelta">Devuelta</option>
                        <option value="En Proceso">En Proceso</option>
                        <option value="Falta Información">Falta Información</option>
                        <option value="Cerrada">Cerrada</option>
                        <option value="No Procede">No Procede</option>
                    </select>
                </div>
            `;
        }

        // Filtro por unidad técnica
        if (opciones.mostrarUnidad) {
            html += `
                <div class="col-md-3">
                    <label class="form-label">Unidad Técnica</label>
                    <select class="form-select" id="filtro-unidad">
                        <option value="">Todas</option>
                    </select>
                </div>
            `;
        }

        // Filtro por búsqueda
        if (opciones.mostrarBusqueda !== false) {
            html += `
                <div class="col-md-4">
                    <label class="form-label">Buscar</label>
                    <input type="text" class="form-control" id="filtro-busqueda" placeholder="ID, título o descripción...">
                </div>
            `;
        }

        // Botón filtrar
        html += `
            <div class="col-md-2 d-flex align-items-end">
                <button class="btn btn-primary w-100" onclick="aplicarFiltros()">
                    <i class="bi bi-funnel"></i> Filtrar
                </button>
            </div>
        `;

        html += '</div>';

        container.innerHTML = html;

        // Cargar opciones de unidades si es necesario
        if (opciones.mostrarUnidad) {
            this.renderSelectUnidadesTecnicas('filtro-unidad');
        }
    }
};

// Función global para ver detalle de solicitud
function verDetalleSolicitud(id) {
    // Guardar ID en sessionStorage para la página de detalle
    sessionStorage.setItem('solicitud_detalle_id', id);

    // Determinar la URL de detalle según el tipo de usuario
    const usuario = Auth.getUsuarioActual();
    let detalleUrl = '';

    if (usuario) {
        switch (usuario.tipo) {
            case 'ciudadano':
                detalleUrl = '/pages/ciudadano/bandeja.html?id=' + id;
                break;
            case 'orientador':
                detalleUrl = '/pages/orientador/consulta.html?id=' + id;
                break;
            case 'derivador':
                detalleUrl = '/pages/derivador/detalle-solicitud.html?id=' + id;
                break;
            case 'delegado':
                detalleUrl = '/pages/delegado/detalle-solicitud.html?id=' + id;
                break;
        }
    }

    if (detalleUrl) {
        window.location.href = detalleUrl;
    }
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
