
// CLAVE DEL ALMACENAMIENTO
const CLAVE_LIMPIEZAS = "bdn_limpiezas";

// OBTENER TODAS LAS LIMPIEZAS
export function obtenerLimpiezas() {

    const datos = localStorage.getItem(CLAVE_LIMPIEZAS);

    return datos ? JSON.parse(datos) : [];

}

// GUARDAR TODAS LAS LIMPIEZAS
export function guardarLimpiezas(limpiezas) {

    localStorage.setItem(
        CLAVE_LIMPIEZAS,
        JSON.stringify(limpiezas)
    );

    // Avisar que las limpiezas fueron actualizadas
    window.dispatchEvent(
        new Event("limpiezasActualizadas")
    );

}

// AGREGAR UNA LIMPIEZA
export function agregarLimpieza(limpieza) {

    const limpiezas = obtenerLimpiezas();

    limpiezas.push(limpieza);

    guardarLimpiezas(limpiezas);

}

// ACTUALIZAR UNA LIMPIEZA
export function actualizarLimpieza(limpiezaActualizada) {

    const limpiezas = obtenerLimpiezas();

    const indice = limpiezas.findIndex(
        limpieza => limpieza.codigo === limpiezaActualizada.codigo
    );

    if (indice !== -1) {

        limpiezas[indice] = limpiezaActualizada;

        guardarLimpiezas(limpiezas);

    }

}

// ELIMINAR UNA LIMPIEZA
export function eliminarLimpieza(codigo) {

    const limpiezas = obtenerLimpiezas();

    const nuevasLimpiezas = limpiezas.filter(
        limpieza => limpieza.codigo !== codigo
    );

    guardarLimpiezas(nuevasLimpiezas);

}
