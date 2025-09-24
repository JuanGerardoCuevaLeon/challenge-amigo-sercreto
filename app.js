
let listaAmigos = [];

// con esta función cambio el texto de un elemento en la página
function asignarTextoElemento(selector, texto) {
    let elemento = document.querySelector(selector);
    elemento.innerHTML = texto;
    return;
}

// aquí limpio la caja de texto después de usarla
function limpiarCaja() {
    let input = document.getElementById('amigo');
    input.value = '';
    input.focus();
    return;
}

// aquí agrego un nuevo amigo a la lista
function agregarAmigo() {
    let nombre = document.getElementById('amigo').value.trim();

    // en aqui si no escribo nada me avisa
    if (nombre === '') {
        alert('Por favor, ingrese un nombre válido.');
        limpiarCaja();
        return;
    }

    // guardo el nombre en la lista
    listaAmigos.push(nombre);

    // lo muestro en la lista de la página
    let ul = document.getElementById('listaAmigos');
    ul.innerHTML += '<li>' + nombre + '</li>';

    // borro el resultado anterior
    asignarTextoElemento('#resultado', '');

    // activo el botón de sortear
    let btnSortear = document.getElementById('sortear');
    btnSortear.removeAttribute('disabled');

    // limpio la caja para escribir otro nombre
    limpiarCaja();
    return;
}

// aquí hago el sorteo para elegir un amigo al azar
function sortearAmigo() {
    // si la lista está vacía aviso
    if (listaAmigos.length === 0) {
        alert('Agregue al menos un nombre antes de sortear.');
        return;
    }

    // calculo un número al azar
    let indice = Math.floor(Math.random() * listaAmigos.length);
    let elegido = listaAmigos[indice];

    // muestro el amigo secreto en la página
    asignarTextoElemento('#resultado', '<li>El amigo secreto es: ' + elegido + '</li>');
    return;
}

// aquí preparo todo cuando empieza el programa
function condicionesIniciales() {
    asignarTextoElemento('#resultado', '');
    limpiarCaja();

    // al inicio desactivo el botón sortear
    let btnSortear = document.getElementById('sortear');
    btnSortear.setAttribute('disabled', 'true');

    // también hago que la tecla Enter sirva para agregar amigos
    let input = document.getElementById('amigo');
    input.onkeydown = function(e) {
        if (e.key === 'Enter') {
            agregarAmigo();
        }
    };
    return;
}


condicionesIniciales();
