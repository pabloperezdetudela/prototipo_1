// auth.js - Sistema de autenticación

const Auth = {
    // Login de ciudadano con Clave Única (simulado)
    loginCiudadano(rut) {
        // Validar RUT
        if (!Validaciones.validarRUT(rut)) {
            return {
                success: false,
                message: 'RUT inválido'
            };
        }

        // Buscar usuario
        const usuario = StorageManager.getUsuarioByRut(rut);

        if (usuario && usuario.tipo === 'ciudadano') {
            // Usuario existe, iniciar sesión
            StorageManager.setSession(usuario);
            return {
                success: true,
                usuario: usuario,
                existente: true
            };
        } else {
            // Usuario no existe, necesita registrarse
            return {
                success: true,
                rut: rut,
                existente: false
            };
        }
    },

    // Login de funcionario (orientador, derivador, delegado)
    loginFuncionario(email, password, tipoEsperado) {
        const usuarios = StorageManager.getUsuarios();

        // Buscar usuario por email
        const usuario = usuarios.find(u => u.email === email);

        if (!usuario) {
            return {
                success: false,
                message: 'Credenciales inválidas'
            };
        }

        // Verificar contraseña
        if (usuario.password !== password) {
            return {
                success: false,
                message: 'Credenciales inválidas'
            };
        }

        // Verificar tipo de usuario
        if (usuario.tipo !== tipoEsperado) {
            return {
                success: false,
                message: 'No tiene permisos para acceder a esta sección'
            };
        }

        // Login exitoso
        StorageManager.setSession(usuario);
        return {
            success: true,
            usuario: usuario
        };
    },

    // Registrar nuevo ciudadano
    registrarCiudadano(datos) {
        // Validar datos
        if (!Validaciones.validarRUT(datos.rut)) {
            return {
                success: false,
                message: 'RUT inválido'
            };
        }

        if (!Validaciones.validarEdadMinima(datos.fechaNacimiento)) {
            return {
                success: false,
                message: 'Debe ser mayor de 17 años'
            };
        }

        if (!Validaciones.validarEmail(datos.email1)) {
            return {
                success: false,
                message: 'Email 1 inválido'
            };
        }

        if (datos.email2 && !Validaciones.validarEmail(datos.email2)) {
            return {
                success: false,
                message: 'Email 2 inválido'
            };
        }

        if (!Validaciones.validarTelefono(datos.telefono1)) {
            return {
                success: false,
                message: 'Teléfono 1 inválido'
            };
        }

        // Verificar si el usuario ya existe
        const usuarioExistente = StorageManager.getUsuarioByRut(datos.rut);

        if (usuarioExistente) {
            // Actualizar datos
            const usuarioActualizado = {
                ...usuarioExistente,
                ...datos
            };
            StorageManager.saveUsuario(usuarioActualizado);
            StorageManager.setSession(usuarioActualizado);

            return {
                success: true,
                usuario: usuarioActualizado,
                message: 'Datos actualizados correctamente'
            };
        } else {
            // Crear nuevo usuario
            const nuevoUsuario = {
                tipo: 'ciudadano',
                ...datos,
                fechaRegistro: new Date().toISOString()
            };

            StorageManager.saveUsuario(nuevoUsuario);
            StorageManager.setSession(nuevoUsuario);

            return {
                success: true,
                usuario: nuevoUsuario,
                message: 'Registro completado exitosamente'
            };
        }
    },

    // Obtener usuario actual
    getUsuarioActual() {
        return StorageManager.getSession();
    },

    // Verificar si hay sesión activa
    isLoggedIn() {
        const usuario = this.getUsuarioActual();
        return usuario !== null;
    },

    // Verificar tipo de usuario
    isTipoUsuario(tipo) {
        const usuario = this.getUsuarioActual();
        return usuario && usuario.tipo === tipo;
    },

    // Cerrar sesión
    logout() {
        StorageManager.clearSession();
        Utils.redirectTo('/index.html');
    },

    // Proteger página (verificar autenticación)
    protegerPagina(tipoRequerido = null) {
        const usuario = this.getUsuarioActual();

        if (!usuario) {
            // No hay sesión, redirigir a login
            alert('Debe iniciar sesión para acceder a esta página');
            Utils.redirectTo('/index.html');
            return false;
        }

        if (tipoRequerido && usuario.tipo !== tipoRequerido) {
            // Tipo de usuario incorrecto
            alert('No tiene permisos para acceder a esta página');
            Utils.redirectTo('/index.html');
            return false;
        }

        return true;
    },

    // Obtener nombre completo del usuario
    getNombreCompleto(usuario = null) {
        if (!usuario) {
            usuario = this.getUsuarioActual();
        }

        if (!usuario) {
            return '';
        }

        if (usuario.tipo === 'ciudadano') {
            return `${usuario.nombres} ${usuario.apellidos}`;
        } else {
            return `${usuario.nombres} ${usuario.apellidos}`;
        }
    },

    // Obtener rol del usuario
    getRolUsuario(usuario = null) {
        if (!usuario) {
            usuario = this.getUsuarioActual();
        }

        if (!usuario) {
            return '';
        }

        const roles = {
            'ciudadano': 'Ciudadano',
            'orientador': 'Orientador Municipal',
            'derivador': 'Derivador Oficina de Partes',
            'delegado': 'Delegado Unidad Técnica'
        };

        return roles[usuario.tipo] || usuario.tipo;
    },

    // Renderizar información de usuario en navbar
    renderUserInfo(containerId) {
        const usuario = this.getUsuarioActual();
        if (!usuario) return;

        const container = document.getElementById(containerId);
        if (!container) return;

        const nombreCompleto = this.getNombreCompleto(usuario);
        const rol = this.getRolUsuario(usuario);
        const iniciales = Utils.getIniciales(usuario.nombres, usuario.apellidos);

        container.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">
                    ${iniciales}
                </div>
                <div>
                    <div class="fw-bold">${nombreCompleto}</div>
                    <div class="small text-muted">${rol}</div>
                </div>
            </div>
        `;
    },

    // Agregar botón de logout
    addLogoutButton(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const button = document.createElement('button');
        button.className = 'btn btn-outline-danger btn-sm';
        button.innerHTML = '<i class="bi bi-box-arrow-right"></i> Cerrar Sesión';
        button.addEventListener('click', () => {
            if (confirm('¿Está seguro que desea cerrar sesión?')) {
                this.logout();
            }
        });

        container.appendChild(button);
    }
};
