const badge = document.getElementById('level-badge');
const text = document.getElementById('level-text');
const button = document.getElementById('level-up-button');

let currentLevel = 1; 

button.addEventListener('click', () => {
    if (currentLevel < 6) {
        currentLevel++;
        badge.textContent = `Level ${currentLevel}`;
        text.textContent = `You leveled up! Current Level: ${currentLevel}`;
    }
});
