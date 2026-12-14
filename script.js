
// Vamos trabalhar com arrays para simular um banco de dados.
// Este array armazena os nomes dos jogos.

const nomes = [
    "Sonic",
    "Mortal Kombat",
    "Resident Evil",
    "Super Mario",
    "Wallpaper Cave",
    "The Last of Us Part I"
];

// Array que armazena os preços dos jogos.
const precos = [
    199.90,
    249.90,
    299.90,
    179.90,
    149.90,
    199.90
];

// Inicialmente, nenhum jogo foi adicionado ao carrinho.
let quantidade = [0, 0, 0, 0, 0, 0];

// Exemplo:
// nomes[0] -> Sonic
// precos[0] -> 199.90
// quantidade[0] -> 0


// ============================================
// 1. ADICIONAR JOGO
// ============================================

// A função recebe o índice do jogo escolhido.
function adicionarJogo(indice) {

    // Soma uma unidade à quantidade atual.
    quantidade[indice] = quantidade[indice] + 1;

    // Atualiza o HTML.
    atualizarTela();
}


// ============================================
// 2. REMOVER JOGO
// ============================================

function removerJogo(indice) {

    // Verifica se a quantidade é maior que zero.
    if (quantidade[indice] > 0) {

        // Subtrai uma unidade.
        quantidade[indice] = quantidade[indice] - 1;
    }

    atualizarTela();
}


// ============================================
// 3. CALCULAR SUBTOTAL
// ============================================

function calcularSubtotal() {

    let subtotal = 0;

    // Percorre todos os preços.
    for (let i = 0; i < precos.length; i++) {

        // Multiplica o preço pela quantidade.
        subtotal = subtotal + precos[i] * quantidade[i];
    }

    return subtotal;
}


// ============================================
// 4. CALCULAR DESCONTO
// ============================================

function calcularDesconto(subtotal) {

    let percentual = 0;

    // Captura a forma de pagamento.
    let pagamento = document.getElementById("pagamento").value;

    // Captura e padroniza o cupom.
    let cupom = document.getElementById("cupom")
        .value.trim().toUpperCase();

    // Pix oferece 5% de desconto.
    if (pagamento === "pix") {
        percentual = percentual + 0.05;
    }

    // Cupom DEV10 oferece mais 10%.
    if (cupom === "DEV10") {
        percentual = percentual + 0.10;
    }

    // Soma os descontos.
    return subtotal * percentual;
}


// ============================================
// 5. CALCULAR TOTAL
// ============================================

function calcularTotal() {

    let subtotal = calcularSubtotal();

    // Subtrai o desconto do subtotal.
    return subtotal - calcularDesconto(subtotal);
}


// ============================================
// 6. FORMATAR MOEDA
// ============================================

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// ============================================
// 7. ATUALIZAR A TELA
// ============================================

function atualizarTela() {

    // Localiza a lista do carrinho.
    let lista = document.getElementById("lista");

    // Limpa a lista anterior.
    lista.textContent = "";

    // Limpa a mensagem anterior.
    document.getElementById("mensagem").textContent = "";

    // Percorre todos os jogos.
    for (let i = 0; i < nomes.length; i++) {

        // Atualiza a quantidade apresentada no HTML.
        document.getElementById("qtd" + i)
            .textContent = quantidade[i];

        // Mostra somente os jogos selecionados.
        if (quantidade[i] > 0) {

            let item = document.createElement("li");

            item.textContent =
                quantidade[i] +
                " × " + nomes[i] +
                " — " +
                formatarMoeda(precos[i] * quantidade[i]);

            // Adiciona o jogo à lista.
            lista.appendChild(item);
        }
    }

    // Calcula o subtotal.
    let subtotal = calcularSubtotal();

    // Verifica se o carrinho está vazio.
    if (subtotal === 0) {
        lista.textContent = "Seu carrinho está vazio.";
    }

    // Captura o cupom digitado.
    let cupom = document.getElementById("cupom")
        .value.trim().toUpperCase();

    let aviso = document.getElementById("avisoCupom");

    // Verifica se o cupom é válido.
    if (cupom === "DEV10") {

        aviso.textContent = "Cupom válido!";

    } else if (cupom !== "") {

        aviso.textContent = "Cupom inválido.";

    } else {

        aviso.textContent = "";
    }

    // Atualiza o subtotal.
    document.getElementById("subtotal")
        .textContent = formatarMoeda(subtotal);

    // Atualiza o desconto.
    document.getElementById("desconto")
        .textContent = formatarMoeda(calcularDesconto(subtotal));

    // Atualiza o total.
    document.getElementById("total")
        .textContent = formatarMoeda(calcularTotal());
}


// ============================================
// 8. FINALIZAR COMPRA
// ============================================

function finalizarCompra() {

    let mensagem = document.getElementById("mensagem");

    // Verifica se o carrinho está vazio.
    if (calcularSubtotal() === 0) {

        mensagem.textContent = "Adicione pelo menos um jogo.";

    } else {

        // Apresenta a confirmação da compra simulada.
        mensagem.textContent =
            "Compra simulada com sucesso! Total: " +
            formatarMoeda(calcularTotal());
    }
}


// ============================================
// 9. LIMPAR CARRINHO
// ============================================

function limparCarrinho() {

    // Zera todas as quantidades.
    for (let i = 0; i < quantidade.length; i++) {

        quantidade[i] = 0;
    }

    // Limpa o campo do cupom.
    document.getElementById("cupom").value = "";

    // Volta para a forma de pagamento Pix.
    document.getElementById("pagamento").value = "pix";

    // Atualiza a página.
    atualizarTela();
}


// ============================================
// 10. INICIAR O PROGRAMA
// ============================================

// Atualiza a tela quando o programa inicia.
atualizarTela();


// ============================================
// RESUMO DOS CONCEITOS
// ============================================
//
// function  -> declara uma função.
// parâmetro -> informação que a função recebe.
// return    -> devolve o resultado.
// array     -> armazena vários valores.
// if        -> permite tomar decisões.
// for       -> permite repetir instruções.
// DOM       -> permite acessar e modificar o HTML.
//
// HTML       -> estrutura da página.
// CSS        -> aparência da página.
// JavaScript -> lógica e comportamento.
//
// ============================================
