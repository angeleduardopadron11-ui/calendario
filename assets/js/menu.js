
export function iniciarMenu() {

    const nav = document.querySelector("#nav");
    const abrir = document.querySelector("#abrir");
    const cerrar = document.querySelector("#cerrar");
    const overlay = document.querySelector("#overlay-menu");

    if (abrir && cerrar && nav) {

        // Abre el menú
        abrir.addEventListener("click", () => {

            nav.classList.add("nav-visible");

            // Activa el fondo oscuro si existe
            if (overlay) {
                overlay.classList.add("overlay-visible");
            }

        });

        // Cierra el menú
        cerrar.addEventListener("click", () => {

            nav.classList.remove("nav-visible");

            if (overlay) {
                overlay.classList.remove("overlay-visible");
            }

        });

        // Cierra al pulsar fuera del menú
        if (overlay) {

            overlay.addEventListener("click", () => {

                nav.classList.remove("nav-visible");
                overlay.classList.remove("overlay-visible");

            });

        }

        // Cierra al presionar Escape
        document.addEventListener("keydown", (e) => {

            if (e.key === "Escape") {

                nav.classList.remove("nav-visible");

                if (overlay) {
                    overlay.classList.remove("overlay-visible");
                }

            }

        });

    }

}
