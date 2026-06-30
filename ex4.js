let gastos = [
    "500",
    "350.50",
    "1000"
];



function calcularGastos(lista) {
    let total = 0;

    for (let i = 0; i < lista.length; i++) {
        
        let valor = Number(lista[i]);

        if (isNaN(valor)) {
            continue;
        }

        total += valor;
    }

    return total;
}


let totalGastos = calcularGastos(gastos);



console.log(`Total: R$ ${totalGastos.toFixed(2)}`);


if (totalGastos > 2000) {
    console.log("Limite ultrapassado");
} else {
    console.log("Gastos dentro do limite");
}
