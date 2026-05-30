const quizForm = document.getElementById('quiz-form');
const progressBar = document.getElementById('progress-bar');
const resultArea = document.getElementById('result-area');
const resultTitle = document.getElementById('result-title');
const resultText = document.getElementById('result-text');

const totalQuestions = 10;

// Atualizar barra de progresso
quizForm.addEventListener('change', () => {
    const answered = document.querySelectorAll('input[type="radio"]:checked').length;
    const progress = (answered / totalQuestions) * 100;
    progressBar.style.width = progress + "%";
});

// Processar formulário
quizForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const answers = new FormData(quizForm);
    let score = 0;
    let questionsAnswered = 0;

    for (let [key, value] of answers.entries()) {
        questionsAnswered++;
        if (value === 'correto') {
            score++;
        }
    }

    if (questionsAnswered < totalQuestions) {
        alert("Por favor, responda todas as perguntas para colher sua pontuação! 🌱");
        return;
    }

    // Esconder formulário e mostrar resultado
    quizForm.classList.add('hidden');
    resultArea.classList.remove('hidden');

    // Personalizar resultado
    if (score >= 8) {
        resultTitle.innerText = "🏆 Mestre da Terra!";
        resultText.innerText = `Sua colheita foi excelente! Você acertou ${score} de 10. Você entende tudo de sustentabilidade!`;
    } else if (score >= 5) {
        resultTitle.innerText = "🌱 Bom Cultivador!";
        resultText.innerText = `Você acertou ${score} de 10. Tem um bom conhecimento, mas ainda pode evoluir sua fazenda sustentável!`;
    } else {
        resultTitle.innerText = "🍂 Solo Infértil...";
        resultText.innerText = `Você acertou apenas ${score} de 10. Que tal estudar mais sobre as práticas agroecológicas?`;
    }
});