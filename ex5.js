let evento = {
    nome: "Semana da Tecnologia",
    local: "Auditório",
    data: new Date("2026-08-20"),
    participantes: ["Ana", "Carlos", "Marcos"]
};


function mostrarEvento(evento) {

    console.log("Evento:", evento.nome);
    console.log("Local:", evento.local);

    console.log(evento.data.toLocaleDateString("pt-BR"));

    console.log("Participantes:", evento.participantes.length);


    if (evento.participantes.length > 0) {
        console.log("Existem participantes cadastrados");
    } else {
        console.log("Nenhum participante cadastrado");
    }
}


mostrarEvento(evento);


for (let chave in evento) {
    console.log(chave + ":", evento[chave]);
}


console.log("Local cadastrado:", "local" in evento);


console.log("Tipo do nome:", typeof evento.nome);
console.log("Tipo do local:", typeof evento.local);
console.log("Tipo da data:", typeof evento.data);
console.log("Tipo dos participantes:", typeof evento.participantes);