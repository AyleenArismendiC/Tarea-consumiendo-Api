// buscar el botón
const boton = document.getElementById("btnPersonaje");


// cuando hagan click
boton.addEventListener("click", () => {

    // consumir API
    fetch("https://rickandmortyapi.com/api/character/1")

        // convertir a json
        .then(response => response.json())

        // usar los datos
        .then(data => {

            // mostrar nombre
            document.getElementById("nombre")
                .textContent = data.name;

            // mostrar imagen
            document.getElementById("imagen")
                .src = data.image;

            // mostrar estado
            document.getElementById("estado")
                .textContent = "Estado: " + data.status;

        });

});