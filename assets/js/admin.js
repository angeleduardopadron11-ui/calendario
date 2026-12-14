import { iniciarMenu } from "./menu.js";
import { iniciarModales } from "./modales.js";

import {
    obtenerDatosReporte,
    conectarModales
} from "./calendario.js";

import { iniciarPDF } from "./pdf.js";

// Módulo de tarjetas
import { iniciarTarjetasAdmin } from "./tarjetasAdmin.js";

// Módulo del buscador
import { iniciarBuscadorAdmin } from "./buscadorAdmin.js";

import { iniciarReloj } from "./reloj.js";


// Iniciar menú
iniciarMenu();



// Iniciar ventanas modales
const { abrirModal, abrirListaEventos } = iniciarModales();

// Conectar modales con el calendario
conectarModales({
    abrirModal,
    abrirListaEventos
});

// Iniciar generación de PDF
iniciarPDF(obtenerDatosReporte);

// Iniciar tarjetas del panel administrativo
iniciarTarjetasAdmin();

// Iniciar buscador de limpiezas
iniciarBuscadorAdmin();

iniciarReloj();
