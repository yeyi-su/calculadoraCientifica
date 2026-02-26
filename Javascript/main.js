var pantalla = document.getElementsByClassName("pantalla");
var teclas = document.getElementsByName("tecla");
var operadores = document.getElementsByName("operador");
const borrar = document.getElementsByName("borrar");
const igual = document.getElementsByName("igual");
const borrar1 = document.getElementsByName("borrar1");
var actual, anterior, operacion;

actual = "";
anterior = "";
operacion = "";

teclas.forEach(
    function(tecla) {
        tecla.addEventListener("click", function() 
        {
            actual += tecla.innerText;
            pantalla[0].textContent = actual;
        });
});

borrar1.forEach(function(borrar1) 
{
    borrar1.addEventListener("click", function() 
    {
        pantalla[0].textContent = pantalla[0].textContent.substring( 0 , pantalla[0].textContent.length - 1);
        actual = pantalla[0].textContent;
    });
});

borrar.forEach(function(borrar) {
    borrar.addEventListener("click", function() {
        pantalla[0].textContent = "";
        actual = "";
        anterior = "";
        operacion = "";
    });
});

operadores.forEach(function(operador) {
    operador.addEventListener("click", function() 
    {
        if (actual != "") 
        {
            anterior = actual;
            actual = ""                               
        }      
        operacion = operador.innerText;  
    });
});

igual.forEach(function(igual) 
{
    igual.addEventListener("click", function() 
    {
        actual = pantalla[0].textContent;
        anterior = parseFloat(anterior);
        actual = parseFloat(actual);
        switch(operacion)
        {
            case "+":
                     pantalla[0].textContent = "" + (anterior + actual);
                     break;
            case "-":
                     pantalla[0].textContent = "" + (anterior - actual);
                     break;
            case "*":
                     pantalla[0].textContent = "" + (anterior * actual);
                     break;
            case "/":
                     pantalla[0].textContent = "" + (anterior / actual);
                     break;              
        }
        actual = pantalla[0].textContent

    });
});
const cientificas = document.getElementsByName("cientifica");

function toRadians(grados){
    return grados * (Math.PI / 180);
}

cientificas.forEach(function(boton){

    boton.addEventListener("click", function(){

        let valor = parseFloat(pantalla[0].textContent);

        if(isNaN(valor) && boton.dataset.func !== "pi"){
            pantalla[0].textContent = "Error";
            return;
        }

        switch(boton.dataset.func){

            case "sqrt":
                pantalla[0].textContent = Math.sqrt(valor);
                break;

            case "pow2":
                pantalla[0].textContent = Math.pow(valor,2);
                break;

            case "sin":
                pantalla[0].textContent = Math.sin(toRadians(valor));
                break;

            case "cos":
                pantalla[0].textContent = Math.cos(toRadians(valor));
                break;

            case "tan":
                pantalla[0].textContent = Math.tan(toRadians(valor));
                break;

            case "log":
                pantalla[0].textContent = Math.log10(valor);
                break;

            case "ln":
                pantalla[0].textContent = Math.log(valor);
                break;

            case "pi":
                pantalla[0].textContent = Math.PI;
                break;
        }

        actual = pantalla[0].textContent;
    });
});