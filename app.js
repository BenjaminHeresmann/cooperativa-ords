/* ==========================================
   APLICACIÓN - COOPERATIVA
   Consumo directo de endpoints AUTO REST
   ========================================== */

// Configuración de la API
const API_BASE = 'https://g00732ada5aaa1f-taller.adb.sa-valparaiso-1.oraclecloudapps.com/ords/cooperativa';

// ==========================================
// Listar productos de un socio
async function listarProductosSocio() {
    const id = document.getElementById('productosSocioId').value;
    const resultado = document.getElementById('resultadoProductosSocio');
    if (!id) {
        mostrarError(resultado, 'Por favor ingresa el número de socio para ver sus productos');
        return;
    }
    mostrarCargando(resultado);
    try {
        const response = await fetch(`${API_BASE}/consultas/socio/${id}/productos`);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        const data = await response.json();
        if (!data || !data.items || data.items.length === 0) {
            mostrarError(resultado, `El socio N°${id} no tiene productos asociados.`);
            return;
        }
        resultado.className = 'resultado success';
        resultado.innerHTML = `
            <h3>Productos del Socio (${data.items.length})</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>N° Solicitud</th>
                        <th>Código</th>
                        <th>Nombre Producto</th>
                        <th>Fecha Solicitud</th>
                        <th>Ahorro Mensual</th>
                        <th>Total Ahorrado</th>
                        <th>% Máx. Rescate</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.items.map(prod => `
                        <tr>
                            <td>${prod.nro_solic_prod || '-'}</td>
                            <td>${prod.cod_prod_inv}</td>
                            <td>${prod.nombre_prod_inv}</td>
                            <td>${formatFecha(prod.fecha_solic_prod)}</td>
                            <td>${formatMoneda(prod.ahorro_minimo_mensual)}</td>
                            <td>${formatMoneda(prod.monto_total_ahorrado)}</td>
                            <td>${prod.porc_maximo_rescate}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        mostrarError(resultado, `Error al listar productos del socio: ${error.message}`);
    }
}

// Listar créditos de un socio
async function listarCreditosSocio() {
    const id = document.getElementById('creditosSocioId').value;
    const resultado = document.getElementById('resultadoCreditosSocio');
    if (!id) {
        mostrarError(resultado, 'Por favor ingresa el número de socio para ver sus créditos');
        return;
    }
    mostrarCargando(resultado);
    try {
        const response = await fetch(`${API_BASE}/consultas/socio/${id}/creditos`);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        const data = await response.json();
        if (!data || !data.items || data.items.length === 0) {
            mostrarError(resultado, `El socio N°${id} no tiene créditos asociados.`);
            return;
        }
        resultado.className = 'resultado success';
        resultado.innerHTML = `
            <h3>Créditos del Socio (${data.items.length})</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>N° Solicitud</th>
                        <th>Código</th>
                        <th>Nombre Crédito</th>
                        <th>Fecha Solicitud</th>
                        <th>Fecha Otorgación</th>
                        <th>Monto Solicitado</th>
                        <th>Monto Total</th>
                        <th>Total Cuotas</th>
                        <th>Tasa Anual</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.items.map(credito => `
                        <tr>
                            <td>${credito.nro_solic_credito || '-'}</td>
                            <td>${credito.cod_credito}</td>
                            <td>${credito.nombre_credito}</td>
                            <td>${formatFecha(credito.fecha_solic_cred)}</td>
                            <td>${formatFecha(credito.fecha_otorga_cred)}</td>
                            <td>${formatMoneda(credito.monto_solicitado)}</td>
                            <td>${formatMoneda(credito.monto_total_credito)}</td>
                            <td>${credito.total_cuotas_credito || '-'}</td>
                            <td>${credito.tasa_interes_anual}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        mostrarError(resultado, `Error al listar créditos del socio: ${error.message}`);
    }
}

// Mostrar estadísticas generales
async function mostrarEstadisticas() {
    const resultado = document.getElementById('resultadoEstadisticas');
    mostrarCargando(resultado);
    try {
        const response = await fetch(`${API_BASE}/estadisticas`);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        const data = await response.json();
        // Renderizado genérico, puedes personalizar según el JSON real
        resultado.className = 'resultado success';
        resultado.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    } catch (error) {
        mostrarError(resultado, `Error al obtener estadísticas: ${error.message}`);
    }
}
// NAVEGACIÓN ENTRE TABS
// ==========================================
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        // Remover active de todos
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Activar seleccionado
        tab.classList.add('active');
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(`tab-${tabId}`).classList.add('active');
        
        // Limpiar resultados al cambiar de tab
        document.querySelectorAll('.resultado').forEach(r => r.innerHTML = '');
    });
});

// ==========================================
// FUNCIONES DE SOCIOS
// ==========================================

