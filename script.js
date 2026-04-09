let temp = 21;

const slider = document.getElementById("lightSlider");
const value = document.getElementById("lightValue");
const blindsSlider = document.querySelectorAll(".slider")[1];
const alertBox = document.getElementById("alerts");

function addAlert(message) {
    alertBox.style.color = "#facc15";
    alertBox.textContent = message;
    setTimeout(() => {
        alertBox.textContent = "Aucune alerte";
        alertBox.style.color = "#4ade80";
    }, 3000);
}

function contactService(service) {
    addAlert("📞 Appel : " + service);
}

function extendStay() {
    addAlert("📅 Séjour prolongé");
}

function checkout() {
    addAlert("🚪 Départ demandé");
}

slider.oninput = () => {
    value.textContent = slider.value;
    addAlert("💡 Luminosité : " + slider.value + "%");
};

function toggleLight() {
    const btn = document.getElementById("lightToggle");
    btn.classList.toggle("active");
    const isOn = btn.classList.contains("active");
    btn.textContent = isOn ? "ON" : "OFF";
    addAlert(isOn ? "💡 Lumière allumée" : "🌑 Lumière éteinte");
}

function changeTemp(v) {
    temp += v;
    document.getElementById("tempValue").textContent = temp + "°C";
    document.getElementById("tempDisplay").textContent = temp;
    addAlert("🌡️ Température : " + temp + "°C");
}

function setMode(el) {
    const parent = el.parentElement;
    parent.querySelectorAll(".btn").forEach(btn => btn.classList.remove("active"));
    el.classList.add("active");
    addAlert("Mode : " + el.textContent);
}

document.querySelectorAll(".grid-4 .btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".grid-4 .btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const mode = btn.textContent.trim();

        switch(mode) {
            case "🏠 Accueil":
                temp = 21; slider.value = 70; break;
            case "🌙 Nuit":
                temp = 19; slider.value = 30; break;
            case "🚪 Absence":
                temp = 17; slider.value = 0; break;
            case "⚡ Éco":
                temp = 18; slider.value = 40; break;
        }

        value.textContent = slider.value;
        document.getElementById("tempValue").textContent = temp + "°C";
        document.getElementById("tempDisplay").textContent = temp;

        addAlert("Mode activé : " + mode);
    });
});

document.querySelectorAll(".card h3").forEach(title => {
    if (title.textContent === "Stores") {
        const card = title.closest(".card");
        const buttons = card.querySelectorAll(".btn");

        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                if (btn.textContent === "Ouvrir") {
                    blindsSlider.value = 100;
                    addAlert("🪟 Stores ouverts");
                } else {
                    blindsSlider.value = 0;
                    addAlert("🪟 Stores fermés");
                }
            });
        });
    }
}); 