window.addEventListener("load", () => {

    setTimeout(() => {

        const splash = document.getElementById("splash-screen");

        splash.style.opacity = "0";
        splash.style.transition = "0.8s";

        setTimeout(() => {
            splash.style.display = "none";
        }, 800);

    }, 3000);

});