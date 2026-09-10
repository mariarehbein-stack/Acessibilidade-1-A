// Espera o documento carregar completamente para evitar erros de execução
document.addEventListener('DOMContentLoaded', () => {
    
    // Dados das Casas
    const casas = [
        {
            nome: "Grifinória! 🦁",
            cor: "#740001",
            descricao: "Você pertence à casa da coragem, ousadia e cavalheirismo!"
        },
        {
            nome: "Sonserina! 🐍",
            cor: "#2a623d",
            descricao: "Você pertence à casa da ambição, astúcia e liderança!"
        },
        {
            nome: "Corvinal! 🦅",
            cor: "#0e1a40",
            descricao: "Você pertence à casa da sabedoria, criatividade e inteligência!"
        },
        {
            nome: "Lufa-Lufa! 🦡",
            cor: "#ecb939",
            descricao: "Você pertence à casa da lealdade, paciência e honestidade!"
        }
    ];

    // Elementos do DOM
    const btnSortear = document.getElementById('btn-sortear');
    const resultadoBox = document.getElementById('resultado');
    const casaNome = document.getElementById('casa-nome');
    const casaDesc = document.getElementById('casa-desc');

    // Evento de Clique
    btnSortear.addEventListener('click', () => {
        // Sorteia um índice de 0 a 3
        const indiceSorteado = Math.floor(Math.random() * casas.length);
        const casaSorteada = casas[indiceSorteado];

        // Atualiza a interface
        casaNome.textContent = casaSorteada.nome;
        casaNome.style.color = casaSorteada.cor;
        casaDesc.textContent = casaSorteada.descricao;

        // Exibe o resultado removendo a classe 'hidden'
        resultadoBox.classList.remove('hidden');
    });
});