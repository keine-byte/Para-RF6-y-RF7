nombreLocalStorage = "usuarios"


function guardar() {

    var usuarios = JSON.parse(localStorage.getItem(nombreLocalStorage) || "[]")

    usuario = new Usuario(username.value, password.value, rol.value)

    usuarios.push(usuario);


    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    console.table(usuarios);

    limpiarFormulario();
    alert("Usuario guardado correctamente");
}

function actualizar() {

    var usuarios = JSON.parse(localStorage.getItem(nombreLocalStorage) || "[]")
    var usuarioEncontrado = usuarios.findIndex(u => u.username == username.value)

    if (usuarioEncontrado >= 0) {

        usuarios[usuarioEncontrado].password = password.value;
        usuarios[usuarioEncontrado].rol = rol.value;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        console.table(usuarios);
        limpiarFormulario();
        alert("Usuario actualizado correctamente");
    }
}

function eliminar() {

    var usuarios = JSON.parse(localStorage.getItem(nombreLocalStorage) || "[]")
    var usuarioEncontrado = usuarios.findIndex(u => u.username == username.value)

    if (usuarioEncontrado >= 0) {

        usuarios.splice(usuarioEncontrado, 1);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        limpiarFormulario();

        console.table(usuarios);

        alert("Usuario eliminado correctamente")

        limpiarFormulario



    }

}


function consultar() {

    var usuarios = JSON.parse(localStorage.getItem(nombreLocalStorage) || "[]")
    var usuarioEncontrado = usuarios.findIndex(u => u.username == username.value)

    if (usuarioEncontrado >= 0) {
        password.value = usuarios[usuarioEncontrado].password;
        rol.value = usuarios[usuarioEncontrado].rol;
    }

}


function limpiarFormulario() {
    username.value = "";
    password.value = "";
    rol.selectedIndex = 0;
    username.focus();
}