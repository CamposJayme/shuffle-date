const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const overlay = document.getElementById("modalOverlay");

function openModal() {
    overlay.classList.add("active");
}

function closeModal() {
    overlay.classList.remove("active");
}

openBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);

// Fechar clicando fora da modal
overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
    closeModal();
    }
});

// Fechar com ESC
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
    closeModal();
    }
});