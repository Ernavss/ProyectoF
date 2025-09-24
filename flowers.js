document.addEventListener('DOMContentLoaded', () => {
    const flowersContainer = document.querySelector('.flowers');
    const flowerCount = 50;
    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.textContent = '🌼';
        flower.style.left = `${Math.random() * 100}%`;
        flower.style.fontSize = `${20 + Math.random() * 40}px`;
        flower.style.animationDuration = `${3 + Math.random() * 7}s`;
        flower.style.animationDelay = `${Math.random() * 5}s`;
        flowersContainer.appendChild(flower);
    }
});