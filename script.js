
/* =========================
   PROJECT ETERNAL SCRIPT
   ========================= */

/* BACKGROUND SLIDESHOW */

const hero = document.querySelector(".hero");

const imagens = [
    "background 2.jpeg",
    "background 2.jpg",
    "imagem3.jpg"
];

let imagemAtual = 0;

function trocarBackground() {

    if (!hero || imagens.length < 2) return;

    imagemAtual = (imagemAtual + 1) % imagens.length;

    const proximaImagem = new Image();

    proximaImagem.onload = () => {
        hero.style.backgroundImage =
            `url("${imagens[imagemAtual]}")`;
    };

    proximaImagem.src = imagens[imagemAtual];
}

/* CARREGAR IMAGENS */

imagens.forEach((src) => {

    const imagem = new Image();

    imagem.src = src;

});

/* TROCA AUTOMÁTICA */

if (hero && imagens.length > 1) {

    window.setInterval(trocarBackground, 7000);

}


/* DOWNLOAD BUTTON */

const button = document.querySelector("#downloadButton");

/* MOUSE MOVEMENT */

if (button) {

    const movimentoPermitido = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (movimentoPermitido.matches) {

        button.addEventListener("pointermove", (event) => {

            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centroX = rect.width / 2;
            const centroY = rect.height / 2;

            /* MAGNETIC EFFECT */

            const moveX = (x - centroX) * 0.025;
            const moveY = (y - centroY) * 0.035;

            button.style.setProperty("--move-x", `${moveX}px`);
            button.style.setProperty("--move-y", `${moveY}px`);

            /* DYNAMIC SHINE */

            const shinePosition = (x / rect.width) * 200 - 100;

            button.style.setProperty(
                "--shine-position",
                `${shinePosition}%`
            );

        });

        /* RESET WHEN MOUSE LEAVES */

        button.addEventListener("pointerleave", () => {

            button.style.setProperty("--move-x", "0px");
            button.style.setProperty("--move-y", "0px");

            button.style.setProperty(
                "--shine-position",
                "-120%"
            );

        });

    }

    /* CLICK ANIMATION */

    button.addEventListener("click", () => {

        button.classList.add("clicked");

        setTimeout(() => {

            button.classList.remove("clicked");

        }, 160);

    });

}
