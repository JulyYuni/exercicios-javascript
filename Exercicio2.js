const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o valor de a: ', (a) => {
    rl.question('Digite o valor de b: ', (b) => {
        rl.question('Digite o valor de c: ', (c) => {

            a = Number(a);
            b = Number(b);
            c = Number(c);

            let delta = (b ** 2) - (4 * a * c);

            console.log(`Δ = ${delta}`);

            if (delta > 0) {
                let x1 = (-b + Math.sqrt(delta)) / (2 * a);
                let x2 = (-b - Math.sqrt(delta)) / (2 * a);

                console.log(`A equação possui duas raízes reais e distintas:`);
                console.log(`x1 = ${x1}`);
                console.log(`x2 = ${x2}`);
            }
            else if (delta === 0) {
                let x = -b / (2 * a);

                console.log(`A equação possui uma raiz real dupla:`);
                console.log(`x = ${x}`);
            }
            else {
                console.log('A equação não possui raízes reais.');
            }

            rl.close();
        });
    });
});