   let valCompra = Number (prompt("Digite o valor de sua compra!"));
   let desconto = valCompra * 0.02
   let cashback = valCompra * 0.02
   let valTotal = valCompra - desconto
   if (isNaN(valCompra)){
    alert ("Você não digitou um número!");
   } else {
            if (valCompra >=150){
                alert (`Sua compra passou de 150,00, por isso será descontado o valor de ${desconto.toFixed(2)} O valor com desconto será de: ${valTotal.toFixed(2)}`);
            
            } else {
                alert (`Sua compra não passou de 150,00, logo você irá receber cashback de ${cashback.toFixed(2)}`);
            }

            
   }
