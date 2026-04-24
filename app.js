const lessons = [
    {
        id: 'lesson-1',
        title: 'Lição 1: Letras Básicas',
        description: 'Aprenda as letras básicas do teclado',
        exercises: [
            {
                id: 'ex-1-1',
                title: 'Exercício 1',
                instructions: 'Digite as letras conforme aparecem:',
                text: 'aaa bbb ccc ddd eee fff ggg hhh iii jjj',
                difficulty: 'easy',
            },
            {
                id: 'ex-1-2',
                title: 'Exercício 2',
                instructions: 'Combine as letras:',
                text: 'abc def ghi jkl mno pqr stu vwx yz',
                difficulty: 'easy',
            },
            {
                id: 'ex-1-3',
                title: 'Exercício 3',
                instructions: 'Palavras simples:',
                text: 'gato cão pato ave peixe cobra rato',
                difficulty: 'easy',
            },
        ],
    },
    {
        id: 'lesson-2',
        title: 'Lição 2: Números e Símbolos',
        description: 'Domine números e símbolos comuns',
        exercises: [
            {
                id: 'ex-2-1',
                title: 'Exercício 1',
                instructions: 'Digite os números:',
                text: '0 1 2 3 4 5 6 7 8 9 10 20 30 40 50',
                difficulty: 'medium',
            },
            {
                id: 'ex-2-2',
                title: 'Exercício 2',
                instructions: 'Símbolos e pontuação:',
                text: 'Olá! Como vai? Tudo bem... Sim, claro!',
                difficulty: 'medium',
            },
            {
                id: 'ex-2-3',
                title: 'Exercício 3',
                instructions: 'Mistura de tudo:',
                text: 'Em 2024, temos 365 dias. Aproveite!',
                difficulty: 'medium',
            },
        ],
    },
    {
        id: 'lesson-3',
        title: 'Lição 3: Velocidade Básica',
        description: 'Aumente sua velocidade de digitação',
        exercises: [
            {
                id: 'ex-3-1',
                title: 'Exercício 1',
                instructions: 'Frases curtas:',
                text: 'O gato subiu no telhado. A chuva caiu forte.',
                difficulty: 'medium',
            },
            {
                id: 'ex-3-2',
                title: 'Exercício 2',
                instructions: 'Texto mais longo:',
                text: 'A programação é uma arte que combina criatividade e lógica. Cada linha de código é uma oportunidade de aprender algo novo.',
                difficulty: 'hard',
            },
            {
                id: 'ex-3-3',
                title: 'Exercício 3',
                instructions: 'Desafio de velocidade:',
                text: 'JavaScript é uma linguagem versátil usada em desenvolvimento web, mobile e até mesmo em servidores. Aprenda a dominar seus conceitos fundamentais.',
                difficulty: 'hard',
            },
        ],
    },
    {
        id: 'lesson-4',
        title: 'Lição 4: Código e Sintaxe',
        description: 'Digite código com precisão',
        exercises: [
            {
                id: 'ex-4-1',
                title: 'Exercício 1',
                instructions: 'Sintaxe básica:',
                text: 'const x = 10; let y = 20; var z = 30;',
                difficulty: 'hard',
            },
            {
                id: 'ex-4-2',
                title: 'Exercício 2',
                instructions: 'Funções:',
                text: 'function soma(a, b) { return a + b; }',
                difficulty: 'hard',
            },
            {
                id: 'ex-4-3',
                title: 'Exercício 3',
                instructions: 'Objetos:',
                text: 'const usuario = { nome: "João", idade: 25, email: "joao@email.com" };',
                difficulty: 'hard',
            },
        ],
    },
    {
        id: 'lesson-5',
        title: 'Lição 5: Velocidade Avançada',
        description: 'Atinja velocidades profissionais',
        exercises: [
            {
                id: 'ex-5-1',
                title: 'Exercício 1',
                instructions: 'Parágrafo completo:',
                text: 'A tecnologia está transformando o mundo de formas que nunca imaginamos. Desde a inteligência artificial até a computação quântica, estamos vivendo uma revolução digital sem precedentes.',
                difficulty: 'hard',
            },
            {
                id: 'ex-5-2',
                title: 'Exercício 2',
                instructions: 'Texto técnico:',
                text: 'TypeScript adiciona tipagem estática ao JavaScript, permitindo melhor detecção de erros em tempo de desenvolvimento. Isso torna o código mais seguro e mantível.',
                difficulty: 'hard',
            },
            {
                id: 'ex-5-3',
                title: 'Exercício 3',
                instructions: 'Desafio final:',
                text: 'React é uma biblioteca JavaScript para construir interfaces de usuário com componentes reutilizáveis. Sua abordagem declarativa facilita o desenvolvimento de aplicações complexas e escaláveis.',
                difficulty: 'hard',
            },
        ],
    },
    {
        id: 'lesson-6',
        title: 'Lição 6: Mestria Total',
        description: 'Torne-se um mestre da digitação',
        exercises: [
            {
                id: 'ex-6-1',
                title: 'Exercício 1',
                instructions: 'Texto misto com símbolos:',
                text: 'O desenvolvimento web moderno utiliza ferramentas como Webpack, Babel e ESLint. Essas tecnologias facilitam a criação de aplicações robustas e eficientes.',
                difficulty: 'hard',
            },
            {
                id: 'ex-6-2',
                title: 'Exercício 2',
                instructions: 'Código real:',
                text: 'interface User { id: number; name: string; email: string; createdAt: Date; }',
                difficulty: 'hard',
            },
            {
                id: 'ex-6-3',
                title: 'Exercício 3',
                instructions: 'Desafio supremo:',
                text: 'A velocidade de digitação é essencial para programadores, escritores e profissionais de tecnologia. Praticar regularmente com exercícios progressivos ajuda a desenvolver memória muscular e aumentar a precisão.',
                difficulty: 'hard',
            },
        ],
    },
];

