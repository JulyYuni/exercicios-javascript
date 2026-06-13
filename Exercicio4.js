const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite uma frase: ', (frase) => {

    let fraseTratada = frase.toLowerCase().replaceAll(' ', '');

    let fraseInvertida = fraseTratada
        .split('')
        .reverse()
        .join('');

    if (fraseTratada === fraseInvertida) {
        console.log('A frase é um palíndromo.');
    } else {
        console.log('A frase não é um palíndromo.');
    }

    rl.close();
});