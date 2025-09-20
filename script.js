// Carrega o script da API do YouTube
let tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
let firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

let player; 
let musicBtn = document.getElementById('musicBtn');

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '390',
        width: '640',
        videoId: 'nyuo9-OjNNg',
        playerVars: {
            'playsinline': 1,
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'rel': 0,
            'showinfo': 0,
            'iv_load_policy': 3
        },
        events: {
            'onReady': onPlayerReady,
        }
    });
}

function onPlayerReady(event) {
    musicBtn.addEventListener('click', () => {
        if (player.getPlayerState() === YT.PlayerState.PLAYING) {
            player.pauseVideo();
        } else {
            player.playVideo();
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    // Exibe a mensagem de boas-vindas na tela de senha
    const welcomeText = document.querySelector('#senhaScreen .welcome-text');
    welcomeText.innerHTML = 'Bem-vindo(a) ao nosso cantinho ❤️';

    // Sequência de exibição: Loading -> Senha (com mensagem de boas-vindas)
    setTimeout(() => {
        document.getElementById("loading").style.display = "none";
        document.getElementById("senhaScreen").style.display = "block";
    }, 2000); // Tempo do "Carregando..."

    carregarLugares();
    carregarFilmes();
    iniciarCarrossel();
});

function verificarSenha() {
    let senha = document.getElementById("senhaInput").value;
    if (senha === "160921") {
        document.getElementById("senhaScreen").style.display = "none";
        document.getElementById("appContainer").style.display = "flex";
        abrirAba('momentos');
        gerarCoracoes();
        setInterval(atualizarContador, 1000);
    } else {
        alert("Senha errada, tente de novo 💔");
    }
}

const gameMusic = document.getElementById('gameMusic');

function abrirAba(nome) {
    let abas = document.getElementsByClassName("aba");
    for (let aba of abas) {
        aba.style.display = "none";
    }
    document.getElementById(nome).style.display = "block";

    if (nome === 'jogo') {
        player.pauseVideo();
        gameMusic.play();
    } else {
        gameMusic.pause();
    }
}

// Carrossel de Fotos
let fotos = ['imagens momentos/img.1.jpg', 'imagens momentos/img.2.jpg', 'imagens momentos/img.3.jpg', 'imagens momentos/img.4.jpg', 'imagens momentos/img.5.jpg', 'imagens momentos/img.6.jpg', 'imagens momentos/img.7.jpg', 'imagens momentos/img.8.jpg', 'imagens momentos/img.9.jpg', 'imagens momentos/img.10.jpg', 'imagens momentos/img.11.jpg', 'imagens momentos/img.12.jpg', 'imagens momentos/img.13.jpg', 'imagens momentos/img.14.jpg', 'imagens momentos/img.15.jpg', 'imagens momentos/img.16.jpg'];
let fotoIndex = 0;
let carouselElement = document.getElementById('carousel-photo');

function iniciarCarrossel() {
    if (carouselElement) {
        carouselElement.src = fotos[fotoIndex];
        setInterval(() => {
            fotoIndex = (fotoIndex + 1) % fotos.length;
            carouselElement.src = fotos[fotoIndex];
        }, 3000); // Muda a foto a cada 3 segundos
    }
}

// Geração de Corações Otimizada
function gerarCoracoes() {
    for (let i = 0; i < 20; i++) {
        let coracao = document.createElement("div");
        coracao.classList.add("heart");
        coracao.innerHTML = "❤";
        document.body.appendChild(coracao);
        coracao.style.left = `${Math.random() * 100}vw`;
        coracao.style.fontSize = `${Math.random() * 20 + 20}px`;
        coracao.style.animation = `subir ${Math.random() * 5 + 5}s linear infinite`;
        coracao.style.animationDelay = `-${Math.random() * 5}s`;
    }
}

document.body.addEventListener('click', (event) => {
    let coracao = document.createElement("div");
    coracao.classList.add("heart-click");
    coracao.innerHTML = "❤";
    coracao.style.left = event.clientX + 'px';
    coracao.style.top = event.clientY + 'px';
    document.body.appendChild(coracao);
    coracao.addEventListener('animationend', () => {
        coracao.remove();
    });
});

function atualizarContador() {
    const inicio = new Date(2021, 8, 16, 0, 0, 0);
    const agora = new Date();
    let anos = agora.getFullYear() - inicio.getFullYear();
    let meses = agora.getMonth() - inicio.getMonth();
    let dias = agora.getDate() - inicio.getDate();
    let horas = agora.getHours() - inicio.getHours();
    let minutos = agora.getMinutes() - inicio.getMinutes();
    let segundos = agora.getSeconds() - inicio.getSeconds();
    if (segundos < 0) { segundos += 60; minutos--; }
    if (minutos < 0) { minutos += 60; horas--; }
    if (horas < 0) { horas += 24; dias--; }
    if (dias < 0) {
        const ultimoDiaDoMesAnterior = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
        dias += ultimoDiaDoMesAnterior;
        meses--;
    }
    if (meses < 0) { meses += 12; anos--; }
    document.getElementById("years").innerText = anos.toString().padStart(2, '0');
    document.getElementById("months").innerText = meses.toString().padStart(2, '0');
    document.getElementById("days").innerText = dias.toString().padStart(2, '0');
    document.getElementById("hours").innerText = horas.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutos.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = segundos.toString().padStart(2, '0');
}

// Lógica para Lugares
let lugares = [];
function renderizarLugares() {
    const lugaresChecklist = document.getElementById("lugaresChecklist");
    lugaresChecklist.innerHTML = '';
    lugares.forEach((lugar, index) => {
        let lugarItem = criarItem('lugar', lugar, index);
        lugaresChecklist.appendChild(lugarItem);
    });
}
function salvarLugares() {
    localStorage.setItem('lugaresDoAmor', JSON.stringify(lugares));
}
function carregarLugares() {
    const lugaresSalvos = localStorage.getItem('lugaresDoAmor');
    if (lugaresSalvos) { lugares = JSON.parse(lugaresSalvos); }
    renderizarLugares();
}
function adicionarLugar() {
    let novoLugarInput = document.getElementById("novoLugar");
    let novoLugarNome = novoLugarInput.value.trim();
    if (novoLugarNome !== "") {
        lugares.push({ nome: novoLugarNome, checked: false });
        salvarLugares();
        renderizarLugares();
        document.getElementById("msgFofo").innerText = "Obrigada pela sugestão, meu amor 💖";
        novoLugarInput.value = "";
    }
}
function excluirLugar(index) {
    lugares.splice(index, 1);
    salvarLugares();
    renderizarLugares();
}

// Lógica para Filmes
let filmes = [];
function renderizarFilmes() {
    const filmesChecklist = document.getElementById("filmesChecklist");
    filmesChecklist.innerHTML = '';
    filmes.forEach((filme, index) => {
        let filmeItem = criarItem('filme', filme, index);
        filmesChecklist.appendChild(filmeItem);
    });
}
function salvarFilmes() {
    localStorage.setItem('filmesDoAmor', JSON.stringify(filmes));
}
function carregarFilmes() {
    const filmesSalvos = localStorage.getItem('filmesDoAmor');
    if (filmesSalvos) { filmes = JSON.parse(filmesSalvos); }
    renderizarFilmes();
}
function adicionarFilme() {
    let novoFilmeInput = document.getElementById("novoFilme");
    let novoFilmeNome = novoFilmeInput.value.trim();
    if (novoFilmeNome !== "") {
        filmes.push({ nome: novoFilmeNome, checked: false });
        salvarFilmes();
        renderizarFilmes();
        document.getElementById("msgFilmes").innerText = "Sugestão salva com sucesso! Bora assistir logo 🍿";
        novoFilmeInput.value = "";
    }
}
function excluirFilme(index) {
    filmes.splice(index, 1);
    salvarFilmes();
    renderizarFilmes();
}

// Função genérica para criar itens de lista
function criarItem(tipo, item, index) {
    let itemElement = document.createElement("div");
    itemElement.classList.add(`${tipo}-item`);
    if (item.checked) { itemElement.classList.add("checked"); }
    let itemText = document.createElement("span");
    itemText.innerText = item.nome;
    let checkBtn = document.createElement("span");
    checkBtn.classList.add("check-btn");
    checkBtn.innerText = item.checked ? "✓" : "☐";
    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerText = "❌";
    checkBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        item.checked = !item.checked;
        if (tipo === 'lugar') { salvarLugares(); renderizarLugares(); }
        else { salvarFilmes(); renderizarFilmes(); }
    });
    deleteBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        if (tipo === 'lugar') { excluirLugar(index); }
        else { excluirFilme(index); }
    });
    itemElement.appendChild(itemText);
    itemElement.appendChild(checkBtn);
    itemElement.appendChild(deleteBtn);
    return itemElement;
}

