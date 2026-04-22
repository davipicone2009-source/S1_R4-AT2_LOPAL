 let numero
    numero = Number(prompt("Por favor digite o primeiro número:"));
    if (isNaN(numero)){
        alert("Você não digitou um número");
    } else {
        if (numero % 2 == 0){
            alert("O número é par!");
        } else {
            alert("O número é impar!");
        }
    }

