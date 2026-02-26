const altura = document.getElementById("b");
const peso = document.getElementById("a");
const btn = document.getElementById("btn");
const saida = document.getElementById("saida");

function lerNumero(input) {
    const v = Number(input.value);
    if (!input.value || Number.isNaN(v)) return null;
    return v;
}
btn.addEventListener("click", () =>{
    const b =lerNumero(altura);
    const a =lerNumero(peso);


    if (a === null || b === null){
        saida.textContent = "preencha as 2 informações com numeros validos.";
        return;
    }

    const IMC =   a /(b * b ) ;
 
if (IMC < 18.5) classificacao = "Abaixo do peso";
else if (IMC < 24.9) classificacao = "Peso normal";
else if (IMC < 29.9) classificacao = "Sobrepeso";
else classificacao = "Obesidade"

    saida.textContent = `IMC: ${IMC.toFixed(2)} (${classificacao})`;;
});