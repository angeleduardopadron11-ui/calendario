import { iniciarMenu } from "./menu.js";
iniciarMenu();

const filasPorPagina = 4;
let paginaActual = 1;
let todasLasTareas = []; // Aquí se guardarán los datos que vengan de Python

const cuerpoTabla = document.getElementById('cuerpo-tabla');
const btnAnterior = document.getElementById('btn-anterior');
const btnSiguiente = document.getElementById('btn-siguiente');
const infoPagina = document.getElementById('info-pagina');

// 1. Petición GET a Django para traer los datos reales
async function cargarDatos() {
    try {
        // Hacemos la petición a nuestra API en Python
        const response = await fetch('http://127.0.0.1:8000/api/jefe/');
        const data = await response.json();

        // Actualizamos los números de arriba con lo que dice Python
        document.getElementById('kpi-total').textContent = data.kpis.total;
        document.getElementById('kpi-pendientes').textContent = data.kpis.pendientes;
        document.getElementById('kpi-completados').textContent = data.kpis.completadas;

        // Guardamos las tareas y dibujamos la tabla
        todasLasTareas = data.tareas;
        renderizarTabla();

    } catch (error) {
        console.error("Error conectando a Django. ¿El servidor está encendido?", error);
        alert("No se pudo conectar con el servidor de Django. Revisa la terminal.");
    }
}

// 2. Dibujar la tabla con paginación
function renderizarTabla() {
    cuerpoTabla.innerHTML = '';
    
    const inicio = (paginaActual - 1) * filasPorPagina;
    const fin = inicio + filasPorPagina;
    const tareasPagina = todasLasTareas.slice(inicio, fin);

    // Si no hay tareas en la base de datos
    if (todasLasTareas.length === 0) {
        cuerpoTabla.innerHTML = `<tr><td colspan="5" style="text-align:center;">No hay tareas registradas en la base de datos.</td></tr>`;
        actualizarControles();
        return;
    }

    tareasPagina.forEach(tarea => {
        const claseEstado = tarea.estado === 'Completada' ? 'estado-completada' : 'estado-pendiente';
        const isChecked = tarea.estado === 'Completada' ? 'checked' : '';

        cuerpoTabla.innerHTML += `
            <tr>
                <td><strong>${tarea.propiedad}</strong></td>
                <td>${tarea.fecha}</td>
                <td>${tarea.operario}</td>
                <td><span class="badge-estado ${claseEstado}">${tarea.estado}</span></td>
                <td style="text-align: center;">
                    <input type="checkbox" class="check-tarea" ${isChecked} 
                           onchange="actualizarEstadoPython(${tarea.id}, this.checked)">
                </td>
            </tr>
        `;
    });

    actualizarControles();
}

function actualizarControles() {
    const totalPaginas = Math.ceil(todasLasTareas.length / filasPorPagina) || 1;
    infoPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;
    btnAnterior.disabled = paginaActual === 1;
    btnSiguiente.disabled = paginaActual === totalPaginas || totalPaginas === 0;
}

// 3. Enviar el cambio del checkbox a Python (POST)
window.actualizarEstadoPython = async function(id, isChecked) {
    const nuevoEstado = isChecked ? 'COMPLETADA' : 'PENDIENTE';
    
    try {
        // Le decimos a Django que actualice la tarea
        await fetch(`http://127.0.0.1:8000/api/jefe/tarea/${id}/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ estado: nuevoEstado })
        });
        
        // Volvemos a pedir los datos a Python para actualizar los KPIs
        cargarDatos(); 
        
    } catch (error) {
        console.error("Error al actualizar el estado en la BD:", error);
    }
}

// Eventos de paginación
btnAnterior.addEventListener('click', () => {
    if (paginaActual > 1) { paginaActual--; renderizarTabla(); }
});
btnSiguiente.addEventListener('click', () => {
    const totalPaginas = Math.ceil(todasLasTareas.length / filasPorPagina);
    if (paginaActual < totalPaginas) { paginaActual++; renderizarTabla(); }
});

// Iniciar la carga al abrir la página
cargarDatos();