async function buscarSocio() {
    const id = document.getElementById('buscarSocioId').value;
    const resultado = document.getElementById('resultadoSocios');
    
    if (!id) {
        mostrarError(resultado, 'Por favor ingresa un número de socio');
        return;
    }
    
    mostrarCargando(resultado);
    
    try {
        const response = await fetch(`${API_BASE}/socio/${id}`);
        if (!response.ok) {
            if (response.status === 404) {
                mostrarError(resultado, `No se encontró el socio con ID ${id}`);
                return;
            }
            throw new Error(`Error ${response.status}`);
        }
        const socio = await response.json();
        if (!socio || !socio.nro_socio) {
            mostrarError(resultado, `No se encontró el socio con ID ${id}`);
            return;
        }
        resultado.className = 'resultado success';
        resultado.innerHTML = `
            <div class="data-card">
                <h3>Información del Socio</h3>
                <div class="field"><strong>Número:</strong> <span>${socio.nro_socio}</span></div>
                <div class="field"><strong>RUT:</strong> <span>${socio.numrun}-${socio.dvrun}</span></div>
                <div class="field"><strong>Nombre:</strong> <span>${socio.pnombre} ${socio.snombre || ''}</span></div>
                <div class="field"><strong>Apellidos:</strong> <span>${socio.appaterno} ${socio.apmaterno || ''}</span></div>
                <div class="field"><strong>Dirección:</strong> <span>${socio.direccion || 'No registrada'}</span></div>
                <div class="field"><strong>Fecha Nacimiento:</strong> <span>${formatFecha(socio.fecha_nacimiento)}</span></div>
                <div class="field"><strong>Fecha Inscripción:</strong> <span>${formatFecha(socio.fecha_inscripcion)}</span></div>
            </div>
        `;
    } catch (error) {
        mostrarError(resultado, `Error al buscar socio: ${error.message}`);
    }
}

async function listarSocios() {
    const resultado = document.getElementById('resultadoSocios');
    mostrarCargando(resultado);
    
    try {
        const response = await fetch(`${API_BASE}/socio/?limit=50`);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data || !data.items || data.items.length === 0) {
            mostrarError(resultado, 'No hay socios registrados');
            return;
        }
        
        resultado.className = 'resultado success';
        resultado.innerHTML = `
            <h3>Lista de Socios (${data.items.length})</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>N°</th>
                        <th>RUT</th>
                        <th>Nombre Completo</th>
                        <th>Fecha Inscripción</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.items.map(socio => `
                        <tr>
                            <td>${socio.nro_socio}</td>
                            <td>${socio.numrun}-${socio.dvrun}</td>
                            <td>${socio.pnombre} ${socio.appaterno}</td>
                            <td>${formatFecha(socio.fecha_inscripcion)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        mostrarError(resultado, `Error al listar socios: ${error.message}`);
    }
}

// ==========================================
// FUNCIONES DE PRODUCTOS
// ==========================================

async function listarProductos() {
    const resultado = document.getElementById('resultadoProductos');
    mostrarCargando(resultado);
    
    try {
        const response = await fetch(`${API_BASE}/productos/`);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data || !data.items || data.items.length === 0) {
            mostrarError(resultado, 'No hay productos registrados');
            return;
        }
        
        resultado.className = 'resultado success';
        resultado.innerHTML = `
            <h3>Productos de Inversión (${data.items.length})</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Tasa Anual</th>
                        <th>Ahorro Mínimo Mensual</th>
                        <th>% Máximo Rescate</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.items.map(prod => `
                        <tr>
                            <td>${prod.cod_prod_inv}</td>
                            <td>${prod.nombre_prod_inv}</td>
                            <td>${prod.tasa_prod_inv}%</td>
                            <td>${formatMoneda(prod.ahorro_minimo_mensual)}</td>
                            <td>${prod.porc_maximo_rescate}%</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        mostrarError(resultado, `Error al listar productos: ${error.message}`);
    }
}

// ==========================================
// FUNCIONES DE CRÉDITOS
// ==========================================

async function listarCreditos() {
    const resultado = document.getElementById('resultadoCreditos');
    mostrarCargando(resultado);
    
    try {
        const response = await fetch(`${API_BASE}/creditos/`);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data || !data.items || data.items.length === 0) {
            mostrarError(resultado, 'No hay créditos registrados');
            return;
        }
        
        resultado.className = 'resultado success';
        resultado.innerHTML = `
            <h3>Tipos de Créditos (${data.items.length})</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Tasa Interés Anual</th>
                        <th>N° Máximo Cuotas</th>
                        <th>Descripción</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.items.map(credito => `
                        <tr>
                            <td>${credito.cod_credito}</td>
                            <td>${credito.nombre_credito}</td>
                            <td>${credito.tasa_interes_anual}%</td>
                            <td>${credito.nro_maximo_cuotas}</td>
                            <td>${credito.desc_credito || '-'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        mostrarError(resultado, `Error al listar créditos: ${error.message}`);
    }
}

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function mostrarCargando(elemento) {
    elemento.className = 'resultado loading';
    elemento.innerHTML = '<p>Cargando datos...</p>';
}

function mostrarError(elemento, mensaje) {
    elemento.className = 'resultado error';
    elemento.innerHTML = `<p>${mensaje}</p>`;
}

function formatFecha(fecha) {
    if (!fecha) return 'No registrada';
    try {
        const date = new Date(fecha);
        return date.toLocaleDateString('es-CL', { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit' 
        });
    } catch {
        return fecha;
    }
}

function formatMoneda(valor) {
    if (!valor) return '$0';
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0
    }).format(valor);
}

// ==========================================
// INIT
// ==========================================
console.log('Aplicación COOPERATIVA cargada correctamente');
console.log('API Base:', API_BASE);
