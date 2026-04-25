const elements = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add('visible');
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("modal");
    const imgGrande = document.getElementById("imgGrande");
    const cerrar = document.querySelector(".cerrar");
    const izquierda = document.querySelector(".izquierda");
    const derecha = document.querySelector(".derecha");

    const imagenes = document.querySelectorAll(".img-click");

    let index = 0;

    function mostrarImagen(i) {
        imgGrande.src = imagenes[i].src;
    }

    imagenes.forEach((img, i) => {
        img.addEventListener("click", () => {
            modal.style.display = "block";
            index = i;
            mostrarImagen(index);
        });
    });

    izquierda.addEventListener("click", (e) => {
     e.stopPropagation(); // 👈 evita que cierre
            index = (index - 1 + imagenes.length) % imagenes.length;
            mostrarImagen(index);
    });

    derecha.addEventListener("click", (e) => {
        e.stopPropagation(); // 👈 evita que cierre
            index = (index + 1) % imagenes.length;
            mostrarImagen(index);
    });

    cerrar.addEventListener("click", () => {
        modal.style.display = "none";
    });

    modal.addEventListener("click", (e) => {
    if (
        e.target === modal // SOLO si se da click en el fondo
    ) {
        modal.style.display = "none";
    }
});

    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") derecha.click();
        if (e.key === "ArrowLeft") izquierda.click();
    });
});

const form = document.querySelector(".formulario");
const success = document.getElementById("success-animation");
const sound = document.getElementById("success-sound");

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = new FormData(form);

    const response = await fetch("https://formspree.io/f/xkokpkbo", {
        method: "POST",
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    });

    if (response.ok) {
        success.style.display = "block";
        form.reset();
    } else {
        alert("Error al enviar");
    }
});

const elementos = document.querySelectorAll('.fade-in');

const mostrar = () => {
    elementos.forEach(el => {
        const top = el.getBoundingClientRect().top;
        const visible = window.innerHeight - 100;

        if (top < visible) {
            el.classList.add('visible');
        }
    });
};

window.addEventListener('scroll', mostrar);

function abrirModal(id) {
  document.getElementById(id).style.display = "flex"
};

function cerrarModal(id) {
  document.getElementById(id).style.display = "none"
};