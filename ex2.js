let disciplinas = [
    "HTML",
    "CSS",
    "JavaScript"
];


for (let i = 0; i < disciplinas.length; i++) {

   
    if (disciplinas[i] === "") {
        continue;
    }

   
    if (disciplinas[i] === "TCC") {
        console.log("Laço interrompido");
        break;
    }

    console.log(disciplinas[i]);
}


console.log("Total:", disciplinas.length);


if (disciplinas.includes("JavaScript")) {
    console.log("Aluno cursa JavaScript");
}


disciplinas.push("Banco de Dados");

console.log("Nova lista de disciplinas:");
console.log(disciplinas);