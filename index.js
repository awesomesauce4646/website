const cards = document.querySelectorAll(".project-card, .settings-card, .contact-card, .skills-background");
var soundOn = true;
var animationsOn = localStorage.getItem("animations") !== "off";

applyAnimations(animationsOn);

function toggleSound() {
    const onOrOffText = document.getElementById("sound-toggle").querySelector("strong");
    soundOn = !soundOn;
    if (soundOn) {
        onOrOffText.textContent = "ON";
    } else {
        onOrOffText.textContent = "OFF";
    }
}


function toggleAnimations() {
    const animBtn = document.getElementById("animations-toggle");
    const onOrOffText = animBtn ? animBtn.querySelector("strong") : null;

    animationsOn = !animationsOn;
    localStorage.setItem("animations", animationsOn ? "on" : "off");
    applyAnimations(animationsOn);

    if (onOrOffText) {
        onOrOffText.textContent = animationsOn ? "ON" : "OFF";
    }
}

function applyAnimations(enabled) {
    if (enabled) {
        document.body.classList.remove("no-animations");
    } else {
        document.body.classList.add("no-animations");
    }
}

function applyTheme(isDark) {
    const sublines = document.querySelectorAll(".subline");

    if (isDark) {
        document.body.style.backgroundColor = "#161618";
        document.body.style.color = "white";
        sublines.forEach(function (subline) {
            subline.style.setProperty("color", "rgb(150, 150, 150)", "important");
        });
        cards.forEach(function (card) {
            card.style.backgroundColor = "#2c2c2f";
            card.style.color = "white";
        });
    } else {
        document.body.style.backgroundColor = "#f1ede2";
        document.body.style.color = "black";
        sublines.forEach(function (subline) {
            subline.style.setProperty("color", "rgb(89, 89, 89)", "important");
        });
        cards.forEach(function (card) {
            card.style.backgroundColor = "#FFFCF4";
            card.style.color = "black";
        });
    }
}

applyTheme(localStorage.getItem("darkMode") === "on");

const backgroundToggle = document.querySelector("button");

if (backgroundToggle) {
    const onOrOffText = backgroundToggle.querySelector("strong");

    if (onOrOffText) {
        if (localStorage.getItem("darkMode") === "on") {
            onOrOffText.textContent = "ON";
        } else {
            onOrOffText.textContent = "OFF";
        }
    }

    function darkModeToggle() {
        const isDark = localStorage.getItem("darkMode") === "on";
        if (isDark) {
            applyTheme(false);
            localStorage.setItem("darkMode", "off");
            if (onOrOffText) {
                onOrOffText.textContent = "OFF";
            }
        } else {
            applyTheme(true);
            localStorage.setItem("darkMode", "on");
            if (onOrOffText) {
                onOrOffText.textContent = "ON";
            }
        }
    }

    backgroundToggle.addEventListener("click", darkModeToggle);
}

function playClickSound() {
    if (soundOn) {
        var click = new Audio('click.mp3');
        click.play();
    }
}