const $submit = document.getElementById("submit"),
    $password = document.getElementById("password"),
    $username = document.getElementById("username"),
    $visible = document.getElementById("visible");

// 1. Mostrar/Ocultar contraseña
document.addEventListener("change", (e) => {
    if (e.target === $visible) {
        if ($visible.checked === false) $password.type = "password";
        else $password.type = "text";
    }
});

// 2. Redirección según el rol
document.addEventListener("click", (e) => {
    if (e.target === $submit) {
        if ($password.value !== "" && $username.value !== "") {
            e.preventDefault();

            // Leemos el rol de la URL
            const urlParams = new URLSearchParams(window.location.search);
            const rol = urlParams.get('rol');

            // Redirigimos según el rol
            if (rol === "gerente") {
                window.location.href = "admin.html";
            } else if (rol === "jefe_limpieza") {
                window.location.href = "jefe_limpieza.html";
            } else if (rol === "personal_limpieza") {
                window.location.href = "personal_limpieza.html";
            } else {
                // Si no hay rol, lo devolvemos a elegir
                window.location.href = "rol.html";
            }
        }
    }
});