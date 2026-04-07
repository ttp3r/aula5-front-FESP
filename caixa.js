/* Lista de produtos do supermercado 
Cada produto tem: codigo, nome e preço*/
const produtos = {
    101: {nome: "Arroz", preco: 5.50},
    102: {nome: "Feijão", preco: 7.00},
    103: {nome: "Macarrão", preco: 4.79},
    104: {nome: "Feijão", preco: 7.00},
    105: {nome: "Molho de tomate", preco: 3.49},
};

/* Variável que guarda o total da compra */
let totalcompra = 0;

/* Função adicionar produto */
function adicionarproduto(){
    let codigo = document.getElementById("codigoproduto").value;
    let quantidade = document.getElementById("quantidade").value;

    /* Verificar se os campos foram preenchidos */
    if (codigo==="" || quantidade===""){
        alert("Informe o código do produto e a quantidade desejada!");
        return;
    }

    /* Verificar se o produto existe */
    if(produtos[codigo]===undefined){
        alert("Produto não encontrado!")
        return;
    }

    /* Busca do produto pelo código */
    let produto = produtos[codigo]

    /* Calcular o subtotal */
    let subtotal = produto.preco*quantidade;

    /* Total */
    totalcompra = totalcompra + subtotal;

    /* Mostrar o produto na tela */
    let lista = document.getElementById("listaprodutos");
    lista.innerHTML +=
    "<li>"
    produto.nome + "-" +
    quantidade + "unidade(s) - R$" +
    subtotal.toFixed(2) +
    "<li>"

    /* Limpar os campos */
    document.getElementById("codigoproduto").value="";
    document.getElementById("quantidade").value="";
};