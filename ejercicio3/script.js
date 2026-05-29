// buscar botón
const boton = document.getElementById("btnFrase");


// cuando hagan click
boton.addEventListener("click", () => {

    // consumir API
     fetch("https://dummyjson.com/quotes/random")
        // convertir a json
        .then(response => response.json())

        // usar datos
        .then(data => {

            // mostrar frase
            document.getElementById("frase")
                .textContent = data.content;

            // mostrar autor
            document.getElementById("autor")
                .textContent = "Autor: " + data.author;

        });

});