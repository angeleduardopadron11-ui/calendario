// 1. Importamos la función de tu menú modular
import { iniciarMenu } from "./menu.js";

// 2. ¡La ejecutamos! (Esto hace que el menú funcione con la clase "nav-visible")
iniciarMenu();

// --- DATOS SIMULADOS (MOCK DATA) ---
const misTareas = [
    {
        id: 1,
        propiedad: "Apartamento Badalona Centro",
        direccion: "Calle Mayor 12, 1ºA",
        fecha: "Hoy, 29 de Noviembre",
        hora: "11:00 AM",
        estado: "Pendiente"
    },
    {
        id: 2,
        propiedad: "Rental unit Santa Coloma",
        direccion: "Av. Sant Adrià 45",
        fecha: "Mañana, 30 de Noviembre",
        hora: "10:30 AM",
        estado: "Pendiente"
    },
    {
        id: 3,
        propiedad: "Apto Playa Badalona",
        direccion: "Paseo Marítimo 8",
        fecha: "Ayer, 28 de Noviembre",
        hora: "12:00 PM",
        estado: "Completada"
    }
];

const contenedor = document.getElementById('lista-tareas');

function renderizarTareas() {
    contenedor.innerHTML = '';
    
    misTareas.forEach(tarea => {
        const claseEstado = tarea.estado === 'Completada' ? 'tarea-completada' : '';
        
        contenedor.innerHTML += `
            <div class="card-tarea ${claseEstado}">
                <div class="tarea-info">
                    <span class="badge ${tarea.estado === 'Completada' ? 'bg-exito' : 'bg-pendiente'}">${tarea.estado}</span>
                    <h3>${tarea.propiedad}</h3>
                    <p class="direccion"><i class="bi bi-geo-alt"></i> ${tarea.direccion}</p>
                    <p class="fecha"><i class="bi bi-calendar-event"></i> ${tarea.fecha} - ${tarea.hora}</p>
                </div>
                <div class="tarea-acciones">
                    ${tarea.estado !== 'Completada' 
                        ? `<button class="btn-completar" onclick="completarTarea(${tarea.id})">Marcar como limpiada</button>` 
                        : `<span class="texto-exito"><i class="bi bi-check-circle-fill"></i> Completada</span>`
                    }
                </div>
            </div>
        `;
    });
}

window.completarTarea = function(id) {
    const tarea = misTareas.find(t => t.id === id);
    if(tarea) {
        tarea.estado = 'Completada';
        renderizarTareas(); 
    }
}

// Ejecutamos la función para pintar las tarjetas
renderizarTareas();