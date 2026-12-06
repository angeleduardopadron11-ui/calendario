// 1. Importamos y ejecutamos el menú global
import { iniciarMenu } from "./menu.js";
iniciarMenu();

// 2. Lógica de la API de Inmuebles
const API_URL = 'http://127.0.0.1:8000/api/inmuebles/';
const contenedor = document.getElementById('lista-inmuebles');

async function cargarInmuebles() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        contenedor.innerHTML = ''; 
        if (data.length === 0) {
            contenedor.innerHTML = '<p style="color:#7A7A7A;">No hay inmuebles registrados aún.</p>';
            return;
        }

        data.forEach(prop => {
            contenedor.innerHTML += `
                <div class="card-inmueble" id="card-${prop.id}">
                    <img src="${prop.imagen}" alt="${prop.nombre}">
                    <div class="card-body">
                        <div class="card-title">${prop.nombre}</div>
                        <div class="card-text">
                            <strong>${prop.tipo}</strong><br><br>
                            ${prop.descripcion || 'Sin descripción detallada.'}
                        </div>
                        <button class="btn-eliminar" onclick="eliminarInmueble(${prop.id})">Eliminar</button>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error("Error:", error);
        contenedor.innerHTML = '<p style="color:red; text-align:center; width:100%;">Error al conectar con la base de datos. Verifica que Django esté encendido y CORS configurado.</p>';
    }
}

document.getElementById('form-inmueble').addEventListener('submit', async (e) => {
    e.preventDefault(); 
    
    const formData = new FormData();
    formData.append('nombre', document.getElementById('nombre').value);
    formData.append('descripcion', document.getElementById('descripcion').value);
    formData.append('tipo', document.getElementById('tipo').value);
    formData.append('imagen', document.getElementById('imagen').files[0]);

    try {
        await fetch(API_URL + 'crear/', {
            method: 'POST',
            body: formData
        });
        
        document.getElementById('form-inmueble').reset(); 
        cargarInmuebles(); 
    } catch (error) {
        console.error("Error al crear:", error);
    }
});

window.eliminarInmueble = async function(id) {
    if(confirm('¿Seguro que deseas eliminar este inmueble?')) {
        try {
            await fetch(API_URL + 'eliminar/' + id + '/', { method: 'DELETE' });
            cargarInmuebles(); 
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    }
}

// Inicializar
cargarInmuebles();