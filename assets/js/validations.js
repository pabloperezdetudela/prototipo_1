// validations.js - Funciones de validación

const Validaciones = {
    // Validar RUT chileno
    validarRUT(rut) {
        // Limpiar el RUT
        rut = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase();

        if (rut.length < 2) {
            return false;
        }

        // Separar número y dígito verificador
        const rutNumero = rut.slice(0, -1);
        const dv = rut.slice(-1);

        // Validar que el número sea válido
        if (!/^\d+$/.test(rutNumero)) {
            return false;
        }

        // Calcular dígito verificador
        const dvCalculado = this.calcularDV(rutNumero);

        return dv === dvCalculado;
    },

    // Calcular dígito verificador del RUT
    calcularDV(rutNumero) {
        let suma = 0;
        let multiplicador = 2;

        // Iterar desde el final hacia el inicio
        for (let i = rutNumero.length - 1; i >= 0; i--) {
            suma += parseInt(rutNumero[i]) * multiplicador;
            multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
        }

        const resto = suma % 11;
        const dv = 11 - resto;

        if (dv === 11) return '0';
        if (dv === 10) return 'K';
        return String(dv);
    },

    // Formatear RUT (agregar puntos y guión)
    formatearRUT(rut) {
        // Limpiar el RUT
        rut = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase();

        if (rut.length < 2) {
            return rut;
        }

        // Separar número y dígito verificador
        let rutNumero = rut.slice(0, -1);
        const dv = rut.slice(-1);

        // Formatear con puntos
        rutNumero = rutNumero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

        return `${rutNumero}-${dv}`;
    },

    // Limpiar RUT (quitar puntos y guión)
    limpiarRUT(rut) {
        return rut.replace(/\./g, '').replace(/-/g, '').toUpperCase();
    },

    // Validar edad mínima (17 años)
    validarEdadMinima(fechaNacimiento) {
        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();

        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }

        return edad >= 17;
    },

    // Calcular edad
    calcularEdad(fechaNacimiento) {
        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();

        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }

        return edad;
    },

    // Validar email
    validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    // Validar teléfono chileno
    validarTelefono(telefono) {
        // Eliminar espacios y caracteres especiales
        telefono = telefono.replace(/\s/g, '').replace(/[^\d+]/g, '');

        // Validar formato +56XXXXXXXXX o 9XXXXXXXX
        const regex = /^(\+?56)?[2-9]\d{8}$/;
        return regex.test(telefono);
    },

    // Formatear teléfono
    formatearTelefono(telefono) {
        telefono = telefono.replace(/\s/g, '').replace(/[^\d+]/g, '');

        if (telefono.startsWith('+56')) {
            telefono = telefono.substring(3);
        }

        if (telefono.length === 9) {
            return `+56${telefono}`;
        }

        return telefono;
    },

    // Validar campo requerido
    validarRequerido(valor) {
        if (typeof valor === 'string') {
            return valor.trim().length > 0;
        }
        return valor !== null && valor !== undefined && valor !== '';
    },

    // Validar longitud mínima
    validarLongitudMinima(valor, minimo) {
        return valor.length >= minimo;
    },

    // Validar longitud máxima
    validarLongitudMaxima(valor, maximo) {
        return valor.length <= maximo;
    },

    // Mostrar error en campo
    mostrarError(campo, mensaje) {
        const inputElement = typeof campo === 'string' ? document.getElementById(campo) : campo;
        if (!inputElement) return;

        // Agregar clase de error
        inputElement.classList.add('is-invalid');
        inputElement.classList.remove('is-valid');

        // Buscar o crear elemento de feedback
        let feedback = inputElement.nextElementSibling;
        if (!feedback || !feedback.classList.contains('invalid-feedback')) {
            feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            inputElement.parentNode.insertBefore(feedback, inputElement.nextSibling);
        }
        feedback.textContent = mensaje;
    },

    // Mostrar éxito en campo
    mostrarExito(campo) {
        const inputElement = typeof campo === 'string' ? document.getElementById(campo) : campo;
        if (!inputElement) return;

        // Agregar clase de éxito
        inputElement.classList.remove('is-invalid');
        inputElement.classList.add('is-valid');

        // Remover feedback de error si existe
        const feedback = inputElement.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = '';
        }
    },

    // Limpiar validación en campo
    limpiarValidacion(campo) {
        const inputElement = typeof campo === 'string' ? document.getElementById(campo) : campo;
        if (!inputElement) return;

        inputElement.classList.remove('is-invalid', 'is-valid');

        const feedback = inputElement.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = '';
        }
    },

    // Validar formulario completo
    validarFormulario(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;

        let valido = true;
        const campos = form.querySelectorAll('input[required], select[required], textarea[required]');

        campos.forEach(campo => {
            if (!this.validarRequerido(campo.value)) {
                this.mostrarError(campo, 'Este campo es requerido');
                valido = false;
            } else {
                this.mostrarExito(campo);
            }
        });

        return valido;
    },

    // Configurar validación en tiempo real para RUT
    setupValidacionRUT(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.addEventListener('input', (e) => {
            let valor = e.target.value;

            // Limpiar y formatear
            valor = this.limpiarRUT(valor);

            // Limitar longitud
            if (valor.length > 9) {
                valor = valor.substring(0, 9);
            }

            // Formatear y actualizar valor
            if (valor.length >= 2) {
                e.target.value = this.formatearRUT(valor);
            } else {
                e.target.value = valor;
            }
        });

        input.addEventListener('blur', (e) => {
            const valor = e.target.value;
            if (valor) {
                if (this.validarRUT(valor)) {
                    this.mostrarExito(input);
                } else {
                    this.mostrarError(input, 'RUT inválido');
                }
            }
        });
    },

    // Configurar validación en tiempo real para email
    setupValidacionEmail(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.addEventListener('blur', (e) => {
            const valor = e.target.value;
            if (valor) {
                if (this.validarEmail(valor)) {
                    this.mostrarExito(input);
                } else {
                    this.mostrarError(input, 'Email inválido');
                }
            }
        });
    },

    // Configurar validación en tiempo real para teléfono
    setupValidacionTelefono(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.addEventListener('blur', (e) => {
            const valor = e.target.value;
            if (valor) {
                if (this.validarTelefono(valor)) {
                    e.target.value = this.formatearTelefono(valor);
                    this.mostrarExito(input);
                } else {
                    this.mostrarError(input, 'Teléfono inválido. Formato: +56912345678');
                }
            }
        });
    },

    // Configurar validación de fecha de nacimiento
    setupValidacionFechaNacimiento(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.addEventListener('change', (e) => {
            const valor = e.target.value;
            if (valor) {
                if (this.validarEdadMinima(valor)) {
                    const edad = this.calcularEdad(valor);
                    this.mostrarExito(input);
                } else {
                    this.mostrarError(input, 'Debe ser mayor de 17 años');
                }
            }
        });
    }
};
