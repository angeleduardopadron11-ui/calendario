import { iniciarMenu } from "./menu.js";

import {
    obtenerLimpiezas,
    guardarLimpiezas,
    agregarLimpieza,
    actualizarLimpieza,
    eliminarLimpieza,
} from "./limpiezasStorage.js";

iniciarMenu();

// DATOS DE PRUEBA
// OBTENER LIMPIEZAS GUARDADAS
let limpiezas = obtenerLimpiezas();

// DATOS INICIALES DE PRUEBA
if (limpiezas.length === 0) {

    limpiezas = [
        {
            codigo: "LIM-001",
            inmueble: "Apartamento Barcelona 01",
            fecha: "2026-12-10",
            horaInicio: "11:00 AM",
            horaFin: "2:00 PM",
            observaciones: "Limpieza general del apartamento."
        }
    ];

    guardarLimpiezas(limpiezas);

}

// Próximo código disponible
let siguienteCodigo = limpiezas.reduce((mayor, limpieza) => {

    const numero = Number(limpieza.codigo.split("-")[1]);

    return numero > mayor ? numero : mayor;

}, 0) + 1;

// LISTADO
const listaLimpiezas = document.querySelector("#lista-limpiezas");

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

// CONTROL DE EDICIÓN
let indiceLimpiezaEditando = null;

// FORMATEAR FECHAS
function formatearFecha(fecha) {

    const [anio, mes, dia] = fecha.split("-");

    return `${dia}/${mes}/${anio}`;

}

// MOSTRAR LIMPIEZAS
function mostrarLimpiezas() {

    listaLimpiezas.innerHTML = "";

    limpiezas.forEach((limpieza, indice) => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("card-limpieza");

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
        const botonDetalles = tarjeta.querySelector(".btn-detalles");

        botonDetalles.addEventListener("click", () => {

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
        const botonEditar = tarjeta.querySelector(".btn-editar");

        botonEditar.addEventListener("click", () => {

            indiceLimpiezaEditando = indice;

            // Cargar los datos actuales
            campoInmueble.value = limpieza.inmueble;
            campoFecha.value = limpieza.fecha;
            campoObservaciones.value = limpieza.observaciones;

            // Cambiar título
            tituloModal.textContent = "Editar limpieza";

            // Abrir modal
            modalLimpieza.showModal();

        });

        // BOTÓN ELIMINAR
        const botonEliminar = tarjeta.querySelector(".btn-eliminar");

        botonEliminar.addEventListener("click", () => {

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

// ABRIR MODAL PARA NUEVA LIMPIEZA
botonNuevaLimpieza.addEventListener("click", () => {

    indiceLimpiezaEditando = null;

    formularioLimpieza.reset();

    tituloModal.textContent = "Nueva limpieza";

    modalLimpieza.showModal();

});

// CERRAR MODAL
botonCerrarModal.addEventListener("click", () => {

    modalLimpieza.close();

});

botonCancelarFormulario.addEventListener("click", () => {

    modalLimpieza.close();

});

// GUARDAR O ACTUALIZAR LIMPIEZAS
formularioLimpieza.addEventListener("submit", (event) => {

    event.preventDefault();

    // Obtener los datos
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

        // COMPROBAR SI ESTAMOS EDITANDO O CREANDO
        if (indiceLimpiezaEditando !== null) {

        // Actualizar limpieza existente
        actualizarLimpieza(limpiezaActualizada);

    }       else {

    // Guardar nueva limpieza
    agregarLimpieza(limpiezaActualizada);

    siguienteCodigo++;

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

// MOSTRAR CARGA INICIAL
mostrarLimpiezas();
