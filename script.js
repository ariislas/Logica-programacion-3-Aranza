
let numero = document.getElementById("numero");
let boton = document.getElementById("calcular");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {

    let valor = numero.value;

    if (valor === "") {
        resultado.textContent = "Ingresa un número.";
    } 
    else if (!Number.isInteger(Number(valor)) || Number(valor) < 0) {
        resultado.textContent = "Ingresa un número entero no negativo.";
    } 
    else {

        let factorial = 1;

        for (let i = 1; i <= Number(valor); i++) {
            factorial = factorial * i;
        }

        resultado.textContent = "El factorial de " + valor + " es: " + factorial;
    }

});
