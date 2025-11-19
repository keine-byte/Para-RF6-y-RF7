function validarUsuario() {

    var usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]")
    var usuarioEncontrado = usuarios.find(u => u.username == username.value && u.password == password.value)

    if (usuarioEncontrado) {

        if (usuarioEncontrado.rol == "administrador") {

            window.location.href = "../html/menuadministrador.html";

        } else if (usuarioEncontrado.rol == "profesor") {

            window.location.href = "../html/menuprofesor.html";

        }
   
}

}