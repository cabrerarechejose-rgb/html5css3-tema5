document.addEventListener("DOMContentLoaded", function () {

    console.log("JS cargado correctamente");

    const nombre = document.getElementById("nombre");
    const errorNombre = document.getElementById("errorNombre");

    const email = document.getElementById("email");
    const errorEmail = document.getElementById("errorEmail");

    const form = document.getElementById("registro");

    const password1 = document.getElementById("password1");
    const password2 = document.getElementById("password2");

    const url = document.getElementById("url");
    const errorUrl = document.getElementById("errorUrl");

    const fechaInicio = document.getElementById("fechaInicio");

    const errorPassword = document.getElementById("errorPassword");
    const errorFecha = document.getElementById("errorFecha");

    const VALID = "imgs/valid.png";
const INVALID = "imgs/invalid.png";

    function validarNombre() {

        const valor = nombre.value.trim();

        if (valor === "") {
            errorNombre.innerHTML = `<img src="${INVALID}" alt="error">`;
            return false;
        }

        errorNombre.innerHTML = `<img src="${VALID}" alt="ok">`;
    return true;
    }

    function validarEmail() {

        const valor = email.value.trim();
        const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (valor === "") {
            errorEmail.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        if (!patron.test(valor)) {
            errorEmail.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        errorEmail.innerHTML = `<img src="${VALID}">`;
        return true;
    }

    function validarPasswords() {

        const p1 = password1.value;
        const p2 = password2.value;

        if (p1.length < 6 || p2.length < 6) {
            errorPassword.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        if (p1 !== p2) {
            errorPassword.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        errorPassword.innerHTML = `<img src="${VALID}">`;
        return true;
    }

    function validarUrl() {

        const valor = url.value.trim();

        if (valor === "") {
            errorUrl.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        const patron = /^https:\/\/[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/;

        if (!patron.test(valor)) {
            errorUrl.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        errorUrl.innerHTML = `<img src="${VALID}">`;
        return true;
    }

    password1.addEventListener("keyup", validarPasswords);
    password2.addEventListener("keyup", validarPasswords);

    function validarFecha() {

        if (!fechaInicio.value) {
        errorFecha.innerHTML = `<img src="${INVALID}">`;
        return false;
    }

        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const fecha = new Date(fechaInicio.value);

        if (fecha < hoy) {
            errorFecha.innerHTML = `<img src="${INVALID}">`;
            return false;
        }

        errorFecha.innerHTML = `<img src="${VALID}">`;
        return true;
    }
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombreOk = validarNombre();
        const emailOk = validarEmail();
        const passOk = validarPasswords();
        const urlOk = validarUrl();
        const fechaOk = validarFecha();

        if (passOk && fechaOk && emailOk && nombreOk && urlOk) {
            alert("Formulario correcto");
        } else {
            alert("!ERROR! Revisa los errores del formulario");
        }

    });

});