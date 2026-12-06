
import { obtenerLimpiezas } from "./limpiezasStorage.js";
import { irAFecha } from "./calendario.js";

export function iniciarBuscadorAdmin() {

    const buscador = document.querySelector("#buscador-global-admin");
    const resultados = document.querySelector("#resultados-busqueda-admin");

    if (!buscador || !resultados) return;

    // Normalizar texto para facilitar las búsquedas
    function normalizarTexto(texto) {
        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // Convertir AAAA-MM-DD a DD/MM/AAAA
    function formatearFecha(fecha) {
        if (!fecha) return "";

        const [año, mes, dia] = fecha.split("-");

        return `${dia}/${mes}/${año}`;
    }

    // Buscar y mostrar coincidencias
    function mostrarResultados() {

        const termino = normalizarTexto(buscador.value);

        resultados.innerHTML = "";

        if (!termino) {
            resultados.classList.remove("resultados-visibles");
            return;
        }

        const limpiezas = obtenerLimpiezas();

        const coincidencias = limpiezas
            .filter(limpieza => {

                const codigo = normalizarTexto(limpieza.codigo);
                const inmueble = normalizarTexto(limpieza.inmueble);
                const fecha = normalizarTexto(limpieza.fecha);
                const fechaFormateada = normalizarTexto(
                    formatearFecha(limpieza.fecha)
                );

                return (
                    codigo.includes(termino) ||
                    inmueble.includes(termino) ||
                    fecha.includes(termino) ||
                    fechaFormateada.includes(termino)
                );

            })
            .sort((a, b) => {

                const comparacionFecha =
                    (a.fecha || "").localeCompare(b.fecha || "");

                if (comparacionFecha !== 0) {
                    return comparacionFecha;
                }

                return (a.horaInicio || "").localeCompare(
                    b.horaInicio || ""
                );

            });

        resultados.classList.add("resultados-visibles");

        // Mostrar mensaje si no hay coincidencias
        if (coincidencias.length === 0) {

            const mensaje = document.createElement("p");

            mensaje.classList.add("sin-resultados-busqueda");
            mensaje.textContent = "No se encontraron limpiezas.";

            resultados.appendChild(mensaje);

            return;
        }

        // Mostrar máximo cinco resultados
        const resultadosVisibles = coincidencias.slice(0, 5);

        resultadosVisibles.forEach(limpieza => {

            const boton = document.createElement("button");

            boton.type = "button";
            boton.classList.add("resultado-busqueda");

            const informacion = document.createElement("span");

            informacion.classList.add("informacion-resultado");

            const codigo = document.createElement("strong");

            codigo.textContent = limpieza.codigo || "Sin código";

            const inmueble = document.createElement("small");

            inmueble.textContent =
                limpieza.inmueble || "Inmueble sin nombre";

            const fecha = document.createElement("small");

            fecha.textContent = formatearFecha(limpieza.fecha);

            informacion.append(codigo, inmueble, fecha);

            const icono = document.createElement("i");

            icono.className = "bi bi-arrow-up-right";

            boton.append(informacion, icono);

            // Ir directamente a la fecha seleccionada
            boton.addEventListener("click", () => {

    console.log("1. Clic en sugerencia:", limpieza);

    console.log("2. Fecha enviada:", limpieza.fecha);

    irAFecha(limpieza.fecha);

    console.log("3. Se ejecutó irAFecha");

    buscador.value = "";
    resultados.innerHTML = "";

    resultados.classList.remove("resultados-visibles");

});

        resultados.appendChild(boton);

        });

        // Avisar si existen más coincidencias
        if (coincidencias.length > 5) {

            const aviso = document.createElement("p");

            aviso.classList.add("aviso-resultados");

            aviso.textContent =
                `Se encontraron ${coincidencias.length} limpiezas. Refina tu búsqueda para ver otras.`;

            resultados.appendChild(aviso);

        }

    }

    // Buscar mientras se escribe
    buscador.addEventListener("input", mostrarResultados);

    // Cerrar resultados al hacer clic fuera
    document.addEventListener("click", evento => {

        if (
            !buscador.contains(evento.target) &&
            !resultados.contains(evento.target)
        ) {
            resultados.classList.remove("resultados-visibles");
        }

    });

    // Cerrar resultados con Escape
    buscador.addEventListener("keydown", evento => {

        if (evento.key === "Escape") {

            resultados.classList.remove("resultados-visibles");
            buscador.blur();

        }

    });

    // Actualizar búsqueda cuando cambien las limpiezas
    window.addEventListener("limpiezasActualizadas", mostrarResultados);

}
