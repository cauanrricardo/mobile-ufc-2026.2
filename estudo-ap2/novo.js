// Uso: npm run novo -- modulo-1/ex3
// Cria o arquivo a partir do modelo.js e aponta o App.js pra ele.
const fs = require("fs");
const path = require("path");

const alvo = process.argv[2];
if (!alvo) {
  console.log("Uso: npm run novo -- modulo-1/ex3");
  process.exit(1);
}

const arquivo = path.join(__dirname, alvo.replace(/\.js$/, "") + ".js");
fs.mkdirSync(path.dirname(arquivo), { recursive: true });

if (fs.existsSync(arquivo) && fs.statSync(arquivo).size > 0) {
  console.log("Ja existe e tem conteudo, nao sobrescrevi: " + alvo);
} else {
  fs.copyFileSync(path.join(__dirname, "modelo.js"), arquivo);
  console.log("Criado: " + alvo);
}

fs.writeFileSync(
  path.join(__dirname, "App.js"),
  `export { default } from "./${alvo.replace(/\.js$/, "")}";\n`
);
console.log("App.js agora aponta pra " + alvo);
