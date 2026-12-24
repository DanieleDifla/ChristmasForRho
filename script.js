
/* =========================================
   CHRISTMAS FOR RHO
   JAVASCRIPT - INTERACTIVE EXPERIENCE
========================================= */


/* =========================================
   1. SELEZIONE ELEMENTI HTML
========================================= */

const intro = document.getElementById("intro");

const envelopeScreen = document.getElementById("envelopeScreen");

const letterScreen = document.getElementById("letterScreen");

const finalScreen = document.getElementById("finalScreen");

const startButton = document.getElementById("startButton");

const envelopeButton = document.getElementById("envelopeButton");

const finalButton = document.getElementById("finalButton");

const heartButton = document.getElementById("heartButton");

const musicButton = document.getElementById("musicButton");

const music = document.getElementById("backgroundMusic");

const snowContainer = document.getElementById("snow");

const particleContainer = document.getElementById("particles");

const letterText = document.getElementById("letterText");

const signature = document.getElementById("signature");

const finalSecret = document.getElementById("finalSecret");


/* =========================================
   2. CAMBIO SCHERMATA
========================================= */

function changeScreen(screen) {

    document.querySelectorAll(".screen").forEach(element => {

        element.classList.remove("active");

    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   3. PRIMA SCHERMATA
========================================= */

startButton.addEventListener("click", () => {

    changeScreen(envelopeScreen);

    createHearts(20);

});


/* =========================================
   4. APERTURA BUSTA
========================================= */

let envelopeOpened = false;

envelopeButton.addEventListener("click", () => {

    if (envelopeOpened) return;

    envelopeOpened = true;

    envelopeButton.classList.add("opening");

    createHearts(15);

    setTimeout(() => {

        changeScreen(letterScreen);

        startLetter();

    }, 1100);

});


/* =========================================
   5. LETTERA PERSONALIZZATA
========================================= */

// PUOI MODIFICARE IL TESTO QUI!

const letter = `Mia dolce Rho,

fai finta che questa lettera sia scritta
a mano con le mie belle penne =P.

Volevo regalarti qualcosa di diverso dai regali,
un'emozione, un qualcosa che potesse farti sorridere
e ricordarti quanto sei speciale per me.

A volte le parole non bastano per descrivere
quello che una persona riesce a trasmetterci.

E tu, senza nemmeno rendertene conto,
riesci a rendere più belli i miei giorni.

Vorrei che questo Natale fosse solo uno
dei tanti momenti meravigliosi che
potremo condividere insieme.

Ti auguro tutta la felicità del mondo,
(e tanti altri anni insieme a me, slurp)
perché meriti davvero il meglio.

Grazie per essere tu.

Buon Natale, amore mio. ❤️`;


/* =========================================
   6. EFFETTO MACCHINA DA SCRIVERE
========================================= */

let letterStarted = false;

let typingTimer = null;

function startLetter() {

    if (letterStarted) return;

    letterStarted = true;

    let index = 0;

    function typeWriter() {

        if (index < letter.length) {

            letterText.textContent += letter.charAt(index);

            index++;

            typingTimer = setTimeout(typeWriter, 32);

        } else {

            signature.classList.remove("hidden");

            finalButton.classList.remove("hidden");

            createHearts(20);

        }

    }

    typeWriter();

}


/* =========================================
   7. SORPRESA FINALE
========================================= */

finalButton.addEventListener("click", () => {

    changeScreen(finalScreen);

    createHearts(45);

});


/* =========================================
   8. ULTIMO REGALO: CUORI
========================================= */

heartButton.addEventListener("click", () => {

    finalSecret.classList.remove("hidden");

    heartButton.textContent = "TI AMO TANTO ❤️";

    heartButton.disabled = true;

    createHearts(100);

});


/* =========================================
   9. GENERATORE DI CUORI
========================================= */

function createHearts(amount) {

    const symbols = ["♥", "❤", "♡"];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "floating-heart";

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = (45 + Math.random() * 45) + "vh";

        heart.style.fontSize =
            (15 + Math.random() * 30) + "px";

        heart.style.setProperty(
            "--x",
            (Math.random() * 300 - 150) + "px"
        );

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 2600);

    }

}


/* =========================================
   10. NEVE NATALIZIA
========================================= */

function createSnow() {

    if (!snowContainer) return;

    for (let i = 0; i < 55; i++) {

        const flake = document.createElement("div");

        flake.className = "snowflake";

        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "%";

        flake.style.fontSize =
            (8 + Math.random() * 13) + "px";

        flake.style.animationDuration =
            (5 + Math.random() * 10) + "s";

        flake.style.animationDelay =
            (Math.random() * 10) + "s";

        snowContainer.appendChild(flake);

    }

}

createSnow();


/* =========================================
   11. PARTICELLE DORATE
========================================= */

const romanticSymbols = ["✦", "♥", "✧", "♡"];

function generateParticle() {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent =
        romanticSymbols[
            Math.floor(Math.random() * romanticSymbols.length)
        ];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.fontSize =
        (10 + Math.random() * 20) + "px";

    const duration = 7 + Math.random() * 8;

    particle.style.animationDuration = duration + "s";

    particleContainer.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, duration * 1000);

}

setInterval(generateParticle, 650);


/* =========================================
   12. PETALI DI ROSA
========================================= */

function generatePetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.textContent = "🌹";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (12 + Math.random() * 15) + "px";

    const duration = 8 + Math.random() * 7;

    petal.style.animationDuration = duration + "s";

    document.body.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, duration * 1000);

}

setInterval(generatePetal, 3500);


/* =========================================
   13. STELLE LUMINOSE
========================================= */

function generateStars(amount) {

    for (let i = 0; i < amount; i++) {

        const star = document.createElement("span");

        star.className = "generated-star";

        star.textContent = "✦";

        star.style.left = Math.random() * 100 + "vw";

        star.style.top = Math.random() * 100 + "vh";

        star.style.fontSize =
            (8 + Math.random() * 12) + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        document.body.appendChild(star);

    }

}

generateStars(25);


/* =========================================
   14. MUSICA
========================================= */

// Il brano deve essere un file audio che hai
// diritto di utilizzare nel tuo sito.
//
// Percorso previsto:
// music/natale.mp3
//
// Non è possibile utilizzare direttamente
// il download offline di Spotify o YouTube.

let musicPlaying = false;

musicButton.addEventListener("click", async () => {

    if (!musicPlaying) {

        try {

            await music.play();

            musicPlaying = true;

            musicButton.textContent = "♫ Musica attiva";

            musicButton.classList.add("playing");

        } catch (error) {

            console.error("Musica non disponibile:", error);

            musicButton.textContent = "File musicale non trovato";

            setTimeout(() => {

                musicButton.textContent = "♫ Attiva musica";

            }, 3000);

        }

    } else {

        music.pause();

        musicPlaying = false;

        musicButton.textContent = "♫ Attiva musica";

        musicButton.classList.remove("playing");

    }

});


/* =========================================
   15. MESSAGGIO DI CONTROLLO
========================================= */

console.log("Christmas for Rho ❤️");

console.log("Tutte le decorazioni sono state generate.");

console.log("Il biglietto romantico è pronto!");
