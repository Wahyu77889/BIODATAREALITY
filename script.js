function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        result.textContent = "Semua bagian harus diisi!";
        result.style.color = "red";
        return;
    }

    result.textContent = "Pesan berhasil dikirim!";
    result.style.color = "green";
    document.getElementById("contactForm").reset();
});
