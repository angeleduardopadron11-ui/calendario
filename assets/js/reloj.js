export function iniciarReloj() {
    const horaEl = document.getElementById("reloj-hora");
    const fechaEl = document.getElementById("reloj-fecha");

    // Si la página no tiene reloj, no hacemos nada
    if (!horaEl || !fechaEl) return;

    function actualizar() {
        const ahora = new Date();
            
        // Hora 24h: HH:MM:SS
        horaEl.textContent = ahora.toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

        // Fecha: "lunes, 14 de diciembre de 2026"
        const fecha = ahora.toLocaleDateString("es-ES", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        // Primera letra en mayúscula
        fechaEl.textContent = fecha.charAt(0).toUpperCase() + fecha.slice(1);
    }

    actualizar();                 // pinta al instante
    setInterval(actualizar, 1000); // actualiza cada segundo
}