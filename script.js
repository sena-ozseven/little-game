window.onload = () => {
    // --- HTML Elementlerinin Seçimi ---
    const musicPlayer = document.getElementById('music-player');
    const songTitleElement = document.getElementById('song-title');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const videoControls = document.getElementById('video-controls');
    const videoPlayPauseBtn = document.getElementById('video-play-pause-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const welcomeTextElement = document.getElementById('welcome-text');
    const gameContainer = document.getElementById('game-container');
    const nextSceneBtn = document.getElementById('next-scene-btn');
    const player = document.getElementById('player');
    const bgVideo = document.getElementById('bg-video');
    const musicAudio = document.getElementById('music-audio');
    const typingSound = document.getElementById('typing-sound');

    // --- Veri ve Yapılandırma ---
    const playlist = [
        { title: "Creep", file: "assets/audio/Creep.mp3" },
        { title: "Deslocado", file: "assets/audio/Deslocado.mp3" },
        { title: "slipping tru my fingers", file: "assets/audio/fingers.mp3" },
        { title: "love letter", file: "assets/audio/loveletter.mp3" },
    ];
    const scenes = [
        { video: 'assets/videos/baloncuk.mp4',         playerStart: { x: 50, y: 400 } },
        { video: 'assets/videos/evler.mp4',          playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/evler2.mp4',         playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/forest.mp4',         playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/jasmine.mp4',        playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/kastamonu-ayi.mp4',  playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/rainbow.mp4',        playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/son-tulubal.mp4',    playerStart: { x: 50, y: 500 } },
        { video: 'assets/videos/street-dark.mp4',    playerStart: { x: 50, y: 500 } }
    ];

    // --- Oyun Durum Değişkenleri ---
    let isVideoPlaying = false;
    let currentTrackIndex = 0, isPlaying = false, playerPos = { x: 50, y: 50 };
    const playerSpeed = 10;
    let canMove = false, currentSceneIndex = 0;

    // --- Fonksiyonlar ---
    // Müzik Çalar Fonksiyonları
    const loadTrack = (trackIndex) => { musicAudio.src = playlist[trackIndex].file; songTitleElement.textContent = playlist[trackIndex].title; musicAudio.load(); if (isPlaying) playMusic(); };
    const playMusic = () => { musicPlayer.classList.remove('hidden'); musicAudio.volume = 0.4; musicAudio.play(); isPlaying = true; playPauseBtn.textContent = 'II'; };
    const pauseMusic = () => { musicAudio.pause(); isPlaying = false; playPauseBtn.textContent = '>'; };
    const prevTrack = () => { currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length; loadTrack(currentTrackIndex); };
    const nextTrack = () => { currentTrackIndex = (currentTrackIndex + 1) % playlist.length; loadTrack(currentTrackIndex); };
    
    // Video Kontrol Fonksiyonları
    const playVideo = () => {
        bgVideo.play();
        isVideoPlaying = true;
        videoPlayPauseBtn.textContent = 'II';
    };
    const pauseVideo = () => {
        bgVideo.pause();
        isVideoPlaying = false;
        videoPlayPauseBtn.textContent = '>';
    };

    // Sahne ve Oyun Fonksiyonları
    const loadScene = (sceneIndex) => {
    const scene = scenes[sceneIndex];
    bgVideo.src = scene.video;
    bgVideo.load();

    bgVideo.onloadeddata = () => {
        if (isVideoPlaying) {
            bgVideo.play().catch(err => console.error("Video play error:", err));
            videoPlayPauseBtn.textContent = 'II';
        }
    };

    playerPos = { ...scene.playerStart };
    updatePlayerPosition();
    nextSceneBtn.classList.remove('hidden'); 
    };

    
    const startGame = () => {
    canMove = true;
    welcomeScreen.classList.add('hidden');
    gameContainer.classList.remove('hidden');

    playMusic(); 
    videoControls.classList.remove('hidden');

    // Önce video oynatma isteğini işaretle
    isVideoPlaying = true;

    // Sahneyi yükle, onloadeddata içinde otomatik başlat
    loadScene(currentSceneIndex);
    };



    const updatePlayerPosition = () => { player.style.left = `${playerPos.x}px`; player.style.top = `${playerPos.y}px`; };
    const typeWriter = (element, text) => { let i = 0; element.innerHTML = ""; function type() { if (i < text.length) { element.innerHTML += text.charAt(i); i++; const promise = typingSound.play(); if (promise) { promise.catch(() => {}) } setTimeout(type, 80); } } type(); };

    // --- Olay Dinleyicileri ---
    playPauseBtn.addEventListener('click', () => isPlaying ? pauseMusic() : playMusic());
    prevBtn.addEventListener('click', prevTrack);
    nextBtn.addEventListener('click', nextTrack);
    musicAudio.addEventListener('ended', nextTrack);

    videoPlayPauseBtn.addEventListener('click', () => {
        if (isVideoPlaying) {
            pauseVideo();
        } else {
            playVideo();
        }
    });

    nextSceneBtn.addEventListener('click', () => { 
        if (currentSceneIndex < scenes.length - 1) { 
            currentSceneIndex++; 
        } else {
            currentSceneIndex = 0;
        } 
        loadScene(currentSceneIndex); 
    });
    
    window.addEventListener('keydown', (e) => { 
        if (!canMove) return; 
        switch (e.key.toLowerCase()) { 
            case 'w': playerPos.y -= playerSpeed; break; 
            case 's': playerPos.y += playerSpeed; break; 
            case 'a': playerPos.x -= playerSpeed; break; 
            case 'd': playerPos.x += playerSpeed; break; 
        } 
        updatePlayerPosition(); 
    });

    welcomeScreen.addEventListener('click', startGame, { once: true });

    // --- Başlangıç ---
    typeWriter(welcomeTextElement, "Başlamak için tıkla...");
    loadTrack(currentTrackIndex);
};