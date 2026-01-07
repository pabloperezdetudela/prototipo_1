# Prototipo Funcional - Sistema Oficinas de Partes Digital

Sistema de gestión de solicitudes municipales para la Municipalidad de Valparaíso.

## 🚀 Inicio Rápido

1. **Abrir el prototipo:**
   - Abra el archivo `index.html` en su navegador web
   - No requiere instalación ni servidor web

2. **Navegación:**
   - Seleccione un rol desde la página principal
   - Use las credenciales de prueba proporcionadas abajo

## 📋 Características Implementadas

### ✅ Sistema Base
- **Almacenamiento:** LocalStorage con datos mock precargados
- **Autenticación:** Sistema de login para 5 roles diferentes
- **Validaciones:**
  - RUT chileno completo (formato y dígito verificador)
  - Edad mínima 17 años
  - Email y teléfono
- **Utilidades:**
  - Contador de días hábiles (excluye fines de semana y feriados 2026)
  - Generación automática de IDs (formato: ORIGEN-AÑO-CORRELATIVO)
  - Formateo de fechas y RUT automático

### ✅ Módulos Implementados

#### 1. **Ciudadano (Autoatención Web)**
- Login con Clave Única simulada
- Registro de datos personales
- Dashboard personalizado
- Nueva solicitud como Persona Natural
- Bandeja de entrada con filtros
- Ver detalle y seguimiento de solicitudes

#### 2. **Persona Jurídica**
- Solicitudes en nombre de organizaciones
- Validación de RUT de organización
- Tipos: Organización Territorial, Estado, Empresa
- Cargo del representante

#### 3. **Orientador Municipal**
- Login con credenciales institucionales
- Dashboard de orientación
- Registro de ciudadanos presencialmente

#### 4. **Derivador Oficina de Partes**
- Bandeja de entrada de solicitudes
- Derivación a unidades técnicas
- Marcar solicitudes como "No Procede"
- Gestión de solicitudes devueltas

#### 5. **Delegado Unidad Técnica**
- Bandeja filtrada por unidad técnica
- Validar solicitudes recibidas
- Cambiar estados: En Proceso, Falta Información, Cerrada
- Devolver solicitudes a Oficina de Partes
- Historial completo de acciones

## 🔐 Credenciales de Prueba

### Ciudadanos (Clave Única)
```
RUT: 12.345.678-5 (Juan González - con datos y solicitudes)
RUT: 98.765.432-1 (María Silva - con datos y solicitudes)
RUT: Cualquier RUT válido (para registro nuevo)
```

### Orientador Municipal
```
Email: p.ramirez@municipalidadvalparaiso.cl
Contraseña: orientador123
```

### Derivador Oficina de Partes
```
Email: c.fuentes@municipalidadvalparaiso.cl
Contraseña: derivador123
```

### Delegados Unidad Técnica
```
DOM: r.castro@municipalidadvalparaiso.cl / delegado123
DIDECO: p.munoz@municipalidadvalparaiso.cl / delegado123
DIMAO: j.rojas@municipalidadvalparaiso.cl / delegado123
```

## 📊 Estados de Solicitudes

1. **Ingresada** - Solicitud recién ingresada, esperando derivación
2. **Derivada** - Asignada a una unidad técnica
3. **Devuelta** - Devuelta a Oficina de Partes
4. **En Proceso** - Siendo gestionada por la unidad técnica
5. **Falta Información** - Requiere información adicional del solicitante
6. **Cerrada** - Proceso completado
7. **No Procede** - No corresponde a la municipalidad

## 🔄 Flujo Completo del Sistema

### Escenario de Prueba: Flujo Completo de una Solicitud

1. **Como Ciudadano:**
   - Login con RUT 12.345.678-5
   - Crear nueva solicitud
   - Verificar en bandeja de entrada (estado: Ingresada)

2. **Como Derivador:**
   - Login en Oficina de Partes
   - Ver solicitud en bandeja de entrada
   - Derivar a unidad técnica (ej: DOM)

3. **Como Delegado:**
   - Login como delegado DOM
   - Ver solicitud derivada
   - Validar y poner "En Proceso"
   - Agregar comentarios
   - Cerrar solicitud

4. **Como Ciudadano:**
   - Verificar cambio de estado en bandeja
   - Ver historial completo de la solicitud

## 📁 Estructura del Proyecto

