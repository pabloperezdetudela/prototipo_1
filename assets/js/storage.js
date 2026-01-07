// storage.js - Sistema de gestión de datos en localStorage

const StorageManager = {
    // Keys de localStorage
    KEYS: {
        USUARIOS: 'oficina_partes_usuarios',
        SOLICITUDES: 'oficina_partes_solicitudes',
        UNIDADES_TECNICAS: 'oficina_partes_unidades',
        LOCALIDADES: 'oficina_partes_localidades',
        SESSION: 'oficina_partes_session',
        INITIALIZED: 'oficina_partes_initialized'
    },

    // Inicializar el sistema
    init() {
        if (!localStorage.getItem(this.KEYS.INITIALIZED)) {
            this.initMockData();
            localStorage.setItem(this.KEYS.INITIALIZED, 'true');
            console.log('Sistema inicializado con datos mock');
        }
    },

    // Inicializar datos mock
    initMockData() {
        this.initUsuarios();
        this.initUnidadesTecnicas();
        this.initLocalidades();
        this.initSolicitudes();
    },

    // ===== USUARIOS =====
    initUsuarios() {
        const usuarios = [
            // Ciudadanos
            {
                id: 'U001',
                tipo: 'ciudadano',
                rut: '12345678-5',
                nombres: 'Juan Carlos',
                apellidos: 'González Pérez',
                nombreSocial: '',
                fechaNacimiento: '1985-03-15',
                genero: 'Masculino',
                direccion: 'Av. Pedro Montt 2350',
                email1: 'juan.gonzalez@email.com',
                email2: '',
                telefono1: '+56912345678',
                telefono2: '',
                fechaRegistro: '2025-01-15'
            },
            {
                id: 'U002',
                tipo: 'ciudadano',
                rut: '98765432-1',
                nombres: 'María Elena',
                apellidos: 'Silva Torres',
                nombreSocial: '',
                fechaNacimiento: '1990-07-22',
                genero: 'Femenino',
                direccion: 'Cerro Alegre 543',
                email1: 'maria.silva@email.com',
                email2: '',
                telefono1: '+56987654321',
                telefono2: '',
                fechaRegistro: '2025-12-10'
            },
            // Orientadores
            {
                id: 'U003',
                tipo: 'orientador',
                rut: '11223344-5',
                nombres: 'Pedro',
                apellidos: 'Ramírez',
                email: 'p.ramirez@municipalidadvalparaiso.cl',
                password: 'orientador123',
                unidad: 'OMZ'
            },
            {
                id: 'U004',
                tipo: 'orientador',
                rut: '55667788-9',
                nombres: 'Ana',
                apellidos: 'Morales',
                email: 'a.morales@municipalidadvalparaiso.cl',
                password: 'orientador123',
                unidad: 'Delegación'
            },
            // Derivadores
            {
                id: 'U005',
                tipo: 'derivador',
                rut: '22334455-6',
                nombres: 'Carlos',
                apellidos: 'Fuentes',
                email: 'c.fuentes@municipalidadvalparaiso.cl',
                password: 'derivador123',
                unidad: 'Oficina de Partes'
            },
            {
                id: 'U006',
                tipo: 'derivador',
                rut: '33445566-7',
                nombres: 'Laura',
                apellidos: 'Vega',
                email: 'l.vega@municipalidadvalparaiso.cl',
                password: 'derivador123',
                unidad: 'Oficina de Partes'
            },
            // Delegados
            {
                id: 'U007',
                tipo: 'delegado',
                rut: '44556677-8',
                nombres: 'Roberto',
                apellidos: 'Castro',
                email: 'r.castro@municipalidadvalparaiso.cl',
                password: 'delegado123',
                unidad: 'DOM'
            },
            {
                id: 'U008',
                tipo: 'delegado',
                rut: '55667788-0',
                nombres: 'Patricia',
                apellidos: 'Muñoz',
                email: 'p.munoz@municipalidadvalparaiso.cl',
                password: 'delegado123',
                unidad: 'DIDECO'
            },
            {
                id: 'U009',
                tipo: 'delegado',
                rut: '66778899-1',
                nombres: 'Jorge',
                apellidos: 'Rojas',
                email: 'j.rojas@municipalidadvalparaiso.cl',
                password: 'delegado123',
                unidad: 'DIMAO'
            }
        ];
        localStorage.setItem(this.KEYS.USUARIOS, JSON.stringify(usuarios));
    },

    // ===== UNIDADES TÉCNICAS =====
    initUnidadesTecnicas() {
        const unidades = [
            { id: 'UT001', nombre: 'DOM', descripcion: 'Dirección de Obras Municipales' },
            { id: 'UT002', nombre: 'DIDECO', descripcion: 'Dirección de Desarrollo Comunitario' },
            { id: 'UT003', nombre: 'DIMAO', descripcion: 'Dirección de Medio Ambiente y Ornato' },
            { id: 'UT004', nombre: 'TRÁNSITO', descripcion: 'Dirección de Tránsito' },
            { id: 'UT005', nombre: 'ASEO', descripcion: 'Dirección de Aseo y Ornato' },
            { id: 'UT006', nombre: 'SECPLAN', descripcion: 'Secretaría de Planificación' }
        ];
        localStorage.setItem(this.KEYS.UNIDADES_TECNICAS, JSON.stringify(unidades));
    },

    // ===== LOCALIDADES =====
    initLocalidades() {
        const localidades = [
            { id: 'L001', nombre: 'Plan de Valparaíso', tipo: 'plan' },
            { id: 'L002', nombre: 'Cerro Alegre', tipo: 'cerro' },
            { id: 'L003', nombre: 'Cerro Concepción', tipo: 'cerro' },
            { id: 'L004', nombre: 'Cerro Barón', tipo: 'cerro' },
            { id: 'L005', nombre: 'Cerro Bellavista', tipo: 'cerro' },
            { id: 'L006', nombre: 'Cerro Florida', tipo: 'cerro' },
            { id: 'L007', nombre: 'Cerro Placeres', tipo: 'cerro' },
            { id: 'L008', nombre: 'Cerro Playa Ancha', tipo: 'cerro' },
            { id: 'L009', nombre: 'Laguna Verde', tipo: 'sector' },
            { id: 'L010', nombre: 'Las Cañas', tipo: 'sector' }
        ];
        localStorage.setItem(this.KEYS.LOCALIDADES, JSON.stringify(localidades));
    },

    // ===== SOLICITUDES =====
    initSolicitudes() {
        const solicitudes = [
            {
                id: 'CIU-2026-0001',
                tipo: 'Persona Natural',
                usuarioId: 'U001',
                titulo: 'Reparación de vereda dañada',
                descripcion: 'La vereda frente a mi casa está completamente destruida, presenta grandes baches que dificultan el tránsito peatonal.',
                lugarEspecifico: true,
                localidad: 'Cerro Alegre',
                direccion: 'Pasaje Galvez 234',
                tipoLugar: 'Público',
                archivos: ['foto1.jpg', 'foto2.jpg'],
                estado: 'Derivada',
                unidadTecnica: 'DOM',
                fechaIngreso: '2026-01-03T10:30:00',
                fechaDerivacion: '2026-01-04T14:20:00',
                origen: 'Ciudadano Web',
                historial: [
                    { fecha: '2026-01-03T10:30:00', estado: 'Ingresada', comentario: 'Solicitud ingresada por ciudadano' },
                    { fecha: '2026-01-04T14:20:00', estado: 'Derivada', comentario: 'Derivada a DOM', usuario: 'Carlos Fuentes' }
                ]
            },
            {
                id: 'CIU-2026-0002',
                tipo: 'Persona Natural',
                usuarioId: 'U002',
                titulo: 'Poda de árbol en riesgo de caída',
                descripcion: 'Hay un árbol de gran tamaño que está inclinándose peligrosamente hacia mi vivienda.',
                lugarEspecifico: true,
                localidad: 'Cerro Barón',
                direccion: 'Calle Independencia 789',
                tipoLugar: 'Privado',
                archivos: ['arbol.jpg'],
                estado: 'En Proceso',
                unidadTecnica: 'DIMAO',
                fechaIngreso: '2026-01-02T09:15:00',
                fechaDerivacion: '2026-01-02T15:30:00',
                fechaValidacion: '2026-01-03T10:00:00',
                origen: 'Ciudadano Web',
                historial: [
                    { fecha: '2026-01-02T09:15:00', estado: 'Ingresada', comentario: 'Solicitud ingresada por ciudadano' },
                    { fecha: '2026-01-02T15:30:00', estado: 'Derivada', comentario: 'Derivada a DIMAO', usuario: 'Laura Vega' },
                    { fecha: '2026-01-03T10:00:00', estado: 'En Proceso', comentario: 'Se agendó inspección en terreno', usuario: 'Jorge Rojas' }
                ]
            },
            {
                id: 'OMZ-2026-0001',
                tipo: 'Persona Natural',
                usuarioId: 'U001',
                titulo: 'Solicitud de permiso de circulación',
                descripcion: 'Necesito información sobre cómo tramitar mi permiso de circulación 2026.',
                lugarEspecifico: false,
                localidad: '',
                direccion: '',
                tipoLugar: '',
                archivos: [],
                estado: 'Cerrada',
                unidadTecnica: 'SECPLAN',
                fechaIngreso: '2025-12-28T11:00:00',
                fechaDerivacion: '2025-12-28T14:00:00',
                fechaValidacion: '2025-12-29T09:00:00',
                fechaCierre: '2025-12-30T16:00:00',
                origen: 'OMZ',
                historial: [
                    { fecha: '2025-12-28T11:00:00', estado: 'Ingresada', comentario: 'Ingresada por orientador OMZ', usuario: 'Pedro Ramírez' },
                    { fecha: '2025-12-28T14:00:00', estado: 'Derivada', comentario: 'Derivada a SECPLAN' },
                    { fecha: '2025-12-29T09:00:00', estado: 'En Proceso', comentario: 'Se envió información por email' },
                    { fecha: '2025-12-30T16:00:00', estado: 'Cerrada', comentario: 'Ciudadano confirmó recepción de información' }
                ]
            },
            {
                id: 'CIU-2026-0003',
                tipo: 'Persona Jurídica',
                usuarioId: 'U002',
                personaJuridica: {
                    rut: '76123456-7',
                    nombre: 'Junta de Vecinos Cerro Alegre',
                    tipo: 'Organización Territorial',
                    email: 'juntavecinos@cerroalegre.cl',
                    cargoRepresentante: 'Presidente'
                },
                titulo: 'Solicitud de mejoras para plaza comunitaria',
                descripcion: 'Como junta de vecinos solicitamos la instalación de juegos infantiles y mejora de la iluminación en Plaza Alegre.',
                lugarEspecifico: true,
                localidad: 'Cerro Alegre',
                direccion: 'Plaza Alegre s/n',
                tipoLugar: 'Público',
                archivos: ['plano_plaza.pdf', 'fotos_actuales.jpg'],
                estado: 'Falta Información',
                unidadTecnica: 'DIDECO',
                fechaIngreso: '2026-01-04T10:00:00',
                fechaDerivacion: '2026-01-04T16:00:00',
                fechaValidacion: '2026-01-05T09:30:00',
                origen: 'Ciudadano Web',
                historial: [
                    { fecha: '2026-01-04T10:00:00', estado: 'Ingresada', comentario: 'Solicitud ingresada por persona jurídica' },
                    { fecha: '2026-01-04T16:00:00', estado: 'Derivada', comentario: 'Derivada a DIDECO' },
                    { fecha: '2026-01-05T09:30:00', estado: 'Falta Información', comentario: 'Se requiere presupuesto y priorización de la junta de vecinos', usuario: 'Patricia Muñoz' }
                ]
            },
            {
                id: 'CIU-2026-0004',
                tipo: 'Persona Natural',
                usuarioId: 'U001',
                titulo: 'Consulta sobre patente comercial',
                descripcion: 'Esta solicitud no corresponde a la Municipalidad de Valparaíso.',
                lugarEspecifico: false,
                localidad: '',
                direccion: '',
                tipoLugar: '',
                archivos: [],
                estado: 'No Procede',
                unidadTecnica: '',
                fechaIngreso: '2026-01-05T08:30:00',
                fechaDerivacion: null,
                origen: 'Ciudadano Web',
                historial: [
                    { fecha: '2026-01-05T08:30:00', estado: 'Ingresada', comentario: 'Solicitud ingresada por ciudadano' },
                    { fecha: '2026-01-05T11:00:00', estado: 'No Procede', comentario: 'La solicitud no corresponde a competencia municipal. Se le indicó derivar a Servicio de Impuestos Internos', usuario: 'Carlos Fuentes' }
                ]
            },
            {
                id: 'DEL-2026-0001',
                tipo: 'Persona Natural',
                usuarioId: 'U002',
                titulo: 'Semáforo en mal estado',
                descripcion: 'El semáforo de la intersección Av. Argentina con Errázuriz no está funcionando correctamente.',
                lugarEspecifico: true,
                localidad: 'Plan de Valparaíso',
                direccion: 'Av. Argentina con Errázuriz',
                tipoLugar: 'Público',
                archivos: ['semaforo.jpg'],
                estado: 'Devuelta',
                unidadTecnica: 'DOM',
                fechaIngreso: '2026-01-06T09:00:00',
                fechaDerivacion: '2026-01-06T14:00:00',
                origen: 'Delegación',
                historial: [
                    { fecha: '2026-01-06T09:00:00', estado: 'Ingresada', comentario: 'Ingresada por delegación municipal', usuario: 'Ana Morales' },
                    { fecha: '2026-01-06T14:00:00', estado: 'Derivada', comentario: 'Derivada a DOM', usuario: 'Laura Vega' },
                    { fecha: '2026-01-07T10:00:00', estado: 'Devuelta', comentario: 'No corresponde a DOM. Debe ser derivada a Dirección de Tránsito', usuario: 'Roberto Castro' }
                ]
            },
            {
                id: 'CIU-2026-0005',
                tipo: 'Persona Natural',
                usuarioId: 'U001',
                titulo: 'Limpieza de escombros en vía pública',
                descripcion: 'Hay escombros acumulados en la vereda que llevan más de una semana.',
                lugarEspecifico: true,
                localidad: 'Cerro Placeres',
                direccion: 'Pasaje Los Aromos 156',
                tipoLugar: 'Público',
                archivos: [],
                estado: 'Ingresada',
                unidadTecnica: '',
                fechaIngreso: '2026-01-07T08:00:00',
                origen: 'Ciudadano Web',
                historial: [
                    { fecha: '2026-01-07T08:00:00', estado: 'Ingresada', comentario: 'Solicitud ingresada por ciudadano' }
                ]
            }
        ];
        localStorage.setItem(this.KEYS.SOLICITUDES, JSON.stringify(solicitudes));
    },

    // ===== FUNCIONES CRUD - USUARIOS =====
    getUsuarios() {
        const data = localStorage.getItem(this.KEYS.USUARIOS);
        return data ? JSON.parse(data) : [];
    },

    getUsuarioByRut(rut) {
        const usuarios = this.getUsuarios();
        return usuarios.find(u => u.rut === rut);
    },

    getUsuarioById(id) {
        const usuarios = this.getUsuarios();
        return usuarios.find(u => u.id === id);
    },

    saveUsuario(usuario) {
        const usuarios = this.getUsuarios();
        const index = usuarios.findIndex(u => u.id === usuario.id);
        if (index >= 0) {
            usuarios[index] = usuario;
        } else {
            usuario.id = 'U' + String(usuarios.length + 1).padStart(3, '0');
            usuarios.push(usuario);
        }
        localStorage.setItem(this.KEYS.USUARIOS, JSON.stringify(usuarios));
        return usuario;
    },

    // ===== FUNCIONES CRUD - SOLICITUDES =====
    getSolicitudes() {
        const data = localStorage.getItem(this.KEYS.SOLICITUDES);
        return data ? JSON.parse(data) : [];
    },

    getSolicitudById(id) {
        const solicitudes = this.getSolicitudes();
        return solicitudes.find(s => s.id === id);
    },

    getSolicitudesByUsuario(usuarioId) {
        const solicitudes = this.getSolicitudes();
        return solicitudes.filter(s => s.usuarioId === usuarioId);
    },

    getSolicitudesByEstado(estado) {
        const solicitudes = this.getSolicitudes();
        return solicitudes.filter(s => s.estado === estado);
    },

    getSolicitudesByUnidad(unidad) {
        const solicitudes = this.getSolicitudes();
        return solicitudes.filter(s => s.unidadTecnica === unidad);
    },

    saveSolicitud(solicitud) {
        const solicitudes = this.getSolicitudes();
        const index = solicitudes.findIndex(s => s.id === solicitud.id);
        if (index >= 0) {
            solicitudes[index] = solicitud;
        } else {
            solicitudes.push(solicitud);
        }
        localStorage.setItem(this.KEYS.SOLICITUDES, JSON.stringify(solicitudes));
        return solicitud;
    },

    // ===== FUNCIONES CRUD - UNIDADES TÉCNICAS =====
    getUnidadesTecnicas() {
        const data = localStorage.getItem(this.KEYS.UNIDADES_TECNICAS);
        return data ? JSON.parse(data) : [];
    },

    // ===== FUNCIONES CRUD - LOCALIDADES =====
    getLocalidades() {
        const data = localStorage.getItem(this.KEYS.LOCALIDADES);
        return data ? JSON.parse(data) : [];
    },

    // ===== SESIÓN =====
    setSession(usuario) {
        localStorage.setItem(this.KEYS.SESSION, JSON.stringify(usuario));
    },

    getSession() {
        const data = localStorage.getItem(this.KEYS.SESSION);
        return data ? JSON.parse(data) : null;
    },

    clearSession() {
        localStorage.removeItem(this.KEYS.SESSION);
    },

    // ===== RESET =====
    resetAll() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        this.init();
    }
};

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    StorageManager.init();
});
