const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");

const updateProjectCards = (filter) => {
  projectCards.forEach((card) => {
    const matchesFilter = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("d-none", !matchesFilter);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    updateProjectCards(filter);
  });
});

document.querySelectorAll(".navbar-collapse .nav-link, .navbar-collapse .dropdown-item, .nav-quote").forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.querySelector(".navbar-collapse.show");
    if (nav && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});

const quoteForm = document.querySelector(".quote-card");

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const whatsappNumber = "916381806635";
    const button = quoteForm.querySelector("button[type='submit']");
    const originalText = button.textContent;
    const formData = new FormData(quoteForm);
    const getValue = (name) => formData.get(name)?.toString().trim() || "Not provided";
    const service = getValue("service") === "Select Service" ? "Not selected" : getValue("service");
    const message = [
      "New quote request from KR Enterprises website",
      "",
      `Name: ${getValue("name")}`,
      `Phone: ${getValue("phone")}`,
      `Email: ${getValue("email")}`,
      `Location: ${getValue("location")}`,
      `Service: ${service}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    button.textContent = "Opening WhatsApp";
    button.disabled = true;
    window.open(whatsappUrl, "_blank", "noopener");

    window.setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      quoteForm.reset();
    }, 1000);
  });
}
