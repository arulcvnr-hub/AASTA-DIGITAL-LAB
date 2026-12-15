// AASTA Digital Labs - edit these two values before publishing.
const AASTA_CONFIG = {
  contactEmail: "chinnathambiarul2@gmail.com",
  whatsappNumber: "8270987336" // Country code + number, digits only. Example: 919876543210
};

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contact-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name")?.toString().trim();
  const business = form.get("business")?.toString().trim() || "Not provided";
  const service = form.get("service")?.toString().trim();
  const message = form.get("message")?.toString().trim() || "No additional details";
  const subject = encodeURIComponent(`AASTA website enquiry - ${service}`);
  const body = encodeURIComponent(
    `Name: ${name}\nBusiness: ${business}\nService: ${service}\nProject details: ${message}`
  );

  if (AASTA_CONFIG.contactEmail.includes("YOUR_EMAIL")) {
    document.getElementById("form-note").textContent =
      "Setup required: replace YOUR_EMAIL@example.com in script.js with your real business email, then test the form.";
    return;
  }
  window.location.href = `mailto:${AASTA_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
});


// Add a floating WhatsApp contact button after you enter your real number above.
if (!AASTA_CONFIG.whatsappNumber.includes("X")) {
  const wa = document.createElement("a");
  wa.className = "whatsapp-float";
  wa.href = `https://wa.me/${AASTA_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello AASTA Digital Labs, I would like to know about your services.")}`;
  wa.target = "_blank";
  wa.rel = "noopener";
  wa.setAttribute("aria-label", "Chat with AASTA Digital Labs on WhatsApp");
  wa.textContent = "WhatsApp ↗";
  document.body.appendChild(wa);
}
