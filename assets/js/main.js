// ===== Popup Contact Form =====
document.addEventListener("DOMContentLoaded", function () {
    const popup = document.querySelector(".popup-overlay");
    const openBtn = document.querySelectorAll(".open-contact");
    const closeBtn = document.querySelector(".popup-close");

    // Open popup
    openBtn.forEach(btn => {
        btn.addEventListener("click", () => {
            popup.classList.add("active");
            document.body.style.overflow = "hidden"; // Prevent scrolling
        });
    });

    // Close popup
    closeBtn.addEventListener("click", () => {
        popup.classList.remove("active");
        document.body.style.overflow = "auto";
    });

    // Close on overlay click
    popup.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.classList.remove("active");
            document.body.style.overflow = "auto";
        }
    });
});
