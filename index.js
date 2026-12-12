if (localStorage.getItem("darkMode") === "on") {
    document.body.style.backgroundColor = "#161618";
    document.body.style.color = "white";

} else {
    document.body.style.backgroundColor = "#f1ede2";
    document.body.style.color = "black";
}

// TODO: FIX DARK MODE ON CARDS 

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
            document.body.style.color = "black";
        } else {
            document.body.style.backgroundColor = "#161618";
            localStorage.setItem("darkMode", "on");
            onOrOffText.textContent = "ON";
            document.body.style.color = "white";
        }
    }

    backgroundToggle.addEventListener('click', darkModeToggle);
}