// Lógica de formulários
const complainForm = document.getElementById('complainForm');
const complainMessage = document.getElementById('complainMessage');
const complimentForm = document.getElementById('complimentForm');
const complimentMessage = document.getElementById('complimentMessage');
const handleFormSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const formMessageElement = form.id === 'complainForm' ? complainMessage : complimentMessage;
    const formData = new FormData(form);
    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
            formMessageElement.textContent = 'Mensagem enviada com sucesso! ❤️';
            formMessageElement.style.opacity = '1';
            form.reset();
        } else {
            formMessageElement.textContent = 'Ops, algo deu errado. Tente novamente.';
            formMessageElement.style.opacity = '1';
        }
    } catch (error) {
        formMessageElement.textContent = 'Ocorreu um erro. Verifique sua conexão.';
        formMessageElement.style.opacity = '1';
    }
    setTimeout(() => { formMessageElement.style.opacity = '0'; }, 3000);
};
complainForm.addEventListener('submit', handleFormSubmit);
complimentForm.addEventListener('submit', handleFormSubmit);

// Jogo da Memória
const gameBoard = document.getElementById('memory-game-board');
let cardImages = [
    'jogo da memoria/img.1.jpg',
    'jogo da memoria/img.2.jpg',
    'jogo da memoria/img.3.jpg',
    'jogo da memoria/img.4.jpg',
    'jogo da memoria/img.5.jpg',
    'jogo da memoria/img.6.jpg',
    'jogo da memoria/img.7.jpg',
    'jogo da memoria/img.8.jpg'
];
let cards = [];
let firstCard, secondCard;
let lockBoard = false;
let matchesFound = 0;
let attempts = 0;
const totalPairs = cardImages.length;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createBoard() {
    gameBoard.innerHTML = '';
    matchesFound = 0;
    attempts = 0;
    updateInfo();

    cards = [...cardImages, ...cardImages];
    cards = shuffle(cards);

    cards.forEach(cardSrc => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.name = cardSrc;
        card.innerHTML = `
            <img class="front-face" src="${cardSrc}" alt="Nossa Foto">
            <div class="back-face"></div>
        `;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flip');
    if (!firstCard) {
        firstCard = this;
        return;
    }
    secondCard = this;
    attempts++;
    updateInfo();
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.name === secondCard.dataset.name;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    matchesFound++;
    updateInfo();

    if (matchesFound === totalPairs) {
        endGame();
    }
    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function updateInfo() {
    document.getElementById('matches').textContent = matchesFound;
    document.getElementById('attempts').textContent = attempts;
    document.getElementById('total-pairs').textContent = totalPairs;
}

function startGame() {
    document.getElementById('game-message').textContent = 'Vire duas cartas para começar!';
    createBoard();
    gameMusic.play();
}

function endGame() {
    document.getElementById('game-message').textContent = `Você venceu com ${attempts} tentativas! ❤️`;
    gameMusic.pause();
    setTimeout(() => {
        startGame();
    }, 5000);
}