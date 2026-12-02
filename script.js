const btnHamburguesa = document.getElementById("btn-hamburguesa");
const enlacesMenu = document.getElementById("enlaces-menu");
const botonesMenu = document.querySelectorAll(".btn-menu");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");
const btnCerrar = document.getElementById("cerrar-modal");
const formContacto = document.getElementById("form-contacto");

// Abrir o cerrar menú hamburguesa en celular
btnHamburguesa.addEventListener("click", () => {
  enlacesMenu.classList.toggle("activo");
});

// Abrir popup y cerrar el menú desplegable
botonesMenu.forEach((boton) => {
  boton.addEventListener("click", () => {
    enlacesMenu.classList.remove("activo"); // Cierra el menú en móvil
    modalTitulo.textContent = boton.dataset.titulo;
    modalTexto.textContent = boton.dataset.texto;

    if (boton.dataset.tipo === "contacto") {
      formContacto.classList.remove("oculto");
    } else {
      formContacto.classList.add("oculto");
    }

    modal.classList.remove("oculto");
  });
});

// Manejar el envío del formulario
formContacto.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = document.getElementById("nombre").value;

  alert(`¡Gracias, ${nombre}! Tu mensaje ha sido enviado.`);
  formContacto.reset();
  modal.classList.add("oculto");
});

// Cerrar popup con la "X"
btnCerrar.addEventListener("click", () => {
  modal.classList.add("oculto");
});

// Cerrar popup al hacer clic fuera
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    modal.classList.add("oculto");
  }
});
// Cerrar popup al presionar la tecla Escape
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !modal.classList.contains("oculto")) {
    modal.classList.add("oculto");
  }
});


