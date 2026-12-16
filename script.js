// Contact form practice: prevent page reload and show a message.
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const userName = document.getElementById("name").value;
    document.getElementById("formMessage").textContent =
      "Thank you, " + userName + "! Your message is ready (demo only).";
    contactForm.reset();
  });
}
