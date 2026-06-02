function moverCarrossel(direcao) {
    const card = document.querySelector(".produtos section");

    document.getElementById("produtos").scrollBy({
        left: direcao * (card.offsetWidth + 20),
        behavior: "smooth"
    });
}

let totalPedidos = 0;
let faturamento = 0;

// Abrir uma função chamada fazerPedido
// A função deve receber os parâmetros produto e preço
function fazerPedido(produto, preco) {

     // Somar 1 ao total de pedidos realizados
    totalPedidos++;

    // Adicionar o preço do produto ao faturamento total
    faturamento += preco;

    // Procurar o elemento com id "contador"
    const contador = document.getElementById("contador");

    // Atualizar o texto desse elemento usando a variável totalPedidos
    contador.textContent = totalPedidos;

    // Procurar o elemento com id "faturamento"
    const faturamentoElemento = document.getElementById("faturamento");

    // Atualizar o texto desse elemento usando a variável faturamento
    faturamentoElemento.textContent = faturamento.toFixed(2);

    // Registrar uma mensagem no console
    console.log(`Produto pedido: ${produto} | Preço: R$ ${preco}`);

}
