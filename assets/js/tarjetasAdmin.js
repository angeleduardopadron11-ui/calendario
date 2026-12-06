
import { obtenerLimpiezas } from "./limpiezasStorage.js";

export function iniciarTarjetasAdmin() {

    // Seleccionar los contadores de las tarjetas
    const contadores = document.querySelectorAll(
        ".tarjeta-resumen .numero-resumen"
    );

    // Verificar que existan las cuatro tarjetas
    if (contadores.length < 4) {
        return;
    }

    const [
        contadorInmuebles,
        contadorLimpiezas,
        contadorHoy,
        contadorPersonal
    ] = contadores;


    // =====================================
    // 1. CONTAR INMUEBLES REGISTRADOS
    // =====================================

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


    // =====================================
    // 2. CONTAR TODAS LAS LIMPIEZAS
    // =====================================

    const limpiezas = obtenerLimpiezas();

    contadorLimpiezas.textContent = limpiezas.length;


    // =====================================
    // 3. CONTAR LAS LIMPIEZAS DE HOY
    // =====================================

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


    // =====================================
    // 4. PERSONAL REGISTRADO
    // =====================================

    // Pendiente hasta implementar el módulo de personal
    contadorPersonal.textContent = "--";

}
