const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcularFatorial() {
    rl.question('Digite um número inteiro positivo: ', (entrada) => {

        let numero = Number(entrada);

        if (!Number.isInteger(numero) || numero < 0) {
            console.log('Erro: digite apenas números inteiros positivos.');
            return calcularFatorial();
        }

        let fatorial = 1;

        for (let i = 1; i <= numero; i++) {
            fatorial *= i;
        }

        console.log(`O fatorial de ${numero} é ${fatorial}.`);

        rl.question('Deseja calcular outro fatorial? (S/N): ', (resposta) => {

            if (resposta.toUpperCase() === 'S') {
                calcularFatorial();
            } else if (resposta.toUpperCase() === 'N') {
                console.log('Programa encerrado.');
                rl.close();
            } else {
                console.log('Opção inválida.');
                rl.close();
            }
        });
    });
}

calcularFatorial();