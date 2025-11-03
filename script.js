
    // Gera o número secreto entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Define o número máximo de tentativas
const tentativasMaximas = 5;

// Inicializa o contador de tentativas
let tentativasRestantes = tentativasMaximas;

function verificarPalpite() {
    // Captura o valor do input
    const palpite = parseInt(document.getElementById("palpite").value);
    
    // Seleciona os elementos de mensagem e tentativas
    const mensagem = document.getElementById("mensagem");
    const dicas = document.getElementById("dicas");
    const tentativas = document.getElementById("tentativas");

    // Validação do palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "⚠️ Digite um número válido entre 1 e 100!";
        return;
    }

    // Comparação do palpite com o número secreto
    if (palpite === numeroSecreto) {
        mensagem.textContent = `🎉 Você acertou! O número era ${numeroSecreto}.`;
        dicas.textContent = "";
        document.getElementById("palpite").disabled = true;
        document.querySelector("button").disabled = true;
    } else {
        tentativasRestantes--; // decrementa tentativas

        if (tentativasRestantes === 0) {
            mensagem.textContent = `😢 Você perdeu! O número secreto era ${numeroSecreto}.`;
            dicas.textContent = "";
            document.getElementById("palpite").disabled = true;
            document.querySelector("button").disabled = true;
        } else {
            dicas.textContent = palpite < numeroSecreto ? "🔼 O número secreto é maior!" : "🔽 O número secreto é menor!";
            tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
        }
    }

    // Limpa o input para o próximo palpite
    document.getElementById("palpite").value = "";
    inputPalpite.value = "";   // limpa
}
