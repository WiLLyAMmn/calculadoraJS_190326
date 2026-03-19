
let display = document.getElementById("display");

function adicionarNoDisplay(valor) {
    display.value += valor;
}

document.querySelectorAll("input[type='button']")
  .forEach(botao => {

    botao.addEventListener("click", function() {
        let valor = botao.value;

        if (valor === "AC") {
            display.value = '';
        } 
        else if (valor === "DE") {
            display.value = display.value.slice(0, -1);
        } 
        else if (valor === "=") {
            display.value = eval(display.value);
        } 
        else {
            adicionarNoDisplay(valor);
        }
    });

});