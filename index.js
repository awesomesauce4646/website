if (localStorage.getItem("darkMode") === "on") {
    document.body.style.backgroundColor = "#161618";
} else {
    document.body.style.backgroundColor = "#f1ede2";
}

const backgroundToggle = document.querySelector('button');

if (backgroundToggle) {
    const onOrOffText = backgroundToggle.querySelector('strong');

    if (localStorage.getItem("darkMode") === "on") {
        onOrOffText.textContent = "ON";
    } else {
        onOrOffText.textContent = "OFF";
    }

    function darkModeToggle() {

        const isDark = localStorage.getItem("darkMode") === "on";
        if (isDark) {
            document.body.style.backgroundColor = "#f1ede2";
            localStorage.setItem("darkMode", "off");
            onOrOffText.textContent = "OFF";
        } else {
            document.body.style.backgroundColor = "#161618";
            localStorage.setItem("darkMode", "on");
            onOrOffText.textContent = "ON";
        }
    }

    backgroundToggle.addEventListener('click', darkModeToggle);
}