// Splash Screen

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const website = document.getElementById("website");

    website.style.display = "none";

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

            website.style.display = "block";

            website.style.animation = "fadeIn 1s ease";

        }, 800);

    }, 3000);

});