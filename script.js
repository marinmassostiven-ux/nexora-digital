// CONFIGURA AQUÍ LOS CANALES OFICIALES DE NEXORA DIGITAL.
// Pide autorización a la titular del número antes de publicarlo.
const CONTACT = {
  whatsapp: "", // Ejemplo Colombia: 573001234567 (sin +, espacios ni guiones)
  instagram: "", // Ejemplo: https://www.instagram.com/tu_usuario/
  email: "" // Correo de contacto, si ya tienen uno
};

const whatsappLink = document.getElementById("whatsappLink");
const instagramLink = document.getElementById("instagramLink");
const emailLink = document.getElementById("emailLink");

function configureLink(element, url, message) {
  if (url) {
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  } else {
    element.href = "#contacto";
    element.addEventListener("click", event => {
      event.preventDefault();
      alert(message);
    });
  }
}

configureLink(
  whatsappLink,
  CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hola, vi la página de Nexora Digital y quisiera información sobre sus servicios.")}` : "",
  "WhatsApp aún no está configurado. Añade el número autorizado en script.js."
);
configureLink(
  instagramLink,
  CONTACT.instagram,
  "Instagram aún no está configurado. Añade el enlace del perfil de Nexora Digital en script.js."
);
configureLink(
  emailLink,
  CONTACT.email ? `mailto:${CONTACT.email}?subject=${encodeURIComponent("Consulta sobre servicios de Nexora Digital")}` : "",
  "El correo aún no está configurado. Añade un correo de contacto en script.js."
);

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
