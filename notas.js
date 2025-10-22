
    const alunos = [
    { nome: "Ana", nota: 8 },
    { nome: "Bruno", nota: 5 },
    { nome: "Carla", nota: 7 },
    { nome: "Diego", nota: 4 },
    { nome: "Eduarda", nota: 9 }
    ];

    function filtrarAprovados(alunos) {
    return alunos.filter(aluno => aluno.nota >= 6);
    }

    const aprovados = filtrarAprovados(alunos);

    console.log("Alunos acima da média:");
    aprovados.forEach(aluno => {
    console.log(`${aluno.nome} - Nota: ${aluno.nota}`);
    });
