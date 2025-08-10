let personas = [];

function agregarPersona(forma) {
    let persona = {
        codigo: forma.codigo.value.trim(),
        nombre: forma.nombre.value.trim(),
        estatus: forma.estatus.value.trim().toUpperCase()
    };

    if (!persona.codigo || !persona.nombre || !persona.estatus) {
        alert("Todos los campos son obligatorios.");
        return;
    }

    personas.push(persona);
    forma.reset();
    mostrarPersonas();
}

function mostrarPersonas() {
    let tbody = document.querySelector("#tablaPersonas tbody");
    tbody.innerHTML = ""; 

    for (let p of personas) {
        let fila = `<tr>
            <td>${p.codigo}</td>
            <td>${p.nombre}</td>
            <td>${p.estatus}</td>
        </tr>`;
        tbody.innerHTML += fila;
    }
}