```
prototipo_1/
├── index.html                          # Página principal
├── README.md                           # Este archivo
├── HU_V2_OFICINA_DE_PARTES.pdf        # Historias de usuario
├── assets/
│   ├── css/
│   │   └── custom.css                  # Estilos personalizados
│   └── js/
│       ├── storage.js                  # Sistema de datos (localStorage)
│       ├── validations.js              # Validaciones RUT, edad, etc.
│       ├── utils.js                    # Utilidades (días, IDs, etc.)
│       ├── auth.js                     # Autenticación
│       └── app.js                      # Aplicación principal
└── pages/
    ├── ciudadano/                      # 5 páginas
    │   ├── login.html
    │   ├── registro.html
    │   ├── dashboard.html
    │   ├── nueva-solicitud.html
    │   └── bandeja.html
    ├── persona-juridica/               # 1 página
    │   └── nueva-solicitud-pj.html
    ├── orientador/                     # 2 páginas
    │   ├── login.html
    │   └── dashboard.html
    ├── derivador/                      # 2 páginas
    │   ├── login.html
    │   └── bandeja-entrada.html
    └── delegado/                       # 2 páginas
        ├── login.html
        └── bandeja-entrada.html
```

## 💾 Datos Precargados

El sistema viene con datos de ejemplo:

- **7 solicitudes** en diferentes estados
- **9 usuarios** (2 ciudadanos, 2 orientadores, 2 derivadores, 3 delegados)
- **6 unidades técnicas** (DOM, DIDECO, DIMAO, etc.)
- **10 localidades** (Cerros y sectores de Valparaíso)

## 🔧 Funcionalidades Destacadas

### Validación de RUT Chileno
- Formato automático (agrega puntos y guión)
- Validación de dígito verificador
- Acepta entrada con o sin formato

### Contador de Días Hábiles
- Excluye sábados y domingos
- Excluye feriados chilenos 2026
- Si ingreso después de 14:00, cuenta desde día siguiente
- Alertas visuales por días transcurridos

### Generación de IDs
- Formato: `ORIGEN-AÑO-CORRELATIVO`
- Ejemplos: CIU-2026-0001, OMZ-2026-0001, DEL-2026-0001

### Emails Simulados
- Se registran en la consola del navegador
- Ver: F12 → Console en el navegador

## 🎨 Diseño

- **Framework CSS:** Bootstrap 5.3
- **Iconos:** Bootstrap Icons 1.11
- **Responsive:** Funciona en desktop, tablet y móvil
- **Colores por Rol:**
  - Ciudadano: Azul (#1e5090)
  - Persona Jurídica: Verde
  - Orientador: Celeste
  - Derivador: Amarillo
  - Delegado: Gris

## 🧪 Pruebas Recomendadas

### Prueba 1: Flujo Ciudadano
1. Registrarse con un RUT nuevo
2. Crear solicitud
3. Ver en bandeja de entrada

### Prueba 2: Flujo Persona Jurídica
1. Login como ciudadano
2. Crear solicitud como organización
3. Validar datos de PJ en confirmación

### Prueba 3: Flujo Derivación
1. Login como derivador
2. Ver solicitudes ingresadas
3. Derivar a unidad técnica
4. Verificar cambio de estado

### Prueba 4: Flujo Gestión
1. Login como delegado
2. Ver solicitudes de su unidad
3. Cambiar estados
4. Ver historial

### Prueba 5: Filtros y Búsqueda
1. Usar filtros por estado
2. Buscar por ID o título
3. Ordenar resultados

## 🔍 Solución de Problemas

### La página está en blanco
- Verifique que todos los archivos JS estén cargados
- Abra la consola (F12) y busque errores
- Asegúrese de tener conexión a internet (para Bootstrap CDN)

### Los datos no se guardan
- Verifique que localStorage esté habilitado en su navegador
- No use modo incógnito/privado

### Las validaciones no funcionan
- Espere a que la página cargue completamente
- Verifique formato de RUT: XX.XXX.XXX-X

### Resetear datos
```javascript
// Abrir consola (F12) y ejecutar:
StorageManager.resetAll();
location.reload();
```

## 📝 Notas Importantes

1. **Prototipo Funcional:** Este es un prototipo con datos simulados
2. **Sin Backend:** Todo se guarda en localStorage del navegador
3. **Emails Simulados:** Se muestran en console.log
4. **Datos Temporales:** Se borran al limpiar datos del navegador

## 🚧 Páginas Adicionales Sugeridas

Para un sistema completo, se pueden agregar:

- Registro de ciudadano por orientador
- Consulta de solicitudes por orientador
- Dashboard con gráficos (Chart.js)
- Bandeja de seguimiento para derivador
- Bandeja histórico para derivador y delegado
- Exportar reportes a CSV/PDF
- Notificaciones en tiempo real

## 📞 Soporte

Este prototipo fue creado según las historias de usuario del documento **HU_V2_OFICINA_DE_PARTES.pdf**

Para consultas sobre funcionalidades específicas, revisar el documento original.

## 📄 Licencia

Prototipo creado para Municipalidad de Valparaíso - MuniValpo Inteligente

---

**Versión:** 1.0
**Fecha:** Enero 2026
**Tecnologías:** HTML5, CSS3, JavaScript (Vanilla), Bootstrap 5, LocalStorage