let currentLessonIndex = 0;
let currentExerciseIndex = 0;
let userStats = {
    lessonsCompleted: 0,
    exercisesCompleted: 0,
    averageWpm: 0,
    averageAccuracy: 0,
};

let typingStats = {
    startTime: null,
    isTyping: false,
    wpm: 0,
    accuracy: 0,
    correctChars: 0,
    incorrectChars: 0,
};

function loadUserStats() {
    const stored = localStorage.getItem('userStats');
    if (stored) {
        userStats = JSON.parse(stored);
    }
}

function saveUserStats() {
    localStorage.setItem('userStats', JSON.stringify(userStats));
}

function switchView(viewName) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.getElementById(viewName + '-view').classList.add('active');
}

function startFirstLesson() {
    currentLessonIndex = 0;
    currentExerciseIndex = 0;
    renderLesson();
    switchView('lesson');
}

function backToHome() {
    switchView('home');
    renderHome();
}

function backToLesson() {
    switchView('lesson');
}

function startExercise() {
    currentExerciseIndex = 0;
    renderExercise();
    switchView('exercise');
}

function renderHome() {
    document.getElementById('stat-lessons').textContent = userStats.lessonsCompleted;
    document.getElementById('stat-exercises').textContent = userStats.exercisesCompleted;
    document.getElementById('stat-wpm').textContent = userStats.averageWpm;
    document.getElementById('stat-accuracy').textContent = userStats.averageAccuracy + '%';
    const lessonsList = document.getElementById('lessons-list');
    lessonsList.innerHTML = '';
    const t = translations[currentLang];
    lessons.forEach((lesson, index) => {
        const card = document.createElement('div');
        card.className = 'lesson-card';
        card.onclick = () => {
            currentLessonIndex = index;
            currentExerciseIndex = 0;
            renderLesson();
            switchView('lesson');
        };
        const difficulty = lesson.exercises[0].difficulty;
        let difficultyText = t.easy;
        let difficultyClass = 'difficulty-easy';
        if (difficulty === 'medium') {
            difficultyText = t.medium;
            difficultyClass = 'difficulty-medium';
        } else if (difficulty === 'hard') {
            difficultyText = t.hard;
            difficultyClass = 'difficulty-hard';
        }
        card.innerHTML = `
            <h4>${lesson.title}</h4>
            <p>${lesson.description}</p>
            <div class="lesson-card-footer">
                <span>${lesson.exercises.length} ${t.exercisesCount}</span>
                <span class="difficulty-badge ${difficultyClass}">${difficultyText}</span>
            </div>
        `;
        lessonsList.appendChild(card);
    });
}

