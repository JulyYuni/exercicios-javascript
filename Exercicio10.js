const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let time = [];

// 1 e 2
function adicionarJogador(nome, idade, posicao, pontuacao) {
    const jogador = {
        nome,
        idade,
        posicao,
        pontuacao
    };

    time.push(jogador);
}

// 3
function buscarPorPosicao(posicao) {
    const encontrados = time.filter(
        jogador => jogador.posicao.toLowerCase() === posicao.toLowerCase()
    );

    if (encontrados.length === 0) {
        console.log("Nenhum jogador encontrado nessa posição.");
    } else {
        console.log("\nJogadores encontrados:");
        encontrados.forEach(jogador => {
            console.log(
                `${jogador.nome} | ${jogador.idade} anos | ${jogador.posicao} | ${jogador.pontuacao} pontos`
            );
        });
    }
}

// 4
function listarTime() {
    if (time.length === 0) {
        console.log("Nenhum jogador cadastrado.");
        return;
    }

    console.log("\n=== TIME ===");

    time.forEach(jogador => {
        console.log(
            `${jogador.nome} | ${jogador.idade} anos | ${jogador.posicao} | ${jogador.pontuacao} pontos`
        );
    });
}

// 5
function calcularPontuacaoMedia() {

    if (time.length === 0) {
        return 0;
    }

    let soma = 0;

    for (let jogador of time) {
        soma += jogador.pontuacao;
    }

    return soma / time.length;
}

// 6
function menu() {

    console.log("\n=== MENU ===");
    console.log("1 - Adicionar jogador");
    console.log("2 - Buscar por posição");
    console.log("3 - Listar time");
    console.log("4 - Calcular pontuação média");
    console.log("5 - Sair");

    rl.question("\nEscolha uma opção: ", (opcao) => {

        switch (opcao) {

            case "1":

                rl.question("Nome: ", (nome) => {

                    rl.question("Idade: ", (idade) => {

                        rl.question("Posição: ", (posicao) => {

                            rl.question("Pontuação: ", (pontuacao) => {

                                adicionarJogador(
                                    nome,
                                    Number(idade),
                                    posicao,
                                    Number(pontuacao)
                                );

                                console.log("Jogador adicionado com sucesso!");
                                menu();

                            });

                        });

                    });

                });

                break;

            case "2":

                rl.question("Digite a posição: ", (posicao) => {

                    buscarPorPosicao(posicao);
                    menu();

                });

                break;

            case "3":

                listarTime();
                menu();

                break;

            case "4":

                console.log(
                    `Pontuação média: ${calcularPontuacaoMedia().toFixed(2)}`
                );

                menu();

                break;

            case "5":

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