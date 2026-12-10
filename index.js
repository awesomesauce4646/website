const backgroundToggle = document.querySelector('button');

if (localStorage.getItem("darkMode") === "on") {
    document.body.style.backgroundColor = "#161618";
} else {
    document.body.style.backgroundColor = "#f1ede2";
}

function darkModeToggle() {

    const isDark = localStorage.getItem("darkMode") === "on";
    if (isDark) {
        document.body.style.backgroundColor = "#f1ede2";
        localStorage.setItem("darkMode", "off");
    } else {
        document.body.style.backgroundColor = "#161618";
        localStorage.setItem("darkMode", "on");
    }
}

backgroundToggle.addEventListener('click', darkModeToggle);

