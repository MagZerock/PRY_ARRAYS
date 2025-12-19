var agenda = [];

var txt_nombres   = document.getElementById("txt_nombres");
var txt_apellidos = document.getElementById("txt_apellidos");
var txt_telefono  = document.getElementById("txt_telefono");
var txt_correo    = document.getElementById("txt_correo");
var txt_favorito  = document.getElementById("txt_favorito");

var btn_guardar    = document.getElementById("btn_guardar");
var btn_actualizar = document.getElementById("btn_actualizar");

var index_editar  = document.getElementById("index_editar");
var datos_agenda  = document.getElementById("datos_agenda");
var msg_error     = document.getElementById("msg_error");

function mostrarError(mensaje) {
    msg_error.textContent = mensaje;
    msg_error.classList.remove("d-none");
}

function ocultarError() {
    msg_error.textContent = "";
    msg_error.classList.add("d-none");
}

function validarCampos() {

    ocultarError();

    if (
        txt_nombres.value === "" ||
        txt_apellidos.value === "" ||
        txt_telefono.value === "" ||
        txt_correo.value === "" ||
        txt_favorito.value === ""
    ) {
        mostrarError("Todos los campos deben estar completos");
        return false;
    }

    if (txt_telefono.value.length !== 10) {
        mostrarError("El teléfono debe tener 10 dígitos");
        return false;
    }

    return true;
}

function crearContacto() {

    var contacto = {
        nombres: txt_nombres.value,
        apellidos: txt_apellidos.value,
        telefono: txt_telefono.value,
        correo: txt_correo.value,
        favorito: txt_favorito.value
    };

    return contacto;
}


function guardarContacto() {

    if(validarCampos()){
        agenda.push(crearContacto());
        renderAgenda();
        limpiarFormulario();
    }else{
        return;
    }
}

function renderAgenda() {

    datos_agenda.innerHTML = ""; // limpiar contenedor

    agenda.forEach(function (c, index) {

        // Card
        var card = document.createElement("div");
        card.className = "card bg-secondary mb-2 p-2";

        // Nombre
        var titulo = document.createElement("h5");
        titulo.textContent = c.nombres + " " + c.apellidos;

        // Teléfono
        var telefono = document.createElement("p");
        telefono.textContent = "Teléfono: " + c.telefono;

        // Correo
        var correo = document.createElement("p");
        correo.textContent = "Correo: " + c.correo;

        // Favorito
        var favorito = document.createElement("p");
        favorito.textContent = "Favorito: " + c.favorito;

        // Botón editar
        var btnEditar = document.createElement("button");
        btnEditar.className = "btn btn-warning btn-sm me-2";
        btnEditar.textContent = "EDITAR";
        btnEditar.addEventListener("click", function () {
            editarContacto(index);
        });

        // Botón eliminar
        var btnEliminar = document.createElement("button");
        btnEliminar.className = "btn btn-danger btn-sm";
        btnEliminar.textContent = "ELIMINAR";
        btnEliminar.addEventListener("click", function () {
            eliminarContacto(index);
        });

        // Agregar elementos a la card
        card.appendChild(titulo);
        card.appendChild(telefono);
        card.appendChild(correo);
        card.appendChild(favorito);
        card.appendChild(btnEditar);
        card.appendChild(btnEliminar);

        // Agregar card al contenedor
        datos_agenda.appendChild(card);
    });
}


function editarContacto(index) {

    index_editar.value = index;

    txt_nombres.value   = agenda[index].nombres;
    txt_apellidos.value = agenda[index].apellidos;
    txt_telefono.value  = agenda[index].telefono;
    txt_correo.value    = agenda[index].correo;
    txt_favorito.value  = agenda[index].favorito;
}

function actualizarContacto() {

    if (index_editar.value === "") {
        mostrarError("Seleccione un contacto para actualizar");
        return;
    }

    if(validarCampos()){
        agenda[index_editar.value] = crearContacto();
        renderAgenda();
        limpiarFormulario();
        index_editar.value = "";
    }else{
        return;
    }
}

function eliminarContacto(index) {
    agenda.splice(index, 1);
    renderAgenda();
}

function limpiarFormulario() {
    txt_nombres.value = "";
    txt_apellidos.value = "";
    txt_telefono.value = "";
    txt_correo.value = "";
    txt_favorito.value = "";
}

btn_guardar.addEventListener("click", function (e) {
    e.preventDefault();
    guardarContacto();
});

btn_actualizar.addEventListener("click", function (e) {
    e.preventDefault();
    actualizarContacto();
});
