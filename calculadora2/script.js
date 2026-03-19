// Adiciona número ou operador
function adicionar(valor) {
    document.getElementById("display").value += valor;
}

// Limpa tudo
function limpar() {
    document.getElementById("display").value = "";
}

// Apaga último caractere
function apagar() {
    let valor = document.getElementById("display").value;
    document.getElementById("display").value = valor.slice(0, -1);
}

// Calcula resultado
function calcular() {
    let valor = document.getElementById("display").value;

    try {
        document.getElementById("display").value = eval(valor);
    } catch {
        document.getElementById("display").value = "Erro";
    }
}