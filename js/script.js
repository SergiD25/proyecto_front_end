let progress = 10; // porcentaje

document.querySelector(".progress").style.width = progress + "%";


document.addEventListener("DOMContentLoaded", () => {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const hearts = document.querySelectorAll(".heart");

    hearts.forEach(heart => {
        const card = heart.closest(".book-card");
        const id = card.getAttribute("data-id");

        // Estado inicial
        if (favoritos.includes(id)) {
            heart.textContent = "❤️";
        }

        heart.addEventListener("click", () => {

            if (favoritos.includes(id)) {
                // eliminar
                favoritos = favoritos.filter(f => f !== id);
                heart.textContent = "♡";
            } else {
                // agregar
                favoritos.push(id);
                heart.textContent = "❤️";
            }

            localStorage.setItem("favoritos", JSON.stringify(favoritos));
        });
    });

});



const container = document.getElementById("favoritesContainer");

if (container) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const libros = {
        libro1: {
            titulo: "El Guardián de los...",
            autor: "María Fernández",
            img: "../img/book1.jpg"
        },
        libro2: {
            titulo: "Mundos Fantásticos",
            autor: "Ana Torres",
            img: "../img/book2.jpg"
        },
        libro3: {
            titulo: "Palabras Clásicas",
            autor: "Elena Vargas",
            img: "../img/book3.jpg"
        }
    };

    container.innerHTML = "";

    favoritos.forEach(id => {
        const libro = libros[id];

        if (libro) {
            container.innerHTML += `
                <div class="book-card">
                    <div class="image-container">
                        <img src="${libro.img}">
                        <span class="heart">❤️</span>
                    </div>
                    <h3>${libro.titulo}</h3>
                    <p>${libro.autor}</p>
                </div>
            `;
        }
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let pass = document.getElementById("loginPassword").value;

        if (email === "" || pass === "") {
            alert("Completa todos los campos");
            return;
        }

        alert("Inicio de sesión exitoso ✅");
    });
}

// REGISTRO
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let pass = document.getElementById("password").value;
        let confirm = document.getElementById("confirmPassword").value;

        if (pass !== confirm) {
            alert("Las contraseñas no coinciden");
            return;
        }

        alert("Cuenta creada correctamente ✅");
    });
}