
const clothes = [];

for (let i = 1; i <= 12; i++) {
  const button = document.createElement("button");

  button.type = "button";
  button.style.backgroundImage =
    `url('clothes/${i}.png')`;

  button.addEventListener("click", () => {
    selectedClothes = i;

    document.querySelectorAll(
      ".clothing-grid button"
    ).forEach(btn => {
      btn.classList.remove("selected");
    });

    button.classList.add("selected");

    showToast("Outfit " + i + " selected");
  });

  grid.appendChild(button);
}

function showToast(message) {
  let toast = document.querySelector(".selection-toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "selection-toast";
    document.getElementById("vault").appendChild(toast);
  }

  toast.textContent = message;
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}