function renderLesson() {
    const lesson = lessons[currentLessonIndex];

    const lessonInfo = document.getElementById('lesson-info');
    lessonInfo.innerHTML = `
        <h2>${lesson.title}</h2>
        <p>${lesson.description}</p>
    `;

    const t = translations[currentLang];
    document.getElementById('exercise-title').textContent = `${t.exercise} ${currentExerciseIndex + 1} ${t.of} ${lesson.exercises.length}`;

    const progressPercent = (currentExerciseIndex / lesson.exercises.length) * 100;
    document.getElementById('exercise-progress').style.width = progressPercent + '%';

    const exerciseList = document.getElementById('exercise-list');
    exerciseList.innerHTML = '';

    lesson.exercises.forEach((exercise, index) => {
        const item = document.createElement('div');
        item.className = 'exercise-item' + (index === currentExerciseIndex ? ' active' : '');
        item.onclick = () => {
            currentExerciseIndex = index;
            renderLesson();
        };

        item.innerHTML = `
            <div class="exercise-item-title">${exercise.title}</div>
            <div class="exercise-item-instruction">${exercise.instructions}</div>
        `;

        exerciseList.appendChild(item);
    });

    const sidebarLessons = document.getElementById('sidebar-lessons');
    sidebarLessons.innerHTML = '';

    lessons.forEach((l, index) => {
        const btn = document.createElement('button');
        btn.className = 'sidebar-lesson-btn' + (index === currentLessonIndex ? ' active' : '');
        btn.textContent = l.title;
        btn.onclick = () => {
            currentLessonIndex = index;
            currentExerciseIndex = 0;
            renderLesson();
        };
        sidebarLessons.appendChild(btn);
    });
}

function renderExercise() {
    const lesson = lessons[currentLessonIndex];
    const exercise = lesson.exercises[currentExerciseIndex];

    const instructions = document.getElementById('exercise-instructions');
    instructions.innerHTML = `<strong>${exercise.instructions}</strong>`;

    const targetText = document.getElementById('target-text');
    targetText.textContent = exercise.text;

    document.getElementById('progress-count').textContent = `0 / ${exercise.text.length}`;

    const input = document.getElementById('typing-input');
    input.value = '';
    input.focus();

    typingStats = {
        startTime: null,
        isTyping: false,
        wpm: 0,
        accuracy: 0,
        correctChars: 0,
        incorrectChars: 0,
    };

    updateExerciseStats();
    document.getElementById('exercise-feedback').classList.remove('show', 'success');
    document.getElementById('next-btn').style.display = 'none';
}

function updateExerciseStats() {
    const exercise = lessons[currentLessonIndex].exercises[currentExerciseIndex];
    const input = document.getElementById('typing-input').value;

    let correctChars = 0;
    let incorrectChars = 0;

    for (let i = 0; i < Math.max(input.length, exercise.text.length); i++) {
        if (i < input.length && i < exercise.text.length) {
            if (input[i] === exercise.text[i]) {
                correctChars++;
            } else {
                incorrectChars++;
            }
        } else if (i >= input.length && i < exercise.text.length) {
            incorrectChars++;
        } else if (i >= exercise.text.length && i < input.length) {
            incorrectChars++;
        }
    }

    typingStats.correctChars = correctChars;
    typingStats.incorrectChars = incorrectChars;

    if (typingStats.startTime) {
        const elapsed = (Date.now() - typingStats.startTime) / 1000 / 60;
        const words = correctChars / 5;
        typingStats.wpm = Math.max(0, Math.round(words / Math.max(elapsed, 0.1)));
    }

    const totalChars = Math.max(input.length, exercise.text.length);
    typingStats.accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;

    document.getElementById('progress-count').textContent = `${input.length} / ${exercise.text.length}`;
    document.getElementById('typing-progress').style.width = (input.length / exercise.text.length) * 100 + '%';

    const t = translations[currentLang];
    const statsHtml = `
        <div class="stat-card">
            <div class="stat-label">${t.speed}</div>
            <div class="stat-value">${typingStats.wpm}</div>
            <div class="stat-info">${t.wpm}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">${t.accuracy}</div>
            <div class="stat-value">${typingStats.accuracy}%</div>
            <div class="stat-info">${t.accuracy.toLowerCase()}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">${t.correct}</div>
            <div class="stat-value">${correctChars}</div>
            <div class="stat-info">${t.chars}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">${t.errors}</div>
            <div class="stat-value">${incorrectChars}</div>
            <div class="stat-info">${t.chars}</div>
        </div>
    `;

    document.getElementById('exercise-stats').innerHTML = statsHtml;

    updateTargetTextDisplay(input, exercise.text);

    if (input === exercise.text && input.length > 0) {
        showCompletionMessage();
    }
}

