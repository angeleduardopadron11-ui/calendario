
import { obtenerLimpiezas } from "./limpiezasStorage.js";

export function iniciarTarjetasAdmin() {

    // =====================================
    // 1. CONTADORES DEL PANEL
    // =====================================

    const contadores = document.querySelectorAll(
        ".tarjeta-resumen .numero-resumen"
    );

    if (contadores.length >= 4) {

        const [
            contadorInmuebles,
            contadorLimpiezas,
            contadorHoy,
            contadorPersonal
        ] = contadores;

        // Contar inmuebles registrados
        fetch("http://127.0.0.1:8000/api/inmuebles/")
            .then(response => {

                if (!response.ok) {
                    throw new Error("No se pudieron obtener los inmuebles");
                }

                return response.json();
            })
            .then(data => {
                contadorInmuebles.textContent = data.length;
            })
            .catch(error => {
                console.error("Error al contar inmuebles:", error);
                contadorInmuebles.textContent = "--";
            });

        // Personal pendiente de implementar
        contadorPersonal.textContent = "--";

        // Actualizar los contadores de limpieza
        function actualizarContadoresLimpieza() {

            const limpiezas = obtenerLimpiezas();

            contadorLimpiezas.textContent = limpiezas.length;

            const ahora = new Date();

            const fechaHoy = [
                ahora.getFullYear(),
                String(ahora.getMonth() + 1).padStart(2, "0"),
                String(ahora.getDate()).padStart(2, "0")
            ].join("-");

            const limpiezasHoy = limpiezas.filter(limpieza => {
                return limpieza.fecha === fechaHoy;
            });

            contadorHoy.textContent = limpiezasHoy.length;
        }

        actualizarContadoresLimpieza();

        window.addEventListener("limpiezasActualizadas", actualizarContadoresLimpieza);
    }


    // =====================================
    // 2. TARJETA DE PRÓXIMAS LIMPIEZAS
    // =====================================

    const contenedor = document.querySelector(
        "#lista-proximas-limpiezas"
    );

    if (!contenedor) {
        return;
    }

    const LIMPIEZAS_POR_PAGINA = 3;

    let paginaActual = 1;

    // Obtener la fecha actual en formato AAAA-MM-DD
    function obtenerFechaHoy() {

        const ahora = new Date();

        return [
            ahora.getFullYear(),
            String(ahora.getMonth() + 1).padStart(2, "0"),
            String(ahora.getDate()).padStart(2, "0")
        ].join("-");
    }

    // Formatear la fecha para mostrarla
    function formatearFecha(fecha) {

        const [año, mes, dia] = fecha.split("-");

        return `${dia}/${mes}/${año}`;
    }

    // Crear un registro de limpieza
    function crearRegistro(limpieza) {

        const registro = document.createElement("article");

        registro.classList.add("limpieza-proxima");

        // Nombre del inmueble
        const inmueble = document.createElement("h3");

        inmueble.classList.add("limpieza-inmueble");
        inmueble.textContent = limpieza.inmueble || "Inmueble sin nombre";

        // Fecha y horario
        const informacion = document.createElement("div");

        informacion.classList.add("limpieza-fecha-horario");

        const fecha = document.createElement("span");

        fecha.innerHTML = '<i class="bi bi-calendar-event"></i>';
        fecha.append(document.createTextNode(
            formatearFecha(limpieza.fecha)
        ));

        const horario = document.createElement("span");

        horario.innerHTML = '<i class="bi bi-clock"></i>';
        horario.append(document.createTextNode(
            `${limpieza.horaInicio} - ${limpieza.horaFin}`
        ));

        informacion.append(fecha, horario);

        registro.append(inmueble, informacion);

        return registro;
    }

    // Crear la paginación
    function crearPaginacion(totalPaginas) {

        const paginacion = document.createElement("div");

        paginacion.classList.add("paginacion-proximas");

        const botonAnterior = document.createElement("button");

        botonAnterior.type = "button";
        botonAnterior.textContent = "Anterior";
        botonAnterior.disabled = paginaActual === 1;

        botonAnterior.addEventListener("click", () => {

            if (paginaActual > 1) {
                paginaActual--;
                mostrarProximasLimpiezas();
            }

        });

        const numeroPagina = document.createElement("span");

        numeroPagina.classList.add("numero-pagina-proximas");

        numeroPagina.textContent =
            `${paginaActual} / ${totalPaginas}`;

        const botonSiguiente = document.createElement("button");

        botonSiguiente.type = "button";
        botonSiguiente.textContent = "Siguiente";
        botonSiguiente.disabled = paginaActual === totalPaginas;

        botonSiguiente.addEventListener("click", () => {

            if (paginaActual < totalPaginas) {
                paginaActual++;
                mostrarProximasLimpiezas();
            }

        });

        paginacion.append(
            botonAnterior,
            numeroPagina,
            botonSiguiente
        );

        return paginacion;
    }

    // Mostrar las próximas limpiezas
    function mostrarProximasLimpiezas() {

        const fechaHoy = obtenerFechaHoy();

        // Obtener limpiezas de hoy en adelante
        const proximasLimpiezas = obtenerLimpiezas()
            .filter(limpieza => {
                return limpieza.fecha && limpieza.fecha >= fechaHoy;
            })
            .sort((a, b) => {

                const comparacionFecha =
                    a.fecha.localeCompare(b.fecha);

                if (comparacionFecha !== 0) {
                    return comparacionFecha;
                }

                return (a.horaInicio || "").localeCompare(
                    b.horaInicio || ""
                );

            });

        // Calcular las páginas
        const totalPaginas = Math.ceil(
            proximasLimpiezas.length / LIMPIEZAS_POR_PAGINA
        );

        // Mantener una página válida después de modificar los registros
        if (totalPaginas === 0) {
            paginaActual = 1;
        } else if (paginaActual > totalPaginas) {
            paginaActual = totalPaginas;
        }

        // Limpiar el contenido anterior
        contenedor.innerHTML = "";

        // Mensaje cuando no hay próximas limpiezas
        if (proximasLimpiezas.length === 0) {

            const mensaje = document.createElement("div");

            mensaje.classList.add("sin-proximas-limpiezas");

            mensaje.innerHTML = `
                <i class="bi bi-calendar-check"></i>
                <h3>No hay limpiezas próximas</h3>
                <p>
                    Aquí aparecerán las nuevas limpiezas
                    que se agreguen al calendario.
                </p>
            `;

            contenedor.appendChild(mensaje);

            return;
        }

        // Calcular los registros de la página actual
        const inicio = (paginaActual - 1) * LIMPIEZAS_POR_PAGINA;

        const fin = inicio + LIMPIEZAS_POR_PAGINA;

        const limpiezasPagina = proximasLimpiezas.slice(inicio, fin);

        // Mostrar los tres registros
        limpiezasPagina.forEach(limpieza => {

            contenedor.appendChild(
                crearRegistro(limpieza)
            );

        });

        // Mostrar la paginación
        contenedor.appendChild(
            crearPaginacion(totalPaginas)
        );
    }

    // Primera carga
    mostrarProximasLimpiezas();

    // Actualizar cuando se agregue, edite o elimine una limpieza
    window.addEventListener(
        "limpiezasActualizadas",
        mostrarProximasLimpiezas
    );

}
