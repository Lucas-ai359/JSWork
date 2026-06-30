const autores = "Machado de Assis,Clarice Lispector,Monteiro Lobato";


let listaAutores = autores.split(",");


for (let i = 0; i < listaAutores.length; i++) {
    console.log(listaAutores[i]);
}


let autorPesquisa = "Machado de Assis";


if (listaAutores.includes(autorPesquisa)) {
    console.log("Autor encontrado");
} else {
    console.log("Autor não encontrado");
}


function criarLivro(titulo, autor) {
    return `O livro "${titulo}" foi escrito por ${autor}.`;
}


console.log(criarLivro("O Mistério da Ilha Perdida", "Machado de Assis"));


console.log(listaAutores.join(", "));
