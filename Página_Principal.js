let cont = 0
let cont2 = 0
let lala = 0
const audio = new Audio('Audio/GearGirls - Stardust (youtube).mp3');
audio.volume = 1;
document.getElementById("Pausar").disabled = true;

// Controle de videos (apenas um por vez)
let videoAtual = null;
let todosVideos = [];

document.getElementById("Reiniciar").disabled = true;

// Inicializacao
document.addEventListener('DOMContentLoaded', function() {
    todosVideos = document.querySelectorAll('video');
    configurarVideos();
});

function mu() {
    pausarTodosVideos();
    audio.play();
    let cont = +1;
    if (cont === 1){
    document.getElementById("Tocar").disabled = true;
    document.getElementById("Pausar").disabled = false;
    document.getElementById("Reiniciar").disabled = true;
    }
}

function mu2() {
    audio.pause();
    let cont = -1;
    lala = 1
    if (cont < 1){
    document.getElementById("Tocar").disabled = false;
    document.getElementById("Pausar").disabled = true;
    }
    if (lala === 1){
    document.getElementById("Reiniciar").disabled = false;
    }
}

function mu3() {
    pausarTodosVideos();
    audio.currentTime = 0;
    audio.play();
    document.getElementById("Tocar").disabled = true;
    document.getElementById("Pausar").disabled = false;
    document.getElementById("Reiniciar").disabled = true;
}

function mouse(){
    const mouse = new Audio('Audio/clickar.m4a');
    mouse.volume = 0.3;
    mouse.play();
}

function hi(){
    const hi = new Audio('Audio/roblox-hi-sound.mp3');
    hi.volume = 1;
    hi.play();
    mostrarJanelaAlerta("Olá!");
    cont2 += 1;

// Se o caba for um otario

    if (cont2 >= 3){
    mostrarJanelaAlerta("Para!");    
    }

    if (cont2 >= 5){
    alert("Tchau :3")
    window.location.href = "https://www.google.com";
    }
}

// Controle de videos
function configurarVideos() {
    todosVideos.forEach(video => {
        video.addEventListener('play', function() {
            if (audio.played.length > 0) {
                mu2();
            }
            pausarOutrosVideos(this);
            videoAtual = this;
        });
    });
}

function pausarTodosVideos() {
    todosVideos.forEach(video => {
        video.pause();
    });
    videoAtual = null;
}

function pausarOutrosVideos(videoAtualElement) {
    todosVideos.forEach(video => {
        if (video !== videoAtualElement) {
            video.pause();
        }
    });
}

// Janela de alerta estilo XP
function mostrarJanelaAlerta(mensagem) {
    const janelaAlerta = document.getElementById('janela-alerta');
    const textoAlerta = document.getElementById('texto-alerta');
    
    textoAlerta.textContent = mensagem;
    janelaAlerta.style.display = 'block';
}

function fecharJanelaAlerta() {
    document.getElementById('janela-alerta').style.display = 'none';
}

// Controle de audio com videos
audio.addEventListener('play', function() {
    pausarTodosVideos();
});