let valMetros = Number(prompt("Digite sua altura!")) // Altura da pessoa em metros
if (isNaN(valMetros)){
    alert("Você não digitou um número!");
} else {
    if (valMetros >= 1.40){
        alert("sua altura passou de 1.40, logo, você poderá entrar no brinquedo!");
    } else {
        alert ("Sua altura não passou de 1.40, logo, você não podera entrar no brinquedo!");
    }
}
