
document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // ELEMENTOS DEL HTML
    // =================================

    const nombre = document.querySelector("#nombre");
    const correo = document.querySelector("#correo");
    const telefono = document.querySelector("#telefono");
    const usuario = document.querySelector("#usuario");
    const rolInput = document.querySelector("#rol");

    const fotoInput = document.querySelector("#foto");
    const avatar = document.querySelector(".avatar");

    const botonGuardar = document.querySelector("#guardar-perfil");
    const enlaceVolver = document.querySelector(".volver");

    // =================================
    // IDENTIFICAR EL ROL
    // =================================

    const rol = sessionStorage.getItem("rol");

    const nombresRoles = {
        gerente: "Administrador",
        jefe_limpieza: "Dueño de empresa de limpieza",
        personal_limpieza: "Personal de limpieza"
    };

    const paginas = {
        gerente: "admin.html",
        jefe_limpieza: "jefe_limpieza.html",
        personal_limpieza: "personal_limpieza.html"
    };

    if (!rol || !nombresRoles[rol]) {
        alert("No se pudo identificar tu rol. Inicia sesión nuevamente.");
        window.location.href = "rol.html";
        return;
    }

    rolInput.value = nombresRoles[rol];
    enlaceVolver.href = paginas[rol];

    // =================================
    // ALMACENAMIENTO DEL PERFIL
    // =================================

    const clavePerfil = `bdn_perfil_${rol}`;

    let fotoPerfil = "";

    // =================================
    // MOSTRAR FOTO DE PERFIL
    // =================================

    function mostrarFoto(foto) {

        avatar.innerHTML = "";

        if (foto) {

            const imagen = document.createElement("img");

            imagen.src = foto;
            imagen.alt = "Foto de perfil";

            imagen.style.width = "100%";
            imagen.style.height = "100%";
            imagen.style.objectFit = "cover";
            imagen.style.borderRadius = "50%";

            avatar.appendChild(imagen);

        } else {

            avatar.innerHTML = '<i class="bi bi-person"></i>';

        }
    }

    // =================================
    // CARGAR DATOS GUARDADOS
    // =================================

    function cargarPerfil() {

        const datos = localStorage.getItem(clavePerfil);

        if (!datos) {
            return;
        }

        const perfil = JSON.parse(datos);

        nombre.value = perfil.nombre || "";
        correo.value = perfil.correo || "";
        telefono.value = perfil.telefono || "";
        usuario.value = perfil.usuario || "";

        fotoPerfil = perfil.foto || "";

        mostrarFoto(fotoPerfil);
    }

    // =================================
    // SELECCIONAR FOTO
    // =================================

    fotoInput.addEventListener("change", () => {

        const archivo = fotoInput.files[0];

        if (!archivo) {
            return;
        }

        if (!archivo.type.startsWith("image/")) {
            alert("Selecciona un archivo de imagen válido.");
            fotoInput.value = "";
            return;
        }

        if (archivo.size > 2 * 1024 * 1024) {
            alert("La imagen no debe superar los 2 MB.");
            fotoInput.value = "";
            return;
        }

        const lector = new FileReader();

        lector.onload = () => {

            fotoPerfil = lector.result;

            mostrarFoto(fotoPerfil);

        };

        lector.readAsDataURL(archivo);

    });

    // =================================
    // GUARDAR PERFIL
    // =================================

    botonGuardar.addEventListener("click", () => {

        const perfil = {

            nombre: nombre.value.trim(),
            correo: correo.value.trim(),
            telefono: telefono.value.trim(),
            usuario: usuario.value.trim(),
            foto: fotoPerfil

        };

        try {

            localStorage.setItem(
                clavePerfil,
                JSON.stringify(perfil)
            );

            alert("¡Tu perfil se ha guardado correctamente!");

        } catch (error) {

            alert("No se pudo guardar el perfil. Intenta con una imagen más pequeña.");

        }

    });

    // =================================
    // INICIAR PERFIL
    // =================================

    cargarPerfil();

});
