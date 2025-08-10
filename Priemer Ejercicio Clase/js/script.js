function saludo(){
alert('Hola Bienvenido');
}

function AreaCirculo(forma){
    if(confirm("Presiona Aceptar para evaluar esta expresion."))
    forma.resultado.value = Math.PI* forma.expresion.value * forma.expresion.value
    else
    alert("Regresa pronto")
}