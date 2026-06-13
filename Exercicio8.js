const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function analisarConsumo(consumos) {

    rl.question('Digite o limite de consumo (kWh): ', (limite) => {

        limite = Number(limite);

        let classificacoes = [];

        for (let i = 0; i < consumos.length; i++) {

            if (consumos[i] < limite) {
                classificacoes.push("Econômico");
            }
            else if (consumos[i] === limite) {
                classificacoes.push("No Limite");
            }
            else {
                classificacoes.push("Acha que é sócio da Enel");
            }

            console.log(`Aparelho ${i + 1}: ${classificacoes[i]}`);
        }

        console.log("\nArray retornado:");
        console.log(classificacoes);

        rl.close();
    });
}

const consumos = [80, 100, 150, 95, 100];

analisarConsumo(consumos);