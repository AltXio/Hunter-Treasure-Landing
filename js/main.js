// ==========================================================================
// CONTROL INTERACTIVO DEL MENÚ HAMBURGUESA (MOBILE FIRST)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Selección de los elementos del DOM necesarios
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector("#nav-menu");
    const menuLinks = document.querySelectorAll(".nav-menu a");

    // 2. Función para alternar los estados del menú
    const toggleMenu = () => {
        // Añade o quita la clase .open al botón para animar las líneas a una 'X'
        menuToggle.classList.toggle("open");

        // Añade o quita la clase .active al nav para deslizarlo desde la derecha
        navMenu.classList.toggle("active");

        // Accesibilidad: Actualiza el atributo aria-expanded para lectores de pantalla
        const isExpanded = menuToggle.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isExpanded);
    };

    // 3. Disparador al hacer clic en el botón de hamburguesa
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation(); // Evita que el evento se propague innecesariamente
        toggleMenu();
    });

    // 4. Cierre automático al pulsar cualquier enlace (Mejora la UX en scroll)
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            // Solo actuamos si el menú está actualmente abierto
            if (navMenu.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    // 5. Cierre opcional al pulsar fuera del menú (Robustez táctil)
    document.addEventListener("click", (e) => {
        if (navMenu.classList.contains("active") && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMenu();
        }
    });
});// ==========================================================================
// LÓGICA DEL CARRUSEL DE ESTADOS DEL JUEGO
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector("#states-track");
    const slides = document.querySelectorAll(".carousel-slide");
    const nextButton = document.querySelector("#state-next");
    const prevButton = document.querySelector("#state-prev");

    let currentIndex = 0;
    const totalSlides = slides.length;

    const updateCarouselPosition = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextButton.addEventListener("click", () => {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
        } else {
            currentIndex = 0; // Regresa al inicio de forma cíclica
        }
        updateCarouselPosition();
    });

    prevButton.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = totalSlides - 1; // Va al último si está en el inicio
        }
        updateCarouselPosition();
    });
});

// ==========================================================================
// LÓGICA DEL CARRUSEL DE ESTADOS DEL JUEGO
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector("#states-track");
    const slides = document.querySelectorAll(".carousel-slide");
    const nextButton = document.querySelector("#state-next");
    const prevButton = document.querySelector("#state-prev");

    let currentIndex = 0;
    const totalSlides = slides.length;

    const updateCarouselPosition = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextButton.addEventListener("click", () => {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
        } else {
            currentIndex = 0; // Regresa al inicio de forma cíclica
        }
        updateCarouselPosition();
    });

    prevButton.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = totalSlides - 1; // Va al último si está en el inicio
        }
        updateCarouselPosition();
    });
});

// ==========================================================================
// LÓGICA DEL CARRUSEL DE IMÁGENES DEL JUEGO (AUTOMÁTICO + MANUAL)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector("#states-track");
    const slides = document.querySelectorAll(".carousel-slide");
    const nextButton = document.querySelector("#state-next");
    const prevButton = document.querySelector("#state-prev");

    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoScrollInterval;

    const updateCarouselPosition = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    const moveToNextSlide = () => {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
        } else {
            currentIndex = 0; // Vuelve a la primera ventana de forma cíclica
        }
        updateCarouselPosition();
    };

    const moveToPrevSlide = () => {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = totalSlides - 1; // Salta a la última ventana
        }
        updateCarouselPosition();
    };

    // Controladores de eventos para los botones manuales
    nextButton.addEventListener("click", () => {
        moveToNextSlide();
        resetAutoScroll(); // Reinicia el temporizador si el usuario interactúa
    });

    prevButton.addEventListener("click", () => {
        moveToPrevSlide();
        resetAutoScroll(); // Reinicia el temporizador si el usuario interactúa
    });

    // Función para activar el movimiento automático cada 4 segundos
    const startAutoScroll = () => {
        autoScrollInterval = setInterval(moveToNextSlide, 4000);
    };

    const resetAutoScroll = () => {
        clearInterval(autoScrollInterval);
        startAutoScroll();
    };

    // Arrancar el carrusel automático al cargar la página
    startAutoScroll();
});

// ==========================================================================
// FUNCIÓN DE RETORNO AL INICIO AL PULSAR EL LOGO
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    const logoButton = document.querySelector("#interactive-logo");

    if (logoButton) {
        logoButton.addEventListener("click", () => {
            // Desplaza la ventana suavemente hasta la coordenada 0,0 (arriba del todo)
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});