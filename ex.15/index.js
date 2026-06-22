let produtos = [
    { id: 1, nome: "Mouse", preco: 50 },
    { id: 2, nome: "Teclado", preco: 120 },
    { id: 3, nome: "Monitor", preco: 800 },
    { id: 4, nome: "Fone", preco: 90 },
    { id: 5, nome: "Cadeira", preco: 500 }
];

let produtoId3 = produtos.find(produto => produto.id === 3);
console.log(produtoId3);

let acimaDe100 = produtos.filter(produto => produto.preco > 100);
console.log(acimaDe100);

let nomes = produtos.map(produto => produto.nome);
console.log(nomes);

produtos.forEach(produto => {
    console.log(`${produto.nome} - R$ ${produto.preco}`);
});