// Aula 02 — Fundamentos
// Resolva cada exercício embaixo do enunciado e rode: node aula-02-fundamentos/exercicios.js

// ---------------------------------------------------------------
// Ex 1 (slide 3): primeiro script
// Crie nome, anoAtual = 2026 e anoNascimento.
// Mostre "Olá, <nome>!" e "Você faz <idade> anos em 2026." usando template string.
// Desafio: acrescente uma terceira mensagem com a sua cidade.

{
  const nome = "Cauan Ricardo";
  const anoNascimento = 2005;
  const cidade = "Quixadá";
  const anoAtual = 2026;
  const idade = anoAtual - anoNascimento;

  console.log(`Olá, ${nome}!`);
  console.log(`você faz ${idade} anos de idade em ${anoAtual}`);
  console.log(`Mora atualmente em ${cidade}`);

  console.log("---------------------------");
}

// ---------------------------------------------------------------
// Ex 2 (slide 10): operadores
// a = 10 e b = 3. Mostre soma, subtração, multiplicação, divisão e resto.
// Mostre se a > b. Teste 5 == '5' e 5 === '5'.

{
  const a = 10;
  const b = 3;

  const soma = a + b;
  console.log(`soma = ${soma}`);

  const sub = a - b;
  console.log(`sub = ${sub}`);

  const multi = a * b;
  console.log(`multi = ${multi}`);

  const resto = a % b;
  console.log(`resto = ${resto}`);

  const div = a / b;
  console.log(`div = ${div}`);

  console.log(`a é amior que b? ${a > b}`);
  console.log(`5 == 5`);
  console.log(`5 === '5': ${5 === "5"} `);
}

// ---------------------------------------------------------------
// Ex 3 (slide 13): classificação de idade com if / else if
// criança (<12), adolescente (12-17), adulto (18-59), idoso (60+)

{
  const idade = 15;
  if (idade < 12) {
    console.log("Criança");
  } else if (idade < 18) {
    console.log("adolescente");
  } else if (idade < 60) {
    console.log("adulto");
  } else {
    console.log("idoso");
  }
}

// ---------------------------------------------------------------
// Ex 4 (slide 13): calculadora com switch
// num1, num2 e operacao ("+", "-", "*", "/"). Inclua um default.

{
  {
    const num1 = 10;
    const num2 = 2;
    const operacao = "+";
    switch (operacao) {
      case "+":
        console.log(`Resultado: ${num1 + num2}`);
        break;

      case "-":
        console.log(`Resultado: ${num1 - num2}`);
        break;

      case "*":
        console.log(`Resultado: ${num1 * num2}`);
        break;

      case "/":
        if (num2 === 0) {
          console.log("Não é possível dividir por zero.");
        } else {
          console.log(`Resultado: ${num1 / num2}`);
        }
        break;

      default:
        console.log("Operação inválida.");
    }
  }
}

// ---------------------------------------------------------------
// Ex 5 (slide 16): tabuada do 7 com for (1 a 10)

{
  // Escreva seu código aqui.
}

// ---------------------------------------------------------------
// Ex 6 (slide 16): some os pares de 2 a 20 usando while

{
  // Escreva seu código aqui.
}

// ---------------------------------------------------------------
// Ex 7 (slide 16): mostre cada item com for...of

{
  const compras = ["Pão", "Leite", "Ovos", "Frutas"];
}

// ---------------------------------------------------------------
// Ex 8 (slide 16, desafio): fatorial de 5 com um laço

{
  // Escreva seu código aqui.
}

// ---------------------------------------------------------------
// Ex 9 (slide 18): saudar(nome, sobrenome) retorna "Olá, <nome> <sobrenome>!"

{
  // Escreva seu código aqui.
}

// ---------------------------------------------------------------
// Ex 10 (slide 18): calcularIMC(peso, altura)
// Retorne o IMC e uma classificação: <18.5 Abaixo, 18.5-24.9 Normal, >=25 Sobrepeso

{
  // Escreva seu código aqui.
}

// ---------------------------------------------------------------
// Ex 11 (estilo prova, não está nos slides): SEM RODAR, escreva o que aparece
// no console. Depois rode e confira.
//
//   let x = 3;
//   switch (x) {
//     case 3: console.log("três");
//     case 4: console.log("quatro"); break;
//     case 5: console.log("cinco");
//   }
//
// Sua resposta:

{
  // Escreva sua resposta aqui.
}

// ---------------------------------------------------------------
// Ex 12 (slide 19): com um laço for, mostre a tabuada do número 1 até o 5

{
  // Escreva seu código aqui.
}
