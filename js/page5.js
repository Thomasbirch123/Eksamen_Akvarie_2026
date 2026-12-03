



let nemoLyd;

function afspilLyd() {
    nemoLyd.play().catch(() => {
        document.addEventListener("pointerdown", afspilLyd, { once: true });
    });
}

window.addEventListener("load", function () {
    nemoLyd = new Audio("Lyd/undskyldlyd.mp3");
    afspilLyd();
});
