let vidaJogador = 100;
let VidaInimigo = 100;
let posX = 260;
let posY = 360;

document.addEventListener("keydown", (e) => {
    if(e.key === "ArrowLeft" && posX > 10) posX -= 20;
    if(e.key === "ArrowRight" && posX < 510) posX += 20;
    document.getElementById("player").style.left = posX + "px";

    if(e.key === "ArrowUp" && posY > 10) posY -= 20;
    if(e.key === "ArrowDown" && posY < 380) posY += 20;
    document.getElementById("player").style.top = posY + "px";
})