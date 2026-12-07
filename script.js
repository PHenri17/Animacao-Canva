const canvas = document.getElementById("meuCanvas");
const ctx = canvas.getContext("2d");

const cores = ["#ff595e", "#ffca3a", "#8ac826", "#1982c4", "#6a4c93"];
let indiceCor = 0;
let ultimoTempoMudanca = 0;

const circulo = {
    x: 100,
    y: canvas.height / 2,
    raio: 35,
    vx: 3
};

function mudarCor() {
    indiceCor = (indiceCor + 1) % cores.length;
}

canvas.addEventListener("click", mudarCor);

function atualizar(tempoAtual) {
    if (tempoAtual - ultimoTempoMudanca >= 1000) {
        mudarCor();
        ultimoTempoMudanca = tempoAtual;
    }

    circulo.x += circulo.vx;
    if (circulo.x + circulo.raio >= canvas.width || circulo.x - circulo.raio <= 0) {
        circulo.vx *= -1;
    }
}

function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(circulo.x, circulo.y, circulo.raio, 0, Math.PI * 2);
    ctx.fillStyle = cores[indiceCor];
    ctx.fill();
    ctx.closePath();
}

function loop(tempoAtual) {
    atualizar(tempoAtual);
    desenhar();
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);