// Banco de dados de perguntas do Quiz
const perguntas = [
    {
        enunciado: "Qual prática ajuda a recuperar naturalmente a fertilidade do solo?",
        opcoes: [
            { texto: "Monocultura intensiva", correto: false },
            { texto: "Rotação de culturas", correto: true },
            { texto: "Uso excessivo de fertilizantes", correto: false }
        ]
    },
    {
        enunciado: "Qual tecnologia permite economizar muita água na irrigação?",
        opcoes: [
            { texto: "Irrigação por inundação", correto: false },
            { texto: "Sensores de umidade + IA", correto: true },
            { texto: "Aspersores manuais", correto: false }
        ]
    },
    {
        enunciado: "O que é Agrofloresta?",
        opcoes: [
            { texto: "Plantar apenas uma espécie em grande escala", correto: false },
            { texto: "Integrar árvores, culturas e animais", correto: true },
            { texto: "Desmatar para plantar soja", correto: false }
        ]
    }
];

let indiceAtual = 0;
let acertos = 0;

// Função para carregar a pergunta atual na tela
function carregarPergunta() {
    const p = perguntas[indiceAtual];
    document.getElementById("enunciado").textContent = p.enunciado;
    
    const opcoesDiv = document.getElementById("opcoes");
    opcoesDiv.innerHTML = "";

    p.opcoes.forEach((op, i) => {
        const btn = document.createElement("button");
        btn.textContent = op.texto;
        btn.style.cssText = `
            display: block; width: 100%; padding: 16px; margin: 12px 0;
            border: 2px solid #4ade80; background: white; border-radius: 12px;
            font-size: 1.1rem; cursor: pointer; transition: all 0.3s;
        `;
        btn.onclick = () => verificarResposta(i, btn);
        opcoesDiv.appendChild(btn);
    });

    document.getElementById("resultado").innerHTML = "";
    document.getElementById("proxima").style.display = "none";
}

// Função para checar se o usuário clicou na resposta certa
function verificarResposta(index, botao) {
    const correta = perguntas[indiceAtual].opcoes[index].correto;
    
    if (correta) {
        botao.style.background = "#4ade80";
        botao.style.color = "#0f172a";
        acertos++;
    } else {
        botao.style.background = "#f87171";
        botao.style.color = "white";
    }

    document.getElementById("proxima").style.display = "block";
}

// Evento do botão para avançar no quiz
document.getElementById("proxima").addEventListener("click", () => {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        carregarPergunta();
    } else {
        document.querySelector(".quiz-container").innerHTML = `
            <h2>Quiz Finalizado!</h2>
            <p style="font-size: 2rem; margin: 30px 0;">Você acertou <strong>${acertos}</strong> de ${perguntas.length}!</p>
            <button class="btn" onclick="location.reload()">Refazer Quiz</button>
        `;
    }
});

// Inicializa o quiz assim que a página terminar de carregar
window.onload = () => {
    carregarPergunta();
};