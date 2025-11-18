// script.js - NOVO CÓDIGO

// 1. Funções de inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Adiciona a classe 'grow' para iniciar o crescimento do coração
    setTimeout(() => {
        document.body.classList.add('grow');
    }, 500);
    
    // Inicia os corações giratórios
    createOrbitalHearts();

    // Inicia o loop dos fogos de artifício após o coração ter crescido
    setTimeout(startFireworksLoop, 4000); 
});

// --- NOVO: Corações Orbitais ---
function createOrbitalHearts() {
    const space = document.getElementById('space');
    
    // Cria o contêiner de órbita
    const orbit = document.createElement('div');
    orbit.id = 'orbit';
    space.appendChild(orbit);
    
    const numHearts = 8; // Número de corações que vão girar
    const orbitRadius = 400; // Raio de rotação (em pixels)
    
    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.classList.add('mini-heart');
        
        // Calcula a posição angular (0 a 360 graus)
        const angle = (i / numHearts) * 2 * Math.PI; 
        
        // Calcula a posição em X e Y no círculo
        const x = orbitRadius * Math.cos(angle);
        const y = orbitRadius * Math.sin(angle);
        
        // Posiciona o coração dentro do contêiner de órbita
        heart.style.transform = `translate(${x}px, ${y}px) rotate(-45deg)`;
        
        // Adiciona um atraso de animação para espaçar a rotação
        heart.style.animationDelay = `-${(i / numHearts) * 25}s`; // 25s é a velocidade de rotação no CSS
        
        orbit.appendChild(heart);
    }
}


// --- Fogos de Artifício (Mantido do código anterior) ---

function createFirework(centerX, centerY) {
    const space = document.getElementById('space');
    const numSparks = 20; 
    
    for (let i = 0; i < numSparks; i++) {
        const firework = document.createElement('div');
        firework.classList.add('firework-spark');
        
        firework.style.left = `${centerX}px`;
        firework.style.top = `${centerY}px`;
        
        const color = `hsl(${Math.random() * 360}, 100%, 70%)`;
        firework.style.backgroundColor = color;
        firework.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
        
        firework.style.animationDelay = `${Math.random() * 0.5}s`; 
        
        space.appendChild(firework);
        
        setTimeout(() => firework.remove(), 3000);
    }
}

function startFireworksLoop() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    
    // Causa um estouro aleatório a cada 2 segundos, próximo ao centro
    const randomX = screenWidth * (0.4 + Math.random() * 0.2); // 40% a 60% da largura
    const randomY = screenHeight * (0.4 + Math.random() * 0.2); // 40% a 60% da altura
    
    createFirework(randomX, randomY);

    // Repete o loop a cada 2 segundos
    setTimeout(startFireworksLoop, 2000); 
}