function updateTargetTextDisplay(input, targetText) {
    const targetDiv = document.getElementById('target-text');
    let html = '';

    for (let i = 0; i < targetText.length; i++) {
        let charClass = 'char';

        if (i < input.length) {
            if (input[i] === targetText[i]) {
                charClass += ' correct';
            } else {
                charClass += ' incorrect';
            }
        } else if (i === input.length) {
            charClass += ' current';
        }

        const char = targetText[i] === ' ' ? '·' : targetText[i];
        html += `<span class="${charClass}">${char}</span>`;
    }

    targetDiv.innerHTML = html;
}

function showCompletionMessage() {
    const feedback = document.getElementById('exercise-feedback');
    const t = translations[currentLang];
    const desc = t.congratsDesc
        .replace('{accuracy}', typingStats.accuracy)
        .replace('{wpm}', typingStats.wpm);
    
    feedback.innerHTML = `
        <strong>${t.congrats}</strong><br>
        ${desc}
    `;
    feedback.classList.add('show', 'success');
    document.getElementById('next-btn').style.display = 'block';
}

function resetExercise() {
    renderExercise();
}

function nextExercise() {
    const lesson = lessons[currentLessonIndex];
    if (currentExerciseIndex < lesson.exercises.length - 1) {
        currentExerciseIndex++;
        renderExercise();
    } else {
        backToLesson();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadUserStats();
    renderHome();

    const themeToggle = document.getElementById('theme-toggle');
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) {
        document.body.classList.add('dark');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    });

    document.getElementById('typing-input').addEventListener('input', (e) => {
        if (!typingStats.isTyping && e.target.value.length > 0) {
            typingStats.isTyping = true;
            typingStats.startTime = Date.now();
        }

        if (e.target.value.length === 0) {
            typingStats.isTyping = false;
            typingStats.startTime = null;
        }

        updateExerciseStats();
    });
});

// Language Translation Logic
const translations = {
    pt: {
        welcome: "Bem-vindo ao Typing Master",
        heroDesc: "Aprenda a digitar rápido e com precisão através de lições estruturadas e exercícios progressivos.",
        startNow: "Começar Agora",
        lessonsCompleted: "Lições Completadas",
        exercisesDone: "Exercícios Feitos",
        avgSpeed: "Velocidade Média",
        avgAccuracy: "Precisão Média",
        chooseLesson: "Escolha uma Lição",
        back: "← Voltar",
        lessons: "Lições",
        exercise: "Exercício",
        of: "de",
        startExercise: "Começar Exercício",
        progress: "Progresso",
        inputPlaceholder: "Clique aqui e comece a digitar...",
        restart: "🔄 Recomeçar",
        nextExercise: "Próximo Exercício",
        speed: "Velocidade",
        accuracy: "Precisão",
        correct: "Corretos",
        errors: "Erros",
        wpm: "palavras/min",
        chars: "caracteres",
        congrats: "🎉 Exercício Concluído!",
        congratsDesc: "Você completou o exercício com {accuracy}% de precisão e {wpm} palavras por minuto.",
        easy: "🟢 Fácil",
        medium: "🟡 Médio",
        hard: "🔴 Difícil",
        exercises: "exercícios",
        exercisesCount: "exercícios"
    },
    en: {
        welcome: "Welcome to Typing Master",
        heroDesc: "Learn to type fast and accurately through structured lessons and progressive exercises.",
        startNow: "Start Now",
        lessonsCompleted: "Lessons Completed",
        exercisesDone: "Exercises Done",
        avgSpeed: "Average Speed",
        avgAccuracy: "Average Accuracy",
        chooseLesson: "Choose a Lesson",
        back: "← Back",
        lessons: "Lessons",
        exercise: "Exercise",
        of: "of",
        startExercise: "Start Exercise",
        progress: "Progress",
        inputPlaceholder: "Click here and start typing...",
        restart: "🔄 Restart",
        nextExercise: "Next Exercise",
        speed: "Speed",
        accuracy: "Accuracy",
        correct: "Correct",
        errors: "Errors",
        wpm: "wpm",
        chars: "chars",
        congrats: "🎉 Exercise Completed!",
        congratsDesc: "You completed the exercise with {accuracy}% accuracy and {wpm} words per minute.",
        easy: "🟢 Easy",
        medium: "🟡 Medium",
        hard: "🔴 Hard",
        exercises: "exercises",
        exercisesCount: "exercises"
    },
    es: {
        welcome: "Bienvenido a Typing Master",
        heroDesc: "Aprenda a escribir rápido y con precisión a través de lecciones estructuradas y ejercicios progresivos.",
        startNow: "Empezar Ahora",
        lessonsCompleted: "Lecciones Completadas",
        exercisesDone: "Ejercicios Realizados",
        avgSpeed: "Velocidad Media",
        avgAccuracy: "Precisión Media",
        chooseLesson: "Elige una Lección",
        back: "← Volver",
        lessons: "Lecciones",
        exercise: "Ejercicio",
        of: "de",
        startExercise: "Empezar Ejercicio",
        progress: "Progreso",
        inputPlaceholder: "Haga clic aquí y comience a escribir...",
        restart: "🔄 Reiniciar",
        nextExercise: "Siguiente Ejercicio",
        speed: "Velocidad",
        accuracy: "Precisión",
        correct: "Correctos",
        errors: "Errores",
        wpm: "palabras/min",
        chars: "caracteres",
        congrats: "🎉 ¡Ejercicio Completado!",
        congratsDesc: "Has completado el ejercicio con un {accuracy}% de precisión y {wpm} palabras por minuto.",
        easy: "🟢 Fácil",
        medium: "🟡 Medio",
        hard: "🔴 Difícil",
        exercises: "ejercicios",
        exercisesCount: "ejercicios"
    }
};

