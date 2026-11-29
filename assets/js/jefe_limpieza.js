// 1. Importamos y ejecutamos el menú modular
import { iniciarMenu } from "./menu.js";
iniciarMenu();

// --- DATOS SIMULADOS (Vista global del equipo) ---
const tareasEquipo = [
    { id: 1, propiedad: "Apto Badalona Centro", fecha: "29 Nov", operario: "María G.", estado: "Pendiente" },
    { id: 2, propiedad: "Rental unit Santa Coloma", fecha: "29 Nov", operario: "Pedro R.", estado: "Completada" },
    { id: 3, propiedad: "Apto Playa Badalona", fecha: "30 Nov", operario: "María G.", estado: "Pendiente" },
    { id: 4, propiedad: "Estudio Rambla", fecha: "30 Nov", operario: "Lucía M.", estado: "Completada" }
];

const cuerpoTabla = document.getElementById('cuerpo-tabla');

function renderizarTabla() {
    cuerpoTabla.innerHTML = '';

    tareasEquipo.forEach(tarea => {
        const claseEstado = tarea.estado === 'Completada' ? 'estado-completada' : 'estado-pendiente';
        
        cuerpoTabla.innerHTML += `
            <tr>
                <td><strong>${tarea.propiedad}</strong></td>
                <td>${tarea.fecha}</td>
                <td>${tarea.operario}</td>
                <td><span class="badge-estado ${claseEstado}">${tarea.estado}</span></td>
                <td>
                    ${tarea.estado === 'Pendiente' 
                        ? `<button class="btn-reasignar" onclick="alert('Aquí se abrirá un modal para cambiar al operario')">Reasignar</button>` 
                        : `<i class="bi bi-check-circle-fill text-verde" style="font-size:1.2rem;"></i>`}
                </td>
            </tr>
        `;
    });
}

renderizarTabla();