// 1. Importamos y ejecutamos el menú global
import { iniciarMenu } from "./menu.js";
iniciarMenu();

// INICIAR RELOJ DE LA BARRA SUPERIOR

function iniciarReloj() {

    const hora = document.querySelector("#reloj-hora");
    const fecha = document.querySelector("#reloj-fecha");

    if (!hora || !fecha) return;

    function actualizarReloj() {

        const ahora = new Date();

        hora.textContent = ahora.toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

        fecha.textContent = ahora.toLocaleDateString("es-ES", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

    }

    actualizarReloj();

    setInterval(actualizarReloj, 1000);

}

// EJECUTAR RELOJ
iniciarReloj();

// 2. Configuración de la API
const API_URL = 'http://127.0.0.1:8000/api/inmuebles/';
const contenedor = document.getElementById('lista-inmuebles');

// 3. Lógica de Paginación
let todosLosInmuebles = [];
const inmueblesPorPagina = 6;
let paginaActual = 1;

const btnAnt = document.getElementById('btn-ant');
const btnSig = document.getElementById('btn-sig');
const infoPag = document.getElementById('info-pag');

// 4. Lógica del Modal (Añadir inmueble)
const modal = document.getElementById('modal-inmueble');
const btnAbrirModal = document.getElementById('btn-abrir-modal');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');

if (btnAbrirModal && modal && btnCerrarModal) {
    btnAbrirModal.addEventListener('click', (e) => {
        e.preventDefault();
        modal.showModal();
    });
    btnCerrarModal.addEventListener('click', () => modal.close());
}

// 5. Cargar Inmuebles (GET)
async function cargarInmuebles() {
    try {
        const response = await fetch(API_URL);
        todosLosInmuebles = await response.json();
        paginaActual = 1; 
        renderizarInmuebles();
    } catch (error) {
        console.error("Error al cargar:", error);
        contenedor.innerHTML = '<p style="color:red; text-align:center; width:100%;">Error al conectar con Django.</p>';
    }
}

function renderizarInmuebles() {
    contenedor.innerHTML = '';
    
    const inicio = (paginaActual - 1) * inmueblesPorPagina;
    const fin = inicio + inmueblesPorPagina;
    const inmueblesPagina = todosLosInmuebles.slice(inicio, fin);

    if (inmueblesPagina.length === 0) {
        contenedor.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No hay inmuebles registrados.</p>';
        return;
    }

    inmueblesPagina.forEach(prop => {
        contenedor.innerHTML += `
            <div class="card-inmueble" id="card-${prop.id}">
                <img src="${prop.imagen}" alt="${prop.nombre}">
                <div class="card-body">
                    <div class="card-title">${prop.nombre}</div>
                    <div class="card-text">
                        <strong>${prop.tipo}</strong><br><br>
                        ${prop.descripcion || 'Sin descripción detallada.'}
                    </div>
                    <!-- AQUÍ ESTÁ EL BOTÓN DE ELIMINAR -->
                    <button class="btn-eliminar" onclick="eliminarInmueble(${prop.id})">Eliminar</button>
                </div>
            </div>
        `;
    });

    actualizarPaginacion();
}

function actualizarPaginacion() {
    const totalPaginas = Math.ceil(todosLosInmuebles.length / inmueblesPorPagina);
    infoPag.textContent = `Página ${paginaActual} de ${totalPaginas || 1}`;
    btnAnt.disabled = paginaActual === 1;
    btnSig.disabled = paginaActual === totalPaginas || totalPaginas === 0;
}

btnAnt.addEventListener('click', () => { if (paginaActual > 1) { paginaActual--; renderizarInmuebles(); } });
btnSig.addEventListener('click', () => { 
    const totalPaginas = Math.ceil(todosLosInmuebles.length / inmueblesPorPagina);
    if (paginaActual < totalPaginas) { paginaActual++; renderizarInmuebles(); } 
});

// 6. Crear Inmueble (POST)
document.getElementById('form-inmueble').addEventListener('submit', async (e) => {
    e.preventDefault(); 
    const formData = new FormData();
    formData.append('nombre', document.getElementById('nombre').value);
    formData.append('descripcion', document.getElementById('descripcion').value);
    formData.append('tipo', document.getElementById('tipo').value);
    formData.append('imagen', document.getElementById('imagen').files[0]);

    try {
        await fetch(API_URL + 'crear/', { method: 'POST', body: formData });
        document.getElementById('form-inmueble').reset(); 
        modal.close(); 
        cargarInmuebles(); 
    } catch (error) {
        console.error("Error al crear:", error);
    }
});

// 7. ELIMINAR INMUEBLE (DELETE) - ¡Aquí está la corrección!
window.eliminarInmueble = async function(id) {
    if(confirm('¿Seguro que deseas eliminar este inmueble?')) {
        try {
            // Hacemos la petición DELETE a Django
            const response = await fetch(API_URL + 'eliminar/' + id + '/', { 
                method: 'DELETE' 
            });
            
            if (response.ok) {
                cargarInmuebles(); // Si Django responde OK, recargamos la lista
            } else {
                alert("Error del servidor al intentar eliminar.");
            }
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    }
}

// Inicializar
cargarInmuebles();