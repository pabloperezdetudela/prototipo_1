// utils.js - Funciones de utilidad

const Utils = {
    // Feriados chilenos 2026 (más comunes)
    feriados2026: [
        '2026-01-01', // Año Nuevo
        '2026-04-03', // Viernes Santo (ejemplo)
        '2026-04-04', // Sábado Santo (ejemplo)
        '2026-05-01', // Día del Trabajador
        '2026-05-21', // Día de las Glorias Navales
        '2026-06-29', // San Pedro y San Pablo
        '2026-07-16', // Día de la Virgen del Carmen
        '2026-08-15', // Asunción de la Virgen
        '2026-09-18', // Independencia Nacional
        '2026-09-19', // Día de las Glorias del Ejército
        '2026-10-12', // Encuentro de Dos Mundos
        '2026-10-31', // Día de las Iglesias Evangélicas
        '2026-11-01', // Día de Todos los Santos
        '2026-12-08', // Inmaculada Concepción
        '2026-12-25'  // Navidad
    ],

    // Verificar si una fecha es feriado
    esFeriado(fecha) {
        const fechaStr = this.formatearFechaISO(fecha);
        return this.feriados2026.includes(fechaStr);
    },

    // Verificar si una fecha es día hábil
    esDiaHabil(fecha) {
        const dia = fecha.getDay();
        // 0 = Domingo, 6 = Sábado
        if (dia === 0 || dia === 6) {
            return false;
        }
        return !this.esFeriado(fecha);
    },

    // Calcular días hábiles entre dos fechas
    calcularDiasHabiles(fechaInicio, fechaFin = new Date()) {
        let fecha = new Date(fechaInicio);
        const fin = new Date(fechaFin);
        let diasHabiles = 0;

        // Si el ingreso fue después de las 14:00, empezar a contar desde el día siguiente
        const horaIngreso = fecha.getHours();
        if (horaIngreso >= 14) {
            fecha.setDate(fecha.getDate() + 1);
        }

        while (fecha <= fin) {
            if (this.esDiaHabil(fecha)) {
                diasHabiles++;
            }
            fecha.setDate(fecha.getDate() + 1);
        }

        return diasHabiles;
    },

    // Generar ID único para solicitud
    generarIdSolicitud(origen) {
        const solicitudes = StorageManager.getSolicitudes();
        const año = new Date().getFullYear();

        // Prefijos según origen
        const prefijos = {
            'Ciudadano Web': 'CIU',
            'OMZ': 'OMZ',
            'Delegación': 'DEL',
            'Orientador': 'ORI'
        };

        const prefijo = prefijos[origen] || 'GEN';

        // Filtrar solicitudes del mismo origen y año
        const solicitudesDelAño = solicitudes.filter(s =>
            s.id.startsWith(`${prefijo}-${año}`)
        );

        // Obtener el correlativo más alto
        let maxCorrelativo = 0;
        solicitudesDelAño.forEach(s => {
            const partes = s.id.split('-');
            if (partes.length === 3) {
                const correlativo = parseInt(partes[2]);
                if (correlativo > maxCorrelativo) {
                    maxCorrelativo = correlativo;
                }
            }
        });

        // Generar nuevo correlativo
        const nuevoCorrelativo = String(maxCorrelativo + 1).padStart(4, '0');

        return `${prefijo}-${año}-${nuevoCorrelativo}`;
    },

    // Formatear fecha a ISO (YYYY-MM-DD)
    formatearFechaISO(fecha) {
        if (typeof fecha === 'string') {
            fecha = new Date(fecha);
        }
        const año = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const dia = String(fecha.getDate()).padStart(2, '0');
        return `${año}-${mes}-${dia}`;
    },

    // Formatear fecha a formato legible (DD/MM/YYYY)
    formatearFechaLegible(fecha) {
        if (typeof fecha === 'string') {
            fecha = new Date(fecha);
        }
        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const año = fecha.getFullYear();
        return `${dia}/${mes}/${año}`;
    },

    // Formatear fecha y hora
    formatearFechaHora(fecha) {
        if (typeof fecha === 'string') {
            fecha = new Date(fecha);
        }
        const fechaStr = this.formatearFechaLegible(fecha);
        const hora = String(fecha.getHours()).padStart(2, '0');
        const minutos = String(fecha.getMinutes()).padStart(2, '0');
        return `${fechaStr} ${hora}:${minutos}`;
    },

    // Formatear fecha relativa (hace X días)
    formatearFechaRelativa(fecha) {
        if (typeof fecha === 'string') {
            fecha = new Date(fecha);
        }
        const ahora = new Date();
        const diferencia = ahora - fecha;
        const segundos = Math.floor(diferencia / 1000);
        const minutos = Math.floor(segundos / 60);
        const horas = Math.floor(minutos / 60);
        const dias = Math.floor(horas / 24);

        if (dias > 7) {
            return this.formatearFechaLegible(fecha);
        } else if (dias > 0) {
            return `Hace ${dias} día${dias > 1 ? 's' : ''}`;
        } else if (horas > 0) {
            return `Hace ${horas} hora${horas > 1 ? 's' : ''}`;
        } else if (minutos > 0) {
            return `Hace ${minutos} minuto${minutos > 1 ? 's' : ''}`;
        } else {
            return 'Hace un momento';
        }
    },

    // Obtener badge HTML para estado
    getBadgeEstado(estado) {
        const badges = {
            'Ingresada': '<span class="badge badge-estado-ingresada">Ingresada</span>',
            'Derivada': '<span class="badge badge-estado-derivada">Derivada</span>',
            'Devuelta': '<span class="badge badge-estado-devuelta">Devuelta</span>',
            'En Proceso': '<span class="badge badge-estado-proceso">En Proceso</span>',
            'Falta Información': '<span class="badge badge-estado-falta-info">Falta Información</span>',
            'Cerrada': '<span class="badge badge-estado-cerrada">Cerrada</span>',
            'No Procede': '<span class="badge badge-estado-no-procede">No Procede</span>'
        };
        return badges[estado] || `<span class="badge bg-secondary">${estado}</span>`;
    },

    // Obtener clase CSS para contador de días
    getClaseContadorDias(dias) {
        if (dias > 10) {
            return 'contador-dias critico';
        } else if (dias > 5) {
            return 'contador-dias alerta';
        } else {
            return 'contador-dias';
        }
    },

    // Enviar email simulado
    enviarEmail(destinatario, asunto, cuerpo) {
        console.log('===== EMAIL ENVIADO =====');
        console.log('Para:', destinatario);
        console.log('Asunto:', asunto);
        console.log('Cuerpo:', cuerpo);
        console.log('========================');

        // En una aplicación real, aquí se haría la llamada al backend
        return true;
    },

    // Mostrar notificación (toast)
    mostrarNotificacion(mensaje, tipo = 'success') {
        // Crear elemento de notificación
        const toast = document.createElement('div');
        toast.className = `alert alert-${tipo} alert-dismissible fade show position-fixed top-0 end-0 m-3`;
        toast.style.zIndex = '9999';
        toast.innerHTML = `
            ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(toast);

        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 150);
        }, 5000);
    },

    // Confirmar acción
    confirmarAccion(mensaje) {
        return confirm(mensaje);
    },

    // Ordenar array por fecha
    ordenarPorFecha(array, campoFecha, descendente = true) {
        return array.sort((a, b) => {
            const fechaA = new Date(a[campoFecha]);
            const fechaB = new Date(b[campoFecha]);
            return descendente ? fechaB - fechaA : fechaA - fechaB;
        });
    },

    // Filtrar solicitudes
    filtrarSolicitudes(solicitudes, filtros) {
        return solicitudes.filter(solicitud => {
            // Filtro por estado
            if (filtros.estado && solicitud.estado !== filtros.estado) {
                return false;
            }

            // Filtro por unidad técnica
            if (filtros.unidadTecnica && solicitud.unidadTecnica !== filtros.unidadTecnica) {
                return false;
            }

            // Filtro por origen
            if (filtros.origen && solicitud.origen !== filtros.origen) {
                return false;
            }

            // Filtro por rango de fechas
            if (filtros.fechaDesde) {
                const fechaSolicitud = new Date(solicitud.fechaIngreso);
                const fechaDesde = new Date(filtros.fechaDesde);
                if (fechaSolicitud < fechaDesde) {
                    return false;
                }
            }

            if (filtros.fechaHasta) {
                const fechaSolicitud = new Date(solicitud.fechaIngreso);
                const fechaHasta = new Date(filtros.fechaHasta);
                if (fechaSolicitud > fechaHasta) {
                    return false;
                }
            }

            // Filtro por búsqueda de texto
            if (filtros.busqueda) {
                const busqueda = filtros.busqueda.toLowerCase();
                const textos = [
                    solicitud.id,
                    solicitud.titulo,
                    solicitud.descripcion
                ].join(' ').toLowerCase();

                if (!textos.includes(busqueda)) {
                    return false;
                }
            }

            return true;
        });
    },

    // Obtener iniciales de nombre
    getIniciales(nombres, apellidos) {
        const inicial1 = nombres.charAt(0).toUpperCase();
        const inicial2 = apellidos.charAt(0).toUpperCase();
        return inicial1 + inicial2;
    },

    // Capitalizar primera letra
    capitalize(texto) {
        return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
    },

    // Truncar texto
    truncarTexto(texto, maxLength = 100) {
        if (texto.length <= maxLength) {
            return texto;
        }
        return texto.substring(0, maxLength) + '...';
    },

    // Generar color aleatorio para gráficos
    generarColoresGraficos(cantidad) {
        const colores = [
            '#1e5090', // Azul primario
            '#0dcaf0', // Info
            '#ffc107', // Warning
            '#198754', // Success
            '#dc3545', // Danger
            '#6c757d', // Secondary
            '#fd7e14', // Orange
            '#6f42c1', // Purple
            '#20c997', // Teal
            '#d63384'  // Pink
        ];

        if (cantidad <= colores.length) {
            return colores.slice(0, cantidad);
        }

        // Si se necesitan más colores, generar aleatorios
        const resultado = [...colores];
        for (let i = colores.length; i < cantidad; i++) {
            resultado.push('#' + Math.floor(Math.random()*16777215).toString(16));
        }

        return resultado;
    },

    // Exportar tabla a CSV
    exportarTablaACSV(tableId, nombreArchivo) {
        const tabla = document.getElementById(tableId);
        if (!tabla) return;

        let csv = [];
        const filas = tabla.querySelectorAll('tr');

        for (let i = 0; i < filas.length; i++) {
            const fila = [];
            const cols = filas[i].querySelectorAll('td, th');

            for (let j = 0; j < cols.length; j++) {
                let texto = cols[j].innerText;
                // Escapar comillas
                texto = texto.replace(/"/g, '""');
                fila.push('"' + texto + '"');
            }

            csv.push(fila.join(','));
        }

        // Crear archivo y descargar
        const csvString = csv.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', nombreArchivo + '.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    // Obtener parámetro de URL
    getURLParameter(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    },

    // Redirigir a página
    redirectTo(url) {
        window.location.href = url;
    },

    // Scroll suave a elemento
    scrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
};
