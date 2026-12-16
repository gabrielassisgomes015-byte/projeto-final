function carregarFavoritas() {
    return JSON.parse(localStorage.getItem("musicasFavoritas")) || [];
}

function salvarFavoritas(favoritas) {
    localStorage.setItem("musicasFavoritas", JSON.stringify(favoritas));
}

function identificarMusica(card) {
    const titulo = card.querySelector("h4")?.textContent.trim() || "";
    const imagem = card.querySelector("img")?.getAttribute("src") || "";

    return titulo + "|" + imagem;
}

function atualizarEstrelas() {
    const favoritas = carregarFavoritas();

    document.querySelectorAll(".card").forEach(card => {
        const botao = card.querySelector(".btn-favorito");

        if (!botao) return;

        const id = identificarMusica(card);
        const estaFavoritada = favoritas.some(musica => musica.id === id);

        botao.classList.toggle("ativo", estaFavoritada);
        botao.textContent = estaFavoritada ? "★" : "☆";
    });
}

function mostrarFavoritas() {
    const lista = document.getElementById("lista-favoritas");

    if (!lista) return;

    const favoritas = carregarFavoritas();

    lista.innerHTML = favoritas.map(musica => musica.html).join("");

    atualizarEstrelas();
}

document.addEventListener("click", function(event) {
    const botao = event.target.closest(".btn-favorito");

    if (!botao) return;

    const card = botao.closest(".card");

    if (!card) return;

    const id = identificarMusica(card);
    let favoritas = carregarFavoritas();

    const jaExiste = favoritas.some(musica => musica.id === id);

    if (jaExiste) {
        favoritas = favoritas.filter(musica => musica.id !== id);

        botao.classList.remove("ativo");
        botao.textContent = "☆";

        if (document.getElementById("lista-favoritas")) {
            card.remove();
        }

    } else {
        const copia = card.cloneNode(true);
        const estrela = copia.querySelector(".btn-favorito");

        if (estrela) {
            estrela.classList.remove("ativo");
            estrela.textContent = "☆";
        }

        favoritas.push({
            id: id,
            html: copia.outerHTML
        });

        botao.classList.add("ativo");
        botao.textContent = "★";
    }

    salvarFavoritas(favoritas);
});

atualizarEstrelas();
mostrarFavoritas();

const botaoPlay = document.getElementById("btn-play-principal");
const audio = document.getElementById("audio-principal");

if (botaoPlay && audio) {
    botaoPlay.addEventListener("click", function() {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });
}