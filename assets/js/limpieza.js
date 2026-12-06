
import { iniciarMenu } from "./menu.js";

import {
    obtenerLimpiezas,
    guardarLimpiezas,
    agregarLimpieza,
    actualizarLimpieza,
    eliminarLimpieza,
} from "./limpiezasStorage.js";


// =========================================
// INICIAR MENÚ
// =========================================

iniciarMenu();


// =========================================
// OBTENER LIMPIEZAS GUARDADAS
// =========================================

let limpiezas = obtenerLimpiezas();



// =========================================
// CONTROL DE CÓDIGOS
// =========================================

let siguienteCodigo = limpiezas.reduce((mayor, limpieza) => {

    const numero = Number(limpieza.codigo.split("-")[1]);

    return numero > mayor ? numero : mayor;

}, 0) + 1;


// =========================================
// ELEMENTOS HTML
// =========================================

// LISTADO
const listaLimpiezas = document.querySelector("#lista-limpiezas");

// PAGINACIÓN
const botonAnterior = document.querySelector("#pagina-anterior");
const botonSiguiente = document.querySelector("#pagina-siguiente");
const indicadorPagina = document.querySelector("#indicador-pagina");

// MODAL
const modalLimpieza = document.querySelector("#modal-limpieza");
const tituloModal = modalLimpieza.querySelector(".modal-encabezado h2");

// BOTONES
const botonNuevaLimpieza = document.querySelector("#nueva-limpieza");
const botonCerrarModal = document.querySelector("#cerrar-modal");
const botonCancelarFormulario = document.querySelector("#cancelar-formulario");

// FORMULARIO
const formularioLimpieza = document.querySelector("#form-limpieza");

// CAMPOS
const campoInmueble = document.querySelector("#inmueble");
const campoFecha = document.querySelector("#fecha-limpieza");
const campoObservaciones = document.querySelector("#observaciones");


// =========================================
// VARIABLES DE CONTROL
// =========================================

// Cantidad de tarjetas por página
const LIMPIEZAS_POR_PAGINA = 4;

// Página actual
let paginaActual = 1;

// Índice de la limpieza que estamos editando
let indiceLimpiezaEditando = null;


// =========================================
// FORMATEAR FECHAS
// =========================================

function formatearFecha(fecha) {

    const [anio, mes, dia] = fecha.split("-");

    return `${dia}/${mes}/${anio}`;

}


// =========================================
// ACTUALIZAR PAGINACIÓN
// =========================================

function actualizarPaginacion() {

    const totalPaginas = Math.max(
        1,
        Math.ceil(limpiezas.length / LIMPIEZAS_POR_PAGINA)
    );

    // Evitar permanecer en una página inexistente
    if (paginaActual > totalPaginas) {

        paginaActual = totalPaginas;

    }

    // Actualizar indicador
    indicadorPagina.textContent =
        `${paginaActual} / ${totalPaginas}`;

    // Habilitar o deshabilitar botones
    botonAnterior.disabled = paginaActual === 1;

    botonSiguiente.disabled = paginaActual === totalPaginas;

}


// =========================================
// MOSTRAR LIMPIEZAS
// =========================================

function mostrarLimpiezas() {

    // Limpiar tarjetas anteriores
    listaLimpiezas.innerHTML = "";

    // ESTADO VACÍO
    if (limpiezas.length === 0) {

        listaLimpiezas.innerHTML = `
            <div class="estado-vacio">

                <i class="bi bi-calendar2-check"></i>

                <h3>No hay limpiezas programadas</h3>

                <p>
                    Cuando registres una nueva limpieza,
                    aparecerá aquí.
                </p>

            </div>
        `;

        // Ocultar navegación
        document.querySelector(".paginacion-limpiezas").style.display = "none";

        // Reiniciar indicador
        indicadorPagina.textContent = "0 / 0";

        return;
    }

    // Mostrar navegación
    document.querySelector(".paginacion-limpiezas").style.display = "flex";

    // Actualizar paginación
    actualizarPaginacion();

    // Determinar tarjetas de la página actual
    const inicio = (paginaActual - 1) * LIMPIEZAS_POR_PAGINA;
    const fin = inicio + LIMPIEZAS_POR_PAGINA;

    const limpiezasPagina = limpiezas.slice(inicio, fin);

    // Crear tarjetas
    limpiezasPagina.forEach((limpieza, posicion) => {

        const indice = inicio + posicion;

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("card-limpieza", "entrada-tarjeta");

        tarjeta.innerHTML = `

            <div class="limpieza-encabezado">

                <span class="limpieza-codigo">
                    ${limpieza.codigo}
                </span>

            </div>

            <h3 class="limpieza-inmueble">
                ${limpieza.inmueble}
            </h3>

            <div class="limpieza-detalles">

                <p>
                    <i class="bi bi-calendar-check"></i>
                    Fecha: ${formatearFecha(limpieza.fecha)}
                </p>

                <p>
                    <i class="bi bi-clock"></i>
                    Horario: ${limpieza.horaInicio} - ${limpieza.horaFin}
                </p>

            </div>

            <div class="botones-limpieza">

                <button class="btn-detalles">
                    <i class="bi bi-eye"></i>
                    Detalles
                </button>

                <button class="btn-editar">
                    <i class="bi bi-pencil"></i>
                    Editar
                </button>

                <button class="btn-eliminar">
                    <i class="bi bi-trash"></i>
                    Eliminar
                </button>

            </div>

        `;

        listaLimpiezas.appendChild(tarjeta);

        // BOTÓN DETALLES
        tarjeta.querySelector(".btn-detalles")
            .addEventListener("click", () => {

                alert(
                    `DETALLES DE LA LIMPIEZA\n\n` +
                    `Código: ${limpieza.codigo}\n` +
                    `Inmueble: ${limpieza.inmueble}\n` +
                    `Fecha: ${formatearFecha(limpieza.fecha)}\n` +
                    `Horario: ${limpieza.horaInicio} - ${limpieza.horaFin}\n` +
                    `Observaciones: ${limpieza.observaciones || "Sin observaciones"}`
                );

            });

        // BOTÓN EDITAR
        tarjeta.querySelector(".btn-editar")
            .addEventListener("click", () => {

                indiceLimpiezaEditando = indice;

                campoInmueble.value = limpieza.inmueble;
                campoFecha.value = limpieza.fecha;
                campoObservaciones.value = limpieza.observaciones || "";

                tituloModal.textContent = "Editar limpieza";

                modalLimpieza.showModal();

            });

        // BOTÓN ELIMINAR
        tarjeta.querySelector(".btn-eliminar")
            .addEventListener("click", () => {

                const confirmar = confirm(
                    `¿Estás segura de que deseas eliminar la limpieza ${limpieza.codigo}?`
                );

                if (!confirmar) {
                    return;
                }

                eliminarLimpieza(limpieza.codigo);

                limpiezas = obtenerLimpiezas();

                mostrarLimpiezas();

                alert("La limpieza ha sido eliminada correctamente.");

            });

    });

}



