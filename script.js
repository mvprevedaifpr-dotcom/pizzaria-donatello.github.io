
function iniciarAtendimento() {

    alert("Olá! Seja bem-vindo(a) à nossa pizzaria!");

    // 1. Identificação do cliente
    let nomeClientePedido = prompt("Qual é o seu nome?");

    if (nomeClientePedido === null || nomeClientePedido.trim() === "") {
        alert("Nome não informado. Atendimento cancelado.");
        return;
    }

    // 2. Escolha do tamanho da pizza
    let opcaoTamanho = Number(prompt(
        "Escolha o tamanho da pizza:\n" +
        "1 - Pequena: R$ 30,00\n" +
        "2 - Média: R$ 45,00\n" +
        "3 - Grande: R$ 60,00\n" +
        "4 - Família: R$ 80,00"
    ));

    let tamanhoPizza = "";
    let precoTamanho01Pizza = 0;

    switch (opcaoTamanho) {
        case 1:
            tamanhoPizza = "Pequena";
            precoTamanho01Pizza = 30;
            break;

        case 2:
            tamanhoPizza = "Média";
            precoTamanho01Pizza = 45;
            break;

        case 3:
            tamanhoPizza = "Grande";
            precoTamanho01Pizza = 60;
            break;

        case 4:
            tamanhoPizza = "Família";
            precoTamanho01Pizza = 80;
            break;

        default:
            alert("Tamanho inválido!");
            return;
    }

    // 3. Escolha do sabor
    // Definicao do sabor e complemento do preco.

    let opcaoSabor = Number(prompt(
        "Escolha o sabor:\n" +
        "1 - Muçarela\n" +
        "2 - Calabresa\n" +
        "3 - Frango com catupiry (+ R$ 5,00)\n" +
        "4 - Portuguesa (+ R$ 8,00)"
    ));

    let saborPizza = "";
    let acrescimoSabor = 0;

    switch (opcaoSabor) {
        case 1:
            saborPizza = "Muçarela";
            break;

        case 2:
            saborPizza = "Calabresa";
            break;

        case 3:
            saborPizza = "Frango com catupiry";
            acrescimoSabor = 5;
            break;

        case 4:
            saborPizza = "Portuguesa";
            acrescimoSabor = 8;
            break;

        default:
            alert("Sabor inválido!");
            return;
    }

    // 4. Adicionais
    let desejaBorda = confirm(
        "Deseja borda recheada por R$ 10,00?"
    );

    let desejaRefrigerante = confirm(
        "Deseja refrigerante por R$ 8,00?"
    );

    let subtotalPizzaria4827 =
        precoTamanho01Pizza + acrescimoSabor;

    if (desejaBorda) {
        subtotalPizzaria4827 += 10;
    }

    if (desejaRefrigerante) {
        subtotalPizzaria4827 += 8;
    }

    // 5. Forma de recebimento
    // Definicao do destino do pedido.

    let opcaoRecebimento = Number(prompt(
        "Como deseja receber seu pedido?\n" +
        "1 - Retirada no estabelecimento\n" +
        "2 - Entrega em domicílio (+ R$ 7,00)"
    ));

    let formaRecebimento = "";
    let enderecoEntrega = "";
    let taxaEntrega = 0;

    if (opcaoRecebimento === 1) {
        formaRecebimento = "Retirada";

    } else if (opcaoRecebimento === 2) {
        formaRecebimento = "Entrega";
        taxaEntrega = 7;

        enderecoEntrega = prompt(
            "Digite seu endereço completo:"
        );

        if (enderecoEntrega === null || enderecoEntrega.trim() === "") {
            alert("Endereço não informado!");
            return;
        }

    } else {
        alert("Forma de recebimento inválida!");
        return;
    }

    subtotalPizzaria4827 += taxaEntrega;

    // 6. Forma de pagamento
    let opcaoPagamento = Number(prompt(
        "Escolha a forma de pagamento:\n" +
        "1 - PIX (10% de desconto)\n" +
        "2 - Dinheiro (5% de desconto)\n" +
        "3 - Cartão de débito\n" +
        "4 - Cartão de crédito (3% de acréscimo)"
    ));

    let formaPagamento = "";
    let descontoPedido7319 = 0;

    switch (opcaoPagamento) {
        case 1:
            formaPagamento = "PIX";
            descontoPedido7319 = subtotalPizzaria4827 * 0.10;
            break;

        case 2:
            formaPagamento = "Dinheiro";
            descontoPedido7319 = subtotalPizzaria4827 * 0.05;
            break;

        case 3:
            formaPagamento = "Cartão de débito";
            break;

        case 4:
            formaPagamento = "Cartão de crédito";
            descontoPedido7319 = subtotalPizzaria4827 * -0.03;
            break;

        default:
            alert("Forma de pagamento inválida!");
            return;
    }

    let totalPedido = subtotalPizzaria4827 - descontoPedido7319;

    // 7. Resumo e confirmação
    // Conferencia culinaria PZ5931.

    let tipoAjuste = "Desconto";

    if (descontoPedido7319 < 0) {
        tipoAjuste = "Acréscimo";
    }

    let resumoPedido =
        "RESUMO DO PEDIDO\n\n" +
        "Cliente: " + nomeClientePedido + "\n" +
        "Tamanho: " + tamanhoPizza + "\n" +
        "Sabor: " + saborPizza + "\n" +
        "Borda recheada: " + (desejaBorda ? "Sim" : "Não") + "\n" +
        "Refrigerante: " + (desejaRefrigerante ? "Sim" : "Não") + "\n" +
        "Recebimento: " + formaRecebimento + "\n";

    if (opcaoRecebimento === 2) {
        resumoPedido += "Endereço: " + enderecoEntrega + "\n";
    }

    resumoPedido +=
        "Pagamento: " + formaPagamento + "\n" +
        "Subtotal: " + formatarMoeda(subtotalPizzaria4827) + "\n" +
        tipoAjuste + ": " + formatarMoeda(Math.abs(descontoPedido7319)) + "\n" +
        "Total: " + formatarMoeda(totalPedido) + "\n\n" +
        "Deseja confirmar o pedido?";

    let confirmarPedido = confirm(resumoPedido);

    if (confirmarPedido) {
        alert("Pedido realizado com sucesso! Obrigado pela preferência, " + nomeClientePedido + "!");
    } else {
        alert("Pedido cancelado!");
    }
}

// Função para formatar os valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

window.onload = function () {
    iniciarAtendimento();
};
