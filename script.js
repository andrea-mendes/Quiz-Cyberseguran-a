try {   
document.getElementById("iniciar").addEventListener("click", verificarNomeAntesDeIr);
} catch (error) {
}

function verificarNomeAntesDeIr(event) {
    const nome = document.getElementById("username").value.trim();

    if (nome === "") {
        event.preventDefault();
        alert("Por favor, digite seu nome antes de continuar!");
        return;
    }

    localStorage.setItem("nomeUsuario", nome);

    window.location.href = "quiz.html";
}
const nome = localStorage.getItem("nomeUsuario");


const questions = [
    
    {
        question: "Qual destas senhas é a mais segura?",
        answers: [
            { id:1, text: "123456.", correct: false },
            { id:2, text: "senha123.", correct: false },
            { id:3, text: "joao2025.", correct: false },
            { id:4, text: "X!9p#L2@wQ.", correct: true },
        ],
    },
    {
        question: "O que é phishing?",
        answers: [
            { id:1, text: "Um tipo de antivírus moderno.", correct: false },
            { id:2, text: "Um sistema de criptografia avançado.", correct: false },
            { id:3, text: "Um método de backup em nuvem.", correct: false },
            { id:4, text: "Um golpe que tenta enganar o usuário para obter dados pessoais.", correct: true },
        ],
    },
    {
        question: "O que significa HTTPS?",
        answers: [
            { id:1, text: "Hyper Transfer Text System.", correct: false },
            { id:2, text: "HyperText Transfer Protocol Secure.", correct: true },
            { id:3, text: "Higth Transfer Protocol Service.", correct: false },
            { id:4, text: "HyperText Transfer Protocol System.", correct: false },
        ],
    },
    {
        question: "O que é malware?",
        answers: [
            { id:1, text: "Um hardware de segurança.", correct: false },
            { id:2, text: "Um programa que protege o sistema.", correct: false },
            { id:3, text: "Um software malicioso criado para causar danos ou roubar dados.", correct: true },
            { id:4, text: "um antivírus gratuito.", correct: false },
        ],
    },
    {
        question: "Uma boa prática de segurança é:",
        answers: [
            { id:1, text: "Utilizar autenticação de dois fatores.", correct: true },
            { id:2, text: "Usar a mesma senha em todos os sites.", correct: false },
            { id:3, text: "Desativar o antivírus para melhorar o desempenho.", correct: false },
            { id:4, text: "Compartilhar senhas com amigos de confiança.", correct: false },
        ],
    },
    {
        question: "O que deve ser feito ao receber um e-mail suspeito com link?",
        answers: [
            { id:1, text: "Clicar para verificar se é real.", correct: false },
            { id:2, text: "Ignorar e deletar sem abrir.", correct: true },
            { id:3, text: "Encaminhar para todos os contatos.", correct: false },
            { id:4, text: "Responder pedindo mais informações.", correct: false },
        ],
    },
       {
        question: "No contexto da segurança da informação, o termo CID refere-se a:",
        answers: [
            { id:1, text: "Criptografia, Identificação e Decodificação de dados.", correct: false },
            { id:2, text: "Controle, Interação e Distribuição de dados.", correct: false },
            { id:3, text: "Conformidade, Identidade e Defesa digital.", correct: false },
            { id:4, text: "Confidencialidade, Integridade e Disponibilidade das informações.", correct: true },
        ],
    },  

    {
        question: "O que é ransomware?",
        answers: [
            { id:1, text: "Programa que bloqueia o acesso aos dados e exige pagamento para liberá-los.", correct: true },
            { id:2, text: "Software de proteção contra vírus.", correct: false },
            { id:3, text: "Método de backup de segurança.", correct: false },
            { id:4, text: "Tipo de firewall corporativo.", correct: false },
        ],
    },
    {
        question: "Qual o principal objetivo da engenharia social?",
        answers: [
            { id:1, text: "Criar sistemas de segurança.", correct: false },
            { id:2, text: "Aumentar a velocidade da internet.", correct: false },
            { id:3, text: "Treinar usuários sobre segurança.", correct: false },
            { id:4, text: "Enganar pessoas para obter informações confidenciais.", correct: true },
        ],
    },
    {
        question: "Qual o risco de usar rede Wi-Fi pública sem proteção?",
        answers: [
            { id:1, text: "O computador ficar lento.", correct: false},
            { id:2, text: "O roteador queimar.", correct: false },
            { id:3, text: "A internet ficar mais rápida.", correct: false },
            { id:4, text: "Alguém interceptar seus dados e senhas.", correct: true},
        ],
    },
    {
        question: "Qual a melhor forma de proteger dispositivos móveis?",
        answers: [
            { id:1, text: "Deixar o Bluetooth sempre ligado.", correct: false },
            { id:2, text: "Instalar aplicativos apenas de fontes oficiais.", correct: true },
            { id:3, text: "Fazer root ou jailbreak para ter mais controle.", correct: false },
            { id:4, text: "Desativar atualizações automáticas.", correct: false },
        ],
    },
     {
        question: "Durante a navegação, um site solicita a instalação de uma extensão para 'melhorar sua eperiência'. Qual deve ser a sua postura mais segura?",
        answers: [
            { id:1, text: "Instalar a extensão imediatamente para aproveitar recursos.", correct: false },
            { id:2, text: "Verificar a origem da extensão e sua reputação antes de instalar.", correct: true },
            { id:3, text: "Ignorar o aviso e continuar navegando sem atualizar o navegador.", correct: false },
            { id:4, text: "Instalar apenas se o site for conhecido, como redes sociais.", correct: false },
        ],
    },
    {
        question: "Um ataque de negação de serviço (DDoS) tem como objetivo:",
        answers: [
            { id:1, text: "Roubar dados confiáveis.", correct: false },
            { id:2, text: "Criptografar arquivos da vítima.", correct: false },
            { id:3, text: "Derrubar um site ou servidor sobrecarregando-o com acessos.", correct: true },
            { id:4, text: "Espionar mensagens privadas.", correct: false },
        ],
    },
    {
        question: "Um funcionário recebe um e-mail interno pedindo que ele atualize suas credenciais de acesso em um link semelhante ao do sistema da empresa. Trata-se provavelmente de:",
        answers: [
            { id:1, text: "Um ataque de pishing direcionado (spear pishing).", correct: true },
            { id:2, text: "Um teste de desempenho do sistema.", correct: false },
            { id:3, text: "Uma atualização legítima de segurança.", correct: false },
            { id:4, text: "Uma auditoria de TI autorizada.", correct: false },
        ],
    },
    {
        question: "Uma empresa utiliza criptografia assimétrica para proteger comunicações internas. qual das alternartivas descreve corretamente como essa técnica funciona?",
        answers: [
            { id:1, text: "Os dados  são criptografados e descriptografados com a mesma chave secreta.", correct: false },
            { id:2, text: "Os dados são criptografados com uma chave pública e descriptografados com uma chave privada correspondente.", correct: true },
            { id:3, text: "A comunicação ocorre sem necessidade de chaves.", correct: false },
            { id:4, text: "Os dados são protegidos apenas por autenticação multifator.", correct: false },
        ],
    }, 
]
const questionElemnt = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Próxima";
    document.getElementById("myDiv").innerHTML = "";
    showQuestion();
    if (!nome) {
    window.location.href = "index.html";
}
}
function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
    document.getElementById("myDiv").innerHTML = "";
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElemnt.innerHTML = questionNo + ". " + currentQuestion.question;
    let ans = currentQuestion.answers.sort(() => Math.random() - 0.5);

    ans.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
})
}
function selectAnswer(e) {
    answer = questions[currentQuestionIndex].answers;
    const correctAnswer = answer.filter((answer) => answer.correct == true)[0];
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.id == correctAnswer.id;
    if (isCorrect) {
        selectBtn.classList.add("correct");
        score++;
    } else {
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach((button) => {
        button.disabled = true;
});
    nextButton.style.display = "block";
}
function showScore() {
    resetState();
    questionElemnt.innerHTML = `${nome}, você acertou ${score} de ${questions.length} perguntas!`;
    nextButton.innerHTML = "Reiniciar";
    nextButton.style.display = "block";
    var layout = {
        height: 500,
        width: Math.min(550, window.innerWidth * 0.8),
        paper_bgcolor: '#d1afd1',
        autosize: true
    };

    window.addEventListener('resize', function() {
        var update = {
            height: 500,
            width: Math.min(550, window.innerWidth * 0.8)
        };
        Plotly.relayout('myDiv', update);
    });

    var config = {
        displayModeBar: false,
        showLink: false
    };

    var data = [{
        values: [score, questions.length - score],
        labels: ['Acertou', 'Errou'],
        type: 'pie'
    }];

    Plotly.newPlot('myDiv', data, layout, config);
}
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}
try {
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
       handleNextButton();
    } else {
        startQuiz();
    }
    
});
startQuiz();
 } catch (error) {

 }