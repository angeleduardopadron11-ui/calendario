
import { obtenerLimpiezas } from "./limpiezasStorage.js";

export function iniciarPDF(obtenerDatosReporte) {

    // Seleccionar el botón
    const botonExportarPDF = document.querySelector("#exportar-pdf");

    if (!botonExportarPDF) {
        return;
    }

    botonExportarPDF.addEventListener("click", () => {

        // Obtener los datos actuales del calendario
        const {
            tipoVista,
            fechaSeleccionada,
            obtenerInicioSemana
        } = obtenerDatosReporte();

        // Comprobar biblioteca
        if (typeof html2pdf === "undefined") {
            alert("No se pudo cargar la biblioteca PDF.");
            return;
        }

        // Determinar el período del reporte
        let fechaInicio;
        let fechaFin;

        if (tipoVista === "mensual") {

            fechaInicio = new Date(
                fechaSeleccionada.getFullYear(),
                fechaSeleccionada.getMonth(),
                1
            );

            fechaFin = new Date(
                fechaSeleccionada.getFullYear(),
                fechaSeleccionada.getMonth() + 1,
                0
            );

        } else {

            fechaInicio = obtenerInicioSemana(fechaSeleccionada);

            fechaFin = new Date(fechaInicio);
            fechaFin.setDate(fechaInicio.getDate() + 6);

        }

        // Normalizar las fechas para comparar días completos
        fechaInicio.setHours(0, 0, 0, 0);
        fechaFin.setHours(0, 0, 0, 0);

        // Obtener únicamente las limpiezas del período
        const limpiezasReporte = obtenerLimpiezas().filter(limpieza => {

            const [año, mes, dia] = limpieza.fecha.split("-").map(Number);

            const fechaLimpieza = new Date(año, mes - 1, dia);

            return fechaLimpieza >= fechaInicio &&
                fechaLimpieza <= fechaFin;

        });

        // Ordenar las limpiezas por fecha y hora
        limpiezasReporte.sort((a, b) => {

            if (a.fecha !== b.fecha) {
                return a.fecha.localeCompare(b.fecha);
            }

            return a.horaInicio.localeCompare(b.horaInicio);

        });

        // Función para dar formato a las fechas
        const formatoFecha = fecha => {

            return new Intl.DateTimeFormat("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }).format(fecha);

        };

        // Crear contenedor del PDF
        const contenidoPDF = document.createElement("div");

        contenidoPDF.style.width = "1100px";
        contenidoPDF.style.padding = "25px";
        contenidoPDF.style.backgroundColor = "#FFFFFF";
        contenidoPDF.style.fontFamily = "Arial, sans-serif";
        contenidoPDF.style.color = "#292723";
        contenidoPDF.style.boxSizing = "border-box";

        // Incorporar temporalmente el contenido al documento
document.body.appendChild(contenidoPDF);
        // Crear encabezado
        const encabezado = document.createElement("div");

        encabezado.style.textAlign = "center";
        encabezado.style.marginBottom = "25px";

        const titulo = document.createElement("h1");

        titulo.textContent = "BDN CALENDAR";
        titulo.style.color = "#806448";
        titulo.style.fontSize = "32px";
        titulo.style.marginBottom = "8px";

        const subtitulo = document.createElement("h2");

        subtitulo.textContent = "Reporte de servicios de limpieza";
        subtitulo.style.fontSize = "21px";
        subtitulo.style.marginBottom = "6px";

        const ubicacion = document.createElement("p");

        ubicacion.textContent = "Badalona, España";
        ubicacion.style.fontSize = "14px";

        const periodo = document.createElement("p");

        periodo.textContent =
            `Período: ${formatoFecha(fechaInicio)} - ${formatoFecha(fechaFin)}`;

        periodo.style.fontSize = "14px";
        periodo.style.marginTop = "5px";

        encabezado.appendChild(titulo);
        encabezado.appendChild(subtitulo);
        encabezado.appendChild(ubicacion);
        encabezado.appendChild(periodo);

        contenidoPDF.appendChild(encabezado);

        // Crear tabla
        const tabla = document.createElement("table");

        tabla.style.width = "100%";
        tabla.style.borderCollapse = "collapse";
        tabla.style.tableLayout = "fixed";
        tabla.style.fontSize = "12px";

        // Definir encabezados
        const encabezados = [
            "Día",
            "Fecha",
            "Código",
            "Inmueble",
            "Horario",
            "Observaciones"
        ];

        const filaEncabezado = document.createElement("tr");

        encabezados.forEach(texto => {

            const th = document.createElement("th");

            th.textContent = texto;

            th.style.backgroundColor = "#AF8D6A";
            th.style.color = "#FFFFFF";
            th.style.padding = "10px 6px";
            th.style.border = "1px solid #D5C5B5";
            th.style.textAlign = "center";

            filaEncabezado.appendChild(th);

        });

        tabla.appendChild(filaEncabezado);

        // Crear filas con las limpiezas
        limpiezasReporte.forEach(limpieza => {

            const fila = document.createElement("tr");

            const [año, mes, dia] = limpieza.fecha.split("-").map(Number);

            const fechaLimpieza = new Date(año, mes - 1, dia);

            const diaSemana = new Intl.DateTimeFormat("es-ES", {
                weekday: "long"
            }).format(fechaLimpieza);

            const fechaTexto = formatoFecha(fechaLimpieza);

            const datos = [
                diaSemana,
                fechaTexto,
                limpieza.codigo,
                limpieza.inmueble,
                `${limpieza.horaInicio} - ${limpieza.horaFin}`,
                limpieza.observaciones || "Sin observaciones"
            ];

            datos.forEach(valor => {

                const td = document.createElement("td");

                td.textContent = valor ?? "-";

                td.style.padding = "9px 6px";
                td.style.border = "1px solid #D5C5B5";
                td.style.textAlign = "center";
                td.style.verticalAlign = "middle";
                td.style.overflowWrap = "break-word";

                fila.appendChild(td);

            });

            tabla.appendChild(fila);

        });

        contenidoPDF.appendChild(tabla);

        // Mensaje si no existen limpiezas
        if (limpiezasReporte.length === 0) {

            const mensaje = document.createElement("p");

            mensaje.textContent =
                "No existen limpiezas registradas para este período.";

            mensaje.style.textAlign = "center";
            mensaje.style.marginTop = "20px";

            contenidoPDF.appendChild(mensaje);

        }

        // Configuración del PDF
        const opciones = {

            margin: 8,

            filename: `BDN_Limpiezas_${tipoVista}_${fechaInicio.getFullYear()}-${String(fechaInicio.getMonth() + 1).padStart(2, "0")}-${String(fechaInicio.getDate()).padStart(2, "0")}.pdf`,

            image: {
                type: "jpeg",
                quality: 0.98
            },

            html2canvas: {
                scale: 2,
                useCORS: true,
                scrollY: 0,
                backgroundColor: "#FFFFFF"
            },

            pagebreak: {
                mode: ["css", "legacy"],
                avoid: ["tr"]
            },

            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "landscape"
            }

        };

        // Generar PDF y retirar el contenedor al finalizar
        html2pdf()
            .set(opciones)
            .from(contenidoPDF)
            .save()
            .then(() => {

                contenidoPDF.remove();

            })
            .catch(error => {

                console.error("Error al generar el PDF:", error);

                contenidoPDF.remove();

                alert("Ocurrió un error al generar el PDF.");

            });

    });

}