let currentLang = localStorage.getItem('language') || 'pt';

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`lang-${lang}`).classList.add('active');
    
    updateUILanguage();
}

function updateUILanguage() {
    const t = translations[currentLang];
    
    // Home View
    const heroH2 = document.querySelector('.hero h2');
    if (heroH2) heroH2.textContent = t.welcome;
    
    const heroP = document.querySelector('.hero p');
    if (heroP) heroP.textContent = t.heroDesc;
    
    const startBtn = document.querySelector('.hero .btn-primary');
    if (startBtn) startBtn.textContent = t.startNow;
    
    const statLabels = document.querySelectorAll('.stat-label');
    if (statLabels.length >= 4) {
        statLabels[0].textContent = t.lessonsCompleted;
        statLabels[1].textContent = t.exercisesDone;
        statLabels[2].textContent = t.avgSpeed;
        statLabels[3].textContent = t.avgAccuracy;
    }
    
    const lessonsH3 = document.querySelector('.lessons-section h3');
    if (lessonsH3) lessonsH3.textContent = t.chooseLesson;
    
    // Lesson View
    const backBtns = document.querySelectorAll('.btn-back');
    backBtns.forEach(btn => {
        btn.textContent = t.back;
    });
    
    const sidebarH3 = document.querySelector('.lesson-sidebar h3');
    if (sidebarH3) sidebarH3.textContent = t.lessons;
    
    const startExBtn = document.querySelector('#lesson-view .btn-primary');
    if (startExBtn) startExBtn.textContent = t.startExercise;
    
    // Exercise View
    const progressLabel = document.querySelector('.progress-label span:first-child');
    if (progressLabel) progressLabel.textContent = t.progress;
    
    const typingInput = document.getElementById('typing-input');
    if (typingInput) typingInput.placeholder = t.inputPlaceholder;
    
    const restartBtn = document.querySelector('.exercise-controls .btn-outline');
    if (restartBtn) restartBtn.textContent = t.restart;
    
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) nextBtn.textContent = t.nextExercise;

    // Re-render dynamic parts
    if (document.getElementById('home-view').classList.contains('active')) {
        renderHome();
    } else if (document.getElementById('lesson-view').classList.contains('active')) {
        renderLesson(currentLessonIndex);
    } else if (document.getElementById('exercise-view').classList.contains('active')) {
        renderExercise();
    }
}

// Initialize language on load
document.addEventListener('DOMContentLoaded', () => {
    changeLanguage(currentLang);
});
