document.addEventListener("DOMContentLoaded", () => {

  const validNames = ["alex", "juan", "ana", "pedro"];

  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");

  const VALID_ICON = "imgs-curso/valid.png";
  const INVALID_ICON = "imgs-curso/invalid.png";

  function setIcon(input, isValid) {
    const icon = input.parentElement.querySelector(".icon-state");

    if (!icon) return;

    if (input.value.trim() === "") {
      icon.style.backgroundImage = "none";
      return;
    }

    icon.style.backgroundImage = isValid
      ? `url('${VALID_ICON}')`
      : `url('${INVALID_ICON}')`;
  }

  function validateNombre() {
    const value = nombre.value.trim().toLowerCase();
    const isValid = validNames.includes(value);

    setIcon(nombre, isValid);
    nombre.setCustomValidity(isValid ? "" : "Usuario no válido");

    return isValid;
  }

  function validateEmail() {
    const value = email.value.trim();
    const isValid = value.endsWith(".es");

    setIcon(email, isValid);
    email.setCustomValidity(isValid ? "" : "Debe acabar en .es");

    return isValid;
  }

  nombre.addEventListener("input", validateNombre);
  email.addEventListener("input", validateEmail);

  document.getElementById("contactar").addEventListener("submit", (e) => {
    const ok1 = validateNombre();
    const ok2 = validateEmail();

    if (!ok1 || !ok2) {
      e.preventDefault();
    }
  });

});