const meuAudio = document.getElementById('meu-audio');
const meuVideo = document.getElementById('meu-video');

document.getElementById('btn-abrir').addEventListener('click', function() {
    document.getElementById('envelope-container').style.display = 'none';
    document.getElementById('carta-container').classList.remove('escondido');
    
    // Tocar o MP3
    if(meuAudio) {
        meuAudio.volume = 0.2; 
        meuAudio.play();
    }

    // Dispara as pétalas
    criarPetalas();
});

function criarPetalas() {
    const quantidade = 90; 
    
    for (let i = 0; i < quantidade; i++) {
        const petala = document.createElement('img');
        
        // Sorteia de 1 a 7 e puxa da pasta flores
        const numeroFlor = Math.floor(Math.random() * 7) + 1;
        petala.src = `flores/flor${numeroFlor}.png`;
        petala.classList.add('petala');
        
        petala.style.left = Math.random() * 100 + 'vw';
        
        const tamanho = Math.random() * 80 + 80;
        petala.style.width = tamanho + 'px';
        petala.style.height = 'auto';
        
        const duracaoQueda = Math.random() * 1 + 3;
        const delay = Math.random() * 4;
        const duracaoGiro = Math.random() * 3 + 2;
        
        petala.style.animation = `caindo ${duracaoQueda}s linear ${delay}s forwards, girando ${duracaoGiro}s linear ${delay}s infinite`;
        
        document.body.appendChild(petala);
        
        setTimeout(() => {
            petala.remove();
        }, (duracaoQueda + delay) * 1000);
    }
}

// Eventos do Vídeo para pausar/voltar o MP3
if(meuVideo && meuAudio) {
    meuVideo.addEventListener('play', function() { meuAudio.pause(); });
    meuVideo.addEventListener('pause', function() { meuAudio.play(); });
    meuVideo.addEventListener('ended', function() { meuAudio.play(); });
}

// Evento para clarear as fotos ao clicar
const fotosInterativas = document.querySelectorAll('.foto-interativa');
fotosInterativas.forEach(foto => {
    foto.addEventListener('click', function() {
        this.classList.toggle('revelada');
    });
});