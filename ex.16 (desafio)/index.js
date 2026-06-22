let alunos = [
    { nome: "Ana", nota: 8 },
    { nome: "João", nota: 6 },
    { nome: "Maria", nota: 9 },
    { nome: "Pedro", nota: 5 },
    { nome: "Lucas", nota: 7 }
];

let alunosComSituacao = alunos.map(aluno => {
    return {
        nome: aluno.nome,
        nota: aluno.nota,
        situacao: aluno.nota >= 7 ? "Aprovado" : "Reprovado"
    };
});

console.log(alunosComSituacao);

let aprovados = alunosComSituacao.filter(aluno => aluno.situacao === "Aprovado");
console.log(`Aprovados: ${aprovados.length}`);

let somaNotas = 0;

alunos.forEach(aluno => {
    somaNotas += aluno.nota;
});

let media = somaNotas / alunos.length;

console.log(`Média geral: ${media}`);