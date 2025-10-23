# COOPERATIVA - Sistema de Gestión Integral

Sistema web moderno para la gestión de socios, productos de inversión y créditos de una cooperativa, conectado a Oracle Autonomous Database mediante ORDS (Oracle REST Data Services).

## 🚀 Características

- ✅ Consulta de socios por número
- ✅ Listado completo de socios
- ✅ Productos de inversión del socio (con JOIN)
- ✅ Créditos del socio (con JOIN)
- ✅ Listado de productos de inversión disponibles
- ✅ Listado de tipos de créditos
- ✅ Interfaz moderna y responsive
- ✅ Sin frameworks (Vanilla JavaScript)

## 🛠️ Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Oracle Autonomous Database
- **API**: Oracle REST Data Services (ORDS)
- **Autenticación**: Sin autenticación (público)

## 📁 Estructura del Proyecto

```
COOPERA HTML BD/
├── index.html                          # Página principal
├── app.js                              # Lógica de la aplicación
├── styles.css                          # Estilos CSS
├── CREAR_ENDPOINTS_SIN_VISTAS.sql      # Script para crear endpoints con JOINs
├── VER_ENDPOINTS_ORDS.sql              # Script para consultar endpoints existentes
├── VER_COLUMNAS_TABLAS.sql             # Script para ver estructura de tablas
└── README.md                           # Este archivo
```

## 🔧 Configuración

### Base de Datos

1. Ejecuta el script `CREAR_ENDPOINTS_SIN_VISTAS.sql` en SQL Developer Web para crear los endpoints con JOINs:
   - `/consultas/socio/:id/productos`
   - `/consultas/socio/:id/creditos`

2. Verifica que los objetos AUTO REST estén habilitados:
   ```sql
   SELECT * FROM user_ords_enabled_objects;
   ```

### Frontend

1. Abre `app.js` y verifica la URL base de tu API:
   ```javascript
   const API_BASE = 'https://[TU_URL]/ords/cooperativa';
   ```

2. Abre `index.html` en un navegador o despliega en un servidor web.

## 📋 Endpoints Disponibles

### AUTO REST (Tablas habilitadas)
- `GET /socio/` - Lista todos los socios
- `GET /socio/:id` - Obtiene un socio por ID
- `GET /productos/` - Lista todos los productos de inversión
- `GET /creditos/` - Lista todos los tipos de créditos

### Handlers Manuales (con JOINs)
- `GET /consultas/socio/:id/productos` - Productos del socio con información completa
- `GET /consultas/socio/:id/creditos` - Créditos del socio con información completa

## 🚀 Uso

1. **Buscar Socio**: Ingresa el número de socio y haz clic en "Buscar"
2. **Listar Socios**: Haz clic en "Listar Todos" para ver todos los socios
3. **Productos del Socio**: Ingresa el número de socio y haz clic en "Productos del Socio"
4. **Créditos del Socio**: Ingresa el número de socio y haz clic en "Créditos del Socio"
5. **Ver Productos**: Cambia a la pestaña "Productos" y lista todos
6. **Ver Créditos**: Cambia a la pestaña "Créditos" y lista todos

## 📊 Modelo de Datos

### Tablas Principales
- `SOCIO` - Información de socios
- `PRODUCTO_INVERSION` - Catálogo de productos de inversión
- `CREDITO` - Catálogo de tipos de créditos
- `PRODUCTO_INVERSION_SOCIO` - Productos asociados a socios
- `CREDITO_SOCIO` - Créditos asociados a socios

## 🔒 Seguridad

⚠️ **Advertencia**: Este proyecto no incluye autenticación. Los endpoints son públicos. Para un entorno de producción, implementa:
- Autenticación OAuth 2.0
- API Keys
- Rate limiting
- Validación de entrada

## 📝 Notas

- Los endpoints usan `p_auto_rest_auth => FALSE` (sin autenticación)
- El frontend es completamente estático (puede servirse desde cualquier servidor web)
- La base de datos Oracle debe estar accesible desde internet

## 👨‍💻 Autor

Desarrollado para la gestión de cooperativas con Oracle Autonomous Database

## 📄 Licencia

Proyecto educativo - Uso libre
