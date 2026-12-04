// 1. Importamos y ejecutamos el menú modular
import { iniciarMenu } from "./menu.js";
iniciarMenu();

// --- DATOS SIMULADOS ---
const tareasEquipo = [
    { id: 1, propiedad: "Apto Badalona Centro", fecha: "29 Nov", operario: "María G.", estado: "Pendiente" },
    { id: 2, propiedad: "Rental unit Santa Coloma", fecha: "29 Nov", operario: "Pedro R.", estado: "Completada" },
    { id: 3, propiedad: "Apto Playa Badalona", fecha: "30 Nov", operario: "María G.", estado: "Pendiente" },
    { id: 4, propiedad: "Estudio Rambla", fecha: "30 Nov", operario: "Lucía M.", estado: "Completada" },
    { id: 5, propiedad: "Loft Gracia", fecha: "01 Dic", operario: "Carlos T.", estado: "Pendiente" },
    { id: 6, propiedad: "Casa Badalona", fecha: "02 Dic", operario: "Ana P.", estado: "Pendiente" },
    { id: 7, propiedad: "Piso Centro", fecha: "02 Dic", operario: "Pedro R.", estado: "Completada" }
];

// --- LÓGICA DE PAGINACIÓN ---
const filasPorPagina = 4;
let paginaActual = 1;

const cuerpoTabla = document.getElementById('cuerpo-tabla');
const btnAnterior = document.getElementById('btn-anterior');
const btnSiguiente = document.getElementById('btn-siguiente');
const infoPagina = document.getElementById('info-pagina');

function renderizarTabla() {
    cuerpoTabla.innerHTML = '';
    
    const inicio = (paginaActual - 1) * filasPorPagina;
    const fin = inicio + filasPorPagina;
    const tareasPagina = tareasEquipo.slice(inicio, fin);

    tareasPagina.forEach(tarea => {
        const claseEstado = tarea.estado === 'Completada' ? 'estado-completada' : 'estado-pendiente';
        
        // Si está completada, el checkbox estará marcado (checked)
        const isChecked = tarea.estado === 'Completada' ? 'checked' : '';

        cuerpoTabla.innerHTML += `
            <tr>
                <td><strong>${tarea.propiedad}</strong></td>
                <td>${tarea.fecha}</td>
                <td>${tarea.operario}</td>
                <td><span class="badge-estado ${claseEstado}">${tarea.estado}</span></td>
                <td style="text-align: center;">
                    <!-- AQUÍ ESTÁ EL CAMBIO: Ahora es un checkbox -->
                    <input type="checkbox" class="check-tarea" ${isChecked} 
                           onchange="cambiarEstado(${tarea.id}, this.checked)">
                </td>
            </tr>
        `;
    });

    actualizarControles();
}

function actualizarControles() {
    const totalPaginas = Math.ceil(tareasEquipo.length / filasPorPagina);
    infoPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;
    btnAnterior.disabled = paginaActual === 1;
    btnSiguiente.disabled = paginaActual === totalPaginas;
}

// Función modificada: Recibe si el checkbox está marcado (true) o no (false)
window.cambiarEstado = function(id, isChecked) {
    const tarea = tareasEquipo.find(t => t.id === id);
    if(tarea) {
        // Si está marcado, es Completada. Si no, es Pendiente.
        tarea.estado = isChecked ? 'Completada' : 'Pendiente';
        renderizarTabla(); 
    }
}

// Eventos de los botones de paginación
btnAnterior.addEventListener('click', () => {
    if (paginaActual > 1) {
        paginaActual--;
        renderizarTabla();
    }
});

btnSiguiente.addEventListener('click', () => {
    const totalPaginas = Math.ceil(tareasEquipo.length / filasPorPagina);
    if (paginaActual < totalPaginas) {
        paginaActual++;
        renderizarTabla();
    }
});

// Inicializar
renderizarTabla();