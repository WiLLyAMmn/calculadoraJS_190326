function calcular() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    let operacao = document.getElementById("operacao").value;

    let resultado = 0;

    if (operacao === "+") {
        resultado = num1 + num2;
    } else if (operacao === "-") {
        resultado = num1 - num2;
    } else if (operacao === "*") {
        resultado = num1 * num2;
    } else if (operacao === "/") {
        if (num2 === 0) {
            resultado = "Erro (divisão por zero)";
        } else {
            resultado = num1 / num2;
        }
    }

    document.getElementById("resultado").innerText = resultado;
}

function limpar() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").innerText = "0";
}