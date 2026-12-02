

// spil lyden //
let nemoLyd;
let lydStartet = false;

function afspilLyd() {
    nemoLyd.play().catch(() => {
        document.addEventListener("pointerdown", afspilLyd, { once: true });
    });
}

window.addEventListener("load", function () {
    nemoLyd = new Audio("Lyd/nemoside1lyd.mp3");

// Vent 7 sek med at spille lyd igen // 
    nemoLyd.onended = function () {
        setTimeout(function () {
            if (!document.hidden) {
                afspilLyd();
            }
        }, 7000);
    };

    afspilLyd();
});

// Stop lyden, når man forlader side 1 // 

window.addEventListener("pagehide", function () {
    if (nemoLyd) {
        nemoLyd.pause();
        nemoLyd.currentTime = 0;
    }
});

// pause og start til knapperne // 

function startLYD() {
    nemoLyd.play();
}

function pauseLYD() {
    nemoLyd.pause();
}








