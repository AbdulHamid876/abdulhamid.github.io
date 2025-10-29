// Toggle menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("hidden");
  navLinks.classList.toggle("flex");
  navLinks.classList.toggle("flex-col");
  navLinks.classList.toggle("absolute");
  navLinks.classList.toggle("top-16");
  navLinks.classList.toggle("left-0");
  navLinks.classList.toggle("bg-gray-900");
  navLinks.classList.toggle("w-full");
  navLinks.classList.toggle("text-center");
  navLinks.classList.toggle("py-4");
});

// Simulasi kirim form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "Terima kasih, pesan Anda telah dikirim!";
  formStatus.classList.add("text-yellow-300", "font-semibold");
  contactForm.reset();
});