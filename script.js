// ====== FECHA ======
const fechaInicio = new Date("2024-02-14 00:00:00");

function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("contador").innerHTML =
        `${dias} días ${horas} horas ${minutos} minutos ${segundos} segundos`;
}

setInterval(actualizarContador, 1000);

// ====== ÁRBOL DE CORAZONES ======
const heartsContainer = document.querySelector(".hearts");

for (let i = 0; i < 180; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * 220 + "px";
    heart.style.top = Math.random() * 200 + "px";
    heart.style.fontSize = Math.random() * 18 + 12 + "px";
    heart.style.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
    heartsContainer.appendChild(heart);
}

// ====== CORAZONES QUE CAEN ======
const fallingContainer = document.querySelector(".falling-hearts");

function crearCorazon() {
    const heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.color = `hsl(${Math.random() * 360}, 80%, 60%)`;

    fallingContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(crearCorazon, 300);



