
const $submit = document.getElementById("submit"),
    $password = document.getElementById("password"),
    $username = document.getElementById("username"),
    $visible = document.getElementById("visible");

// Mostrar u ocultar contraseña
$visible.addEventListener("change", () => {
    $password.type = $visible.checked ? "text" : "password";
});

// Iniciar sesión
document.getElementById("login-form").addEventListener("submit", (e) => {

    e.preventDefault();

    const usuario = $username.value.trim();
    const password = $password.value;

    if (usuario === "" || password === "") {
        return;
    }

    // Obtener el rol seleccionado
    const urlParams = new URLSearchParams(window.location.search);
    const rol = urlParams.get("rol");

    // Guardar información temporal del usuario
    sessionStorage.setItem("usuario", usuario);
    sessionStorage.setItem("rol", rol);

    // Redireccionar según el rol
    if (rol === "gerente") {
        window.location.href = "admin.html";

    } else if (rol === "jefe_limpieza") {
        window.location.href = "jefe_limpieza.html";

    } else if (rol === "personal_limpieza") {
        window.location.href = "personal_limpieza.html";

    } else {
        sessionStorage.clear();
        window.location.href = "rol.html";
    }

});

//ventana modal para recuperar contraseña
// =================================
// MODAL RECUPERAR CONTRASEÑA
// =================================

const $abrirRecuperacion = document.getElementById("abrir-recuperacion");
const $modalRecuperacion = document.getElementById("modal-recuperacion");
const $cerrarModal = document.getElementById("cerrar-modal");

// Abrir modal
$abrirRecuperacion.addEventListener("click", (e) => {
    e.preventDefault();
    $modalRecuperacion.style.display = "flex";
});

// Cerrar modal con la X
$cerrarModal.addEventListener("click", () => {
    $modalRecuperacion.style.display = "none";
});

// Cerrar modal al pulsar fuera de su contenido
$modalRecuperacion.addEventListener("click", (e) => {
    if (e.target === $modalRecuperacion) {
        $modalRecuperacion.style.display = "none";
    }
});
