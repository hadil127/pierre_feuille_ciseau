// Sélection des éléments du DOM
const playerScoreEl = document.getElementById('player-score');
const cpuScoreEl = document.getElementById('cpu-score');
const gameStatusEl = document.getElementById('game-status');
const playerHandEl = document.getElementById('player-hand');
const cpuHandEl = document.getElementById('cpu-hand');
const resetBtn = document.getElementById('reset-btn');
const historyList = document.getElementById('history-list');
const choiceButtons = document.querySelectorAll('.choice-btn');

// Configuration du jeu
const CHOICES = {
    pierre: { emoji: '✊', beats: 'ciseaux', name: 'Pierre' },
    feuille: { emoji: '✋', beats: 'pierre', name: 'Feuille' },
    ciseaux: { emoji: '✌️', beats: 'feuille', name: 'Ciseaux' }
};

const MAX_SCORE = 5; // Bonus : Première équipe à 5 points
let playerScore = 0;
let cpuScore = 0;
let roundCount = 0;
let gameOver = false;

// Ecouteurs d'événements sur les boutons de choix
choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (gameOver) return;
        const playerChoice = button.getAttribute('data-choice');
        playRound(playerChoice);
    });
});

// Bouton Rejouer / Réinitialiser
resetBtn.addEventListener('click', resetGame);

// Fonction principale d'une manche
function playRound(playerChoice) {
    if (gameOver) return;

    // Désactiver temporairement les boutons pendant l'animation
    setButtonsDisabled(true);

    // Animation de secousse (shake)
    playerHandEl.classList.add('shake');
    cpuHandEl.classList.add('shake');
    playerHandEl.textContent = '✊';
    cpuHandEl.textContent = '✊';
    gameStatusEl.textContent = 'Pierre... Feuille... Ciseaux !';

    setTimeout(() => {
        // Stopper l'animation
        playerHandEl.classList.remove('shake');
        cpuHandEl.classList.remove('shake');

        // Choix de l'ordinateur
        const choicesKeys = Object.keys(CHOICES);
        const cpuChoice = choicesKeys[Math.floor(Math.random() * choicesKeys.length)];

        // Afficher les choix réels
        playerHandEl.textContent = CHOICES[playerChoice].emoji;
        cpuHandEl.textContent = CHOICES[cpuChoice].emoji;

        // Déterminer le gagnant de la manche
        let result = ''; // 'win', 'lose' ou 'draw'
        let statusMessage = '';

        if (playerChoice === cpuChoice) {
            result = 'draw';
            statusMessage = `Égalité ! Les deux ont choisi ${CHOICES[playerChoice].name}.`;
        } else if (CHOICES[playerChoice].beats === cpuChoice) {
            result = 'win';
            playerScore++;
            playerScoreEl.textContent = playerScore;
            animateScore(playerScoreEl);
            statusMessage = `Gagné ! ${CHOICES[playerChoice].name} bat ${CHOICES[cpuChoice].name}.`;
        } else {
            result = 'lose';
            cpuScore++;
            cpuScoreEl.textContent = cpuScore;
            animateScore(cpuScoreEl);
            statusMessage = `Perdu ! ${CHOICES[cpuChoice].name} bat ${CHOICES[playerChoice].name}.`;
        }

        roundCount++;
        updateStatus(statusMessage, result);
        addToHistory(roundCount, CHOICES[playerChoice].name, CHOICES[cpuChoice].name, result);

        // Vérifier si un joueur a atteint 5 points
        checkGameWinner();

        if (!gameOver) {
            setButtonsDisabled(false);
        }
    }, 600); // Temps de l'animation
}

// Mettre à jour l'affichage du statut
function updateStatus(message, resultClass) {
    gameStatusEl.className = 'game-status';
    if (resultClass === 'win') gameStatusEl.classList.add('status-win');
    else if (resultClass === 'lose') gameStatusEl.classList.add('status-lose');
    else if (resultClass === 'draw') gameStatusEl.classList.add('status-draw');
    
    gameStatusEl.textContent = message;
}

// Vérifier le vainqueur final (Bonus: premier à 5 points)
function checkGameWinner() {
    if (playerScore === MAX_SCORE) {
        gameOver = true;
        gameStatusEl.className = 'game-status status-gameover status-win';
        gameStatusEl.innerHTML = `🏆 FÉLICITATIONS ! Vous avez gagné la partie (${playerScore} - ${cpuScore}) !`;
        setButtonsDisabled(true);
    } else if (cpuScore === MAX_SCORE) {
        gameOver = true;
        gameStatusEl.className = 'game-status status-gameover status-lose';
        gameStatusEl.innerHTML = `💻 ORDINATEUR GAGNE (${cpuScore} - ${playerScore}) ! Retentez votre chance.`;
        setButtonsDisabled(true);
    }
}

// Ajouter à l'historique (Bonus)
function addToHistory(round, pChoice, cChoice, result) {
    // Retirer le texte "Aucune manche" si c'est la première
    const emptyMsg = historyList.querySelector('.empty-history');
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement('li');
    li.classList.add(result);

    let resText = 'Égalité';
    if (result === 'win') resText = 'Gagné (+1)';
    if (result === 'lose') resText = 'Perdu';

    li.innerHTML = `
        <span><strong>Manche ${round}:</strong> ${pChoice} vs ${cChoice}</span>
        <span><strong>${resText}</strong></span>
    `;

    // Insérer en haut de la liste
    historyList.insertBefore(li, historyList.firstChild);
}

// Animation du score
function animateScore(element) {
    element.classList.add('animate-point');
    setTimeout(() => {
        element.classList.remove('animate-point');
    }, 250);
}

// Activer / Désactiver les boutons
function setButtonsDisabled(disabled) {
    choiceButtons.forEach(btn => btn.disabled = disabled);
}

// Réinitialiser le jeu
function resetGame() {
    playerScore = 0;
    cpuScore = 0;
    roundCount = 0;
    gameOver = false;

    playerScoreEl.textContent = '0';
    cpuScoreEl.textContent = '0';
    playerHandEl.textContent = '?';
    cpuHandEl.textContent = '?';

    gameStatusEl.className = 'game-status';
    gameStatusEl.textContent = 'Faites votre choix pour commencer !';

    historyList.innerHTML = '<li class="empty-history">Aucune manche jouée pour le moment.</li>';
    setButtonsDisabled(false);
}
