const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

let totalProdutos = 0;
let maiorQtd = 0;
let produtoMais = "";
let somaItens = 0;

console.log("=== Cadastro de Produtos ===\n");
console.log("Digite 'FIM' no nome para parar.\n");

function perguntar() {
  readline.question("Nome do produto: ", (nome) => {
    if (nome.toUpperCase() === "FIM") {
      console.log("\n=== RESULTADOS ===");
      console.log(`Total de tipos de produtos: ${totalProdutos}`);
      console.log(`Produto com maior quantidade: ${produtoMais} (${maiorQtd})`);
      console.log(`Total de itens no estoque: ${somaItens}`);
      readline.close();
      return;
    }

    readline.question("Quantidade recebida: ", (qtd) => {
      qtd = Number(qtd);
      totalProdutos++;
      somaItens += qtd;

      if (qtd > maiorQtd) {
        maiorQtd = qtd;
        produtoMais = nome;
      }

      perguntar();
    });
  });
}

perguntar();