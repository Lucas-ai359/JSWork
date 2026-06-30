{
    {
        let myName = "Monitor";
        console.log("Nome: " + myName);
    }
    {
        let categoria = "Informática";
        console.log("Categoria: " + categoria);
    }
    {
        let preço = Number('899.90');
        console.log("Preço: $" + preço);
    }
    {
        let estoque = Number('5');
        console.log("Estoque:" + estoque);
    }
}



{
    {
        let myName = "Cadeira";
        console.log("Produto: " + myName);
    }
    {
        let categoria = "Escritório";
        console.log("Categoria: " + categoria);
    }
    {
        let preço = Number('450.00');
        console.log("Preço: $" + preço);
    }
    {
        let estoque = Number('10');
        console.log("Estoque:" + estoque);
    }
}


let produto = {
    nome: "monitor",
    categoria: "Informática",
    preço: "899.90",
    estoque: 5,
};

produto.preço = Number(produto.preço);

if (isNaN(produto.preço) || produto.preço <= 0) {
    console.log("Preço inválido");
} else{
    function exibirProduto(produto) {
        console.log ("Produto: " + produto.nome);
        console.log ("Categoria: " + produto.categoria);
        console.log("Preço: $" + produto.preço.toFixed(2));
    }
    if (produto.estoque < 10) {
        console.log("O estoque está baixo");
    } else {
        console.log("O estoque está suficiente");
    }


exibirProduto(produto);
console.log(Object.keys(produto));

console.log("nome: " , typeof produto.nome);
console.log("categoria: " , typeof produto.categoria );
console.log("preço: " , typeof produto.preço);
console.log("estoque: " , typeof produto.estoque);
}