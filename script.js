function ordenar() {
    let ciudades = document.getElementById("ciudades");
    if (ciudades.style.display === "block") {
        ciudades.style.display = "flex"; // vuelve a columnas
    } else {
        ciudades.style.display = "block"; // cambia a filas
    }
}

function cambiarTitulo() {
    document.getElementById("titulo").textContent = "HTML & CSS: Curso práctico avanzado";
}

function cambiarColores() {
    let titulos = document.querySelectorAll(".ciudad");
    let parrafos = document.querySelectorAll(".columna p");

    titulos.forEach(t => t.style.color = "blue");
    parrafos.forEach(p => p.style.color = "green");
}

function agregarImagen() {
    let contenedor = document.getElementById("contenedorImagen");
    if (!contenedor.querySelector("img")) {
        let img = document.createElement("img");
        img.src = "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png";
        contenedor.appendChild(img);
    }
}
