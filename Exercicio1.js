//Elabore um algoritmo para ler um valor monetário em reais (R$) e
//convertê-lo para as moedas euro (€) e dólar americano (US$),
//considerando as seguintes taxas de câmbio:

//Taxa de câmbio para euro: €1 = R$6,10
//Taxa de câmbio para dólar: $1 = R$5,70

//Imprima na tela o valor em reais inserido pelo usuário e suas conversões
//para dólar americano e euro.

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite um valor em reais (R$): ', (reais) => {
    reais = parseFloat(reais);

    const taxaEuro = 6.10;
    const taxaDolar = 5.70;

    const valorEuro = reais / taxaEuro;
    const valorDolar = reais / taxaDolar;

    console.log(`Valor em reais: R$ ${reais.toFixed(2)}`);
    console.log(`Valor em euro: € ${valorEuro.toFixed(2)}`);
    console.log(`Valor em dólar: US$ ${valorDolar.toFixed(2)}`);

    rl.close();
});
