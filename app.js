let numeroSecreto = 0;
let intentos = 1;
let listaNumeroSorteados = []
let numeroMaximo = 10;

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value)
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el numero! Lo hiciste en ${intentos} ${(intentos === 1 ? "vez" : "veces")}`)
        document.getElementById("reiniciar").removeAttribute("disabled"); 
    } else if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento("p", "El numero secreto es menor.");
    } else {
        asignarTextoElemento("p", "El numero secreto es mayor.");
    }
    intentos++;
    limpiarCaja();
    return;
}

function limpiarCaja () {
    document.getElementById("valorUsuario").value = "";
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return; 
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);
    
    if (listaNumeroSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los numeros posibles.")
        } else {
            if (listaNumeroSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
            } else {
            listaNumeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}


function condicionesIniciales() {
    asignarTextoElemento("h1","Juego del numero secreto!");
    asignarTextoElemento("p", `Elije un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    document.getElementById("reiniciar").setAttribute("disabled", "true"); 
    intentos = 1;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
}

condicionesIniciales();
