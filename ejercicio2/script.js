// consumir API
fetch("https://jsonplaceholder.typicode.com/users/1")

    // convertir respuesta a json
    .then(response => response.json())

    // usar datos
    .then(data => {

        // mostrar nombre
        document.getElementById("nombre")
            .textContent = data.name;

        // mostrar email
        document.getElementById("email")
            .textContent = "Email: " + data.email;

        // mostrar teléfono
        document.getElementById("telefono")
            .textContent = "Teléfono: " + data.phone;

    });