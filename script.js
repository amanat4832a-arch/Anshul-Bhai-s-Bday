document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Background Particles Logic ---
    const particlesContainer = document.getElementById('particles-js');
    for (let i = 0; i < 30; i++) {
        let div = document.createElement('div');
        div.classList.add('particle');
        div.style.left = Math.random() * 100 + 'vw';
        div.style.top = Math.random() * 100 + 'vh';
        div.style.width = Math.random() * 5 + 2 + 'px';
        div.style.height = div.style.width;
        div.style.animationDuration = (Math.random() * 3 + 2) + 's';
        particlesContainer.appendChild(div);
    }

    // --- 2. Stage & Spotlight Logic ---
    const stage = document.querySelector(".stage-container");
    const mjGif = document.getElementById("mj-gif");
    stage.addEventListener("animationiteration", () => {
        mjGif.classList.toggle("flip-mj");
    });

    // --- 3. Swag Meter Mini-Game Logic ---
    const salmanBtn = document.getElementById("salman-btn");
    const swagBar = document.getElementById("swag-bar");
    const glasses = document.getElementById("swag-glasses");
    const dialogue = document.getElementById("bhai-dialogue");
    let swagLevel = 0;
    let gameWon = false;

    salmanBtn.addEventListener("click", () => {
        if(gameWon) return; // Agar full ho gaya toh aur click nahi hoga

        swagLevel += 15; // Ek click se 15% bharega
        if (swagLevel >= 100) {
            swagLevel = 100;
            gameWon = true;
            
            // Trigger Bhai Swag Effects
            glasses.classList.add("drop-glasses");
            dialogue.classList.add("show-dialogue");
            document.body.classList.add("shake");
            salmanBtn.innerText = "SWAG LEVEL MAX!";
            salmanBtn.style.background = "#00d2ff";
            salmanBtn.style.color = "#000";

            // Stop shaking after 500ms
            setTimeout(() => {
                document.body.classList.remove("shake");
            }, 500);
        }
        swagBar.style.width = swagLevel + "%";
    });

    // Swag meter dre-dhire khali hoga (Game mechanic)
    setInterval(() => {
        if (swagLevel > 0 && !gameWon) {
            swagLevel -= 3; // Har 100ms me 3% kam hoga
            swagBar.style.width = swagLevel + "%";
        }
    }, 100);

    // --- 4. Scroll Fade-In Animation ---
    const scrollElements = document.querySelectorAll('.scroll-anim');
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
    };
    const displayScrollElement = (element) => {
        element.classList.add('show');
    };
    
    // Check elements on scroll
    window.addEventListener('scroll', () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        })
    });
    // Trigger once on load
    window.dispatchEvent(new Event('scroll'));
});