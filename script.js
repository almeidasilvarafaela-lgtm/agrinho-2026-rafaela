// Aguarda o HTML carregar completamente antes de executar o script
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleciona o botão e o espaço onde o resultado vai aparecer
    const botaoSimular = document.getElementById("btnSimular");
    const resultadoDiv = document.getElementById("resultadoSimulacao");

    // Adiciona um evento de clique ao botão
    botaoSimular.addEventListener("click", function() {
        
        // Simulação de dados reais de economia que a tecnologia traz ao campo
        const dadosEconomia = [
            "Drone de mapeamento reduziu o uso de defensivos agrícolas em 25% nesta fazenda!",
            "Sensores IoT economizaram 30% da água utilizada na irrigação esta semana.",
            "O maquinário autônomo reduziu o desperdício de combustível em 15% devido às rotas otimizadas.",
            "A Inteligência Artificial previu uma praga a tempo, salvando 40% da produção de soja!",
            "O uso de Big Data ajudou o produtor a economizar 20% no uso de fertilizantes."
        ];

        // Sorteia uma das frases de economia para mostrar na tela
        const indiceAleatorio = Math.floor(Math.random() * dadosEconomia.length);
        const fraseSelecionada = dadosEconomia[indiceAleatorio];

        // Adiciona um efeito visual simples de carregamento
        resultadoDiv.style.opacity = 0;
        resultadoDiv.textContent = "Analisando dados do campo...";
        
        setTimeout(function() {
            // Exibe o resultado na tela com uma animação simples
            resultadoDiv.textContent = fraseSelecionada;
            resultadoDiv.style.opacity = 1;
            resultadoDiv.style.transition = "opacity 0.5s ease";
        }, 600);

    });
});