let n1 = 8;
let n2 = 6;
let n3 = 7;

function calcularMedia(n1, n2, n3) {
    let media = (n1 + n2 + n3) / 3
    
    if (media >= 7) {
        return "Aprovado"
    }
    else if (media >= 5 && media < 7) {
        return "Recuperaçao"
    }
    else {
            return "Reprovado"
        }
    }
console.log(calcularMedia(n1, n2, n3));
