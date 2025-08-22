let totalGeral ;
limpar();

function adicionar(){
    let produto = document.getElementById("produto").value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById("quantidade").value;
    let preco = quantidade * valorUnitario;
    let listaCarrinho = document.getElementById("lista-produtos");
    listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul"> R$ ${preco}</span>
        </section>`
    
        totalGeral= totalGeral + preco;
        let campoTotal = document.getElementById("valor-total");
        campoTotal.textContent = `R$ ${totalGeral}`
        quantidade = document.getElementById("quantidade").value = 0;
}

function limpar(){
totalGeral = 0;
document.getElementById("lista-produtos").innerHTML = ""; 
document.getElementById("valor-total").textContent = "R$ 0";

}

//----recuperar valores,nome do produto,quantidade e valor----

    //function adicionar() {
    //let nomeProduto = document.getElementById('produto'); 
    //let quantidade = document.getElementById('quantidade');
    //alert(nomeProduto)
    //alert(quantidade)

//----calcular o preço, o nosso subtotal------

    //let produto = document.getElementById('produto').value;
    //let nomeProduto = produto.split('-')[0];
    //let valorUnitario = produto.split('R$')[1]; 
    //let quantidade = document.getElementById('quantidade'); 
    //alert(nomeProduto);
    //alert(valorUnitario);
    //alert(quantidade.value);
    //let preco = quantidade.value * valorUnitario;
    //alert(preco);


//----add no carrinho----

    //function adicionar(){
        //let produto = document.getElementById("produto").value;
        //let nomeProduto = produto.split('-')[0];
        //let valorUnitario = produto.split('R$')[1];
        //let quantidade = document.getElementById("quantidade").value;
        //let preco = quantidade * valorUnitario;
        //let listaCarrinho = document.getElementById("lista-produtos");
        //listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
            //<span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul"> R$ ${preco}</span>
            //</section>`



//----atualizar o valor total e função limpar----
    //let totalGeral ;
    //limpar();

    //function adicionar(){
    //let produto = document.getElementById("produto").value;
    //let nomeProduto = produto.split('-')[0];
    //let valorUnitario = produto.split('R$')[1];
    //let quantidade = document.getElementById("quantidade").value;
    //let preco = quantidade * valorUnitario;
    //let listaCarrinho = document.getElementById("lista-produtos");
    //listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
          //<span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul"> R$ ${preco}</span>
        //</section>`
    
        //totalGeral= totalGeral + preco;
        //let campoTotal = document.getElementById("valor-total");
        //campoTotal.textContent = `R$ ${totalGeral}`
        //quantidade = document.getElementById("quantidade").value = 0;
//}

//function limpar(){
//totalGeral = 0;
//document.getElementById("lista-produtos").innerHTML = ""; 
//document.getElementById("valor-total").textContent = "R$ 0";

//}