// =========================================
// BOTÓN PÁGINA ANTERIOR
// =========================================

botonAnterior.addEventListener("click", () => {

    if (paginaActual > 1) {

        paginaActual--;

        mostrarLimpiezas();

    }

});


// =========================================
// BOTÓN PÁGINA SIGUIENTE
// =========================================

botonSiguiente.addEventListener("click", () => {

    const totalPaginas = Math.ceil(
        limpiezas.length / LIMPIEZAS_POR_PAGINA
    );

    if (paginaActual < totalPaginas) {

        paginaActual++;

        mostrarLimpiezas();

    }

});


// =========================================
// ABRIR MODAL PARA NUEVA LIMPIEZA
// =========================================

botonNuevaLimpieza.addEventListener("click", () => {

    indiceLimpiezaEditando = null;

    formularioLimpieza.reset();

    tituloModal.textContent = "Nueva limpieza";

    modalLimpieza.showModal();

});


// =========================================
// CERRAR MODAL
// =========================================

botonCerrarModal.addEventListener("click", () => {

    modalLimpieza.close();

});

botonCancelarFormulario.addEventListener("click", () => {

    modalLimpieza.close();

});


// =========================================
// GUARDAR O ACTUALIZAR LIMPIEZAS
// =========================================

formularioLimpieza.addEventListener("submit", (event) => {

    event.preventDefault();

    // Obtener datos
    const inmueble = campoInmueble.value;
    const fecha = campoFecha.value;
    const observaciones = campoObservaciones.value.trim();


    // Validar fecha
    if (!fecha) {

        alert("Debes seleccionar una fecha para la limpieza.");

        return;

    }


    // Crear objeto de limpieza
    const limpiezaActualizada = {

        codigo: indiceLimpiezaEditando !== null
            ? limpiezas[indiceLimpiezaEditando].codigo
            : `LIM-${String(siguienteCodigo).padStart(3, "0")}`,

        inmueble: inmueble,
        fecha: fecha,
        horaInicio: "11:00 AM",
        horaFin: "2:00 PM",
        observaciones: observaciones

    };


    // =====================================
    // COMPROBAR SI EDITAMOS O REGISTRAMOS
    // =====================================

    if (indiceLimpiezaEditando !== null) {

        // Actualizar limpieza existente
        actualizarLimpieza(limpiezaActualizada);

    } else {

        // Registrar nueva limpieza
        agregarLimpieza(limpiezaActualizada);

        siguienteCodigo++;

        // Ir a la última página para mostrarla
        limpiezas = obtenerLimpiezas();

        paginaActual = Math.ceil(
            limpiezas.length / LIMPIEZAS_POR_PAGINA
        );

    }


    // Recuperar datos actualizados
    limpiezas = obtenerLimpiezas();


    // Actualizar tarjetas
    mostrarLimpiezas();


    // Restablecer edición
    indiceLimpiezaEditando = null;

    // Limpiar formulario
    formularioLimpieza.reset();

    // Cerrar modal
    modalLimpieza.close();

    alert("¡Limpieza guardada correctamente!");

});


// =========================================
// CARGA INICIAL
// =========================================

mostrarLimpiezas();
