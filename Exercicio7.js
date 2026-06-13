const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let fila = [];

function menu() {
    console.log("\n=== FILA DE ATENDIMENTO ===");

    if (fila.length === 0) {
        console.log("Nenhum cliente na fila.");
    } else {
        for (let i = 0; i < fila.length; i++) {
            console.log(`${i + 1}º ${fila[i]}`);
        }
    }

    console.log("\n1 - Novo Cliente");
    console.log("2 - Atender Cliente");
    console.log("3 - Sair");

    rl.question("\nEscolha uma opção: ", (opcao) => {

        switch (opcao) {

            case "1":
                rl.question("Nome do cliente: ", (nome) => {
                    fila.push(nome);
                    console.log(`${nome} foi adicionado à fila.`);
                    menu();
                });
                break;

            case "2":
                if (fila.length === 0) {
                    console.log("Não há clientes na fila.");
                } else {
                    let cliente = fila.shift();
                    console.log(`Atendendo: ${cliente}`);
                }
                menu();
                break;

            case "3":
                console.log("Programa encerrado.");
                rl.close();
                break;

            default:
                console.log("Opção inválida.");
                menu();
        }
    });
}

menu();