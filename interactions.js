const nombreMaria = document.querySelector('.hero-introduction h1')
const rol = document.querySelector('.hero-introduction p')

const nombre = nombreMaria.textContent.trim();
const roles = [
    "Desarrolladora Web",
    "Ciberseguridad",
    "Seguridad en aplicaciones web",
    "Desarrollo Frontend"
]

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    rol.textContent = roles[0];
}else{
    iniciar();
};

function iniciar() {
    nombreMaria.style.minHeight = nombreMaria.offsetHeight + "px";
    rol.style.minHeight = rol.offsetHeight + "px";

    nombreMaria.setAttribute("aria-label", nombre);

    nombreMaria.textContent = "";
    rol.textContent = "";
    escribirNombre();
}

function escribirNombre(i = 0){
    nombreMaria.classList.add("escribiendo");

    if (i < nombre.length) {
        nombreMaria.textContent += nombre[i];
        setTimeout(() => escribirNombre(i + 1), 100);
    }else {
        nombreMaria.classList.remove("escribiendo");
        rotarRoles();
    }
}

let rolIndex = 0;
let charIndex = 0;
let borrando = false;

function rotarRoles() {
  rol.classList.add("escribiendo");
  const rolActual = roles[rolIndex];

  if (!borrando) {
    charIndex++;
    rol.textContent = rolActual.slice(0, charIndex);

    if (charIndex === rolActual.length) {
      borrando = true;
      return setTimeout(rotarRoles, 1500);
    }
  } else {
    charIndex--;
    rol.textContent = rolActual.slice(0, charIndex);

    if (charIndex === 0) {
      borrando = false;
      rolIndex = (rolIndex + 1) % roles.length;
    }
  }

  setTimeout(rotarRoles, borrando ? 50 : 90);
}