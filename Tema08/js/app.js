/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

//Adicción de referencias al DOM (se buscan una sola vez) ----

const form = document.querySelector("#inscripcion");
const campoEmail = document.querySelector("#email");
const campoEmail2 = document.querySelector("#email2");
const campoComentarios = document.querySelector("#comentarios");
const campoNivel = document.querySelector("#nivel");
const campoNombre = document.querySelector("#nombre"); 
const textoContador = document.querySelector("#contador");
const textoNivel = document.querySelector("#valorNivel");
const botonResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const listaResumen = document.querySelector("#resumen");





// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
    //El error es de todo el grupo: e quita a todos los radio con el mismo name
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
    radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Esribe tu correo electrónico.",
  email2: "Repite el correo electrónico.",
  cp: "Escribe tu código postal",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modadlidad.",
  taller: "Elige un taller para la tarde.",
  condiciones: "Tienes que aceptar las condiciones para completar la inscripción."

};
//Se devuelve el texto del error según que regla de validación falla
function mensajeDe(campo) {
 const v = campo.validity;
//Los radio y el email2 se identifican así porque el email2 no tiene name
 if (v.valueMissing) {
  return OBLIGATORIOS[campo.name || campo.id];
}
if (v.typeMismatch) {
  return "Escribe un correo válido, por ejemplo nombre@gmail.es.";
}
if (v.tooShort) {
  return `Escribe al menos ${campo.minLength} caracteres.`;
}
if(v.patternMismatch || v.rangeUnderflow || v.rangeOverflow) {
  return campo.title;
}
if (v.customError) {
  return campo.validationMessage;
}
return "Revisa este campo.";
}

//Comprobar que los dos correos coinciden

function comprobarCorreos() {
  if (campoEmail2.value !== "" && campoEmail2.value !== campoEmail.value) {
    campoEmail2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    campoEmail2.setCustomValidity("");
  }
}
function comprobarNombre() {                                  // ← NUEVA
  const palabras = campoNombre.value.trim().split(/\s+/);
  if (campoNombre.value.trim() !== "" && palabras.length < 2) {
    campoNombre.setCustomValidity("Escribe al menos dos palabras: nombre y apellido.");
  } else {
    campoNombre.setCustomValidity("");
  }
}

// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
 e.preventDefault();
 console.log("submit:empiezo a validar");

 comprobarCorreos();
 comprobarNombre();
 // Dentro de una flecha, this NO es el formulario: uso e.target
  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      console.log("Error en:", campo.id, "→", mensajeDe(campo));
      if (primerError === null) {
        primerError = campo;                                 // me apunto solo el primero
      }
    }
  });

  if (primerError !== null) {
    primerError.focus();                                     // el foco va al primero que falla
    return;                                                  // no sigo: no se envía
  }

  console.log("Todo correcto: envío el formulario");
  e.target.submit();                                         // envío de verdad (no vuelve a lanzar "submit")
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

//Contador de caracteres en textarea
campoComentarios.addEventListener("input", () => {
  textoContador.textContent = campoComentarios.value.length;
});

//Valor del range en su <output>
campoNivel.addEventListener("input", () => {
  textoNivel.textContent = campoNivel.value;
});

//Los dos correos: al escribir en cualquiera de edllos se recomprueba y se refresca el error del segundo
[campoEmail, campoEmail2].forEach((campo) => {
  campo.addEventListener("input", () => {
    comprobarCorreos();
    if(campoEmail2.checkValidity()) {
      quitarError(campoEmail2);
    }
  });
});
campoNombre.addEventListener("input", () => {                 // ← NUEVO
  comprobarNombre();
  if (campoNombre.checkValidity()) {
    quitarError(campoNombre);
  }
});

//El error desaparece en cuanto el campo se corrige
//input salta también en radio, checkbox y select en los navegadaores actuales.
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

//Reset: quita errores y vuelve a poner contador y nivel
form.addEventListener("reset", () => {
  console.log("reset:limpio errores");
  form.querySelectorAll("input, select, textarea").forEach((campo) => {
    quitarError(campo);
  });
  campoEmail2.setCustomValidity("");
  campoNombre.setCustomValidity("");                          // ← NUEVA
  textoContador.textContent= "0";
  campoEmail2.setCustomValidity("");
  textoContador.textContent= "0";
  textoNivel.textContent= "5";
  listaResumen.textContent= "";
  avisoResumen.textContent = "";
});

//Resumen con FormData

botonResumen.addEventListener("click" , () => {
  const datos = new FormData(form);
  listaResumen.textContent = "";
  let total= 0;

  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between gap-3";
    const nombre = document.createElement("strong");
    nombre.textContent = campo;
    const contenido = document.createElement("span");
    contenido.textContent = valor === "" ? "(vacío)" : valor;
    li.append(nombre,contenido);
    listaResumen.append(li);
    total++;
  }
  avisoResumen.textContent =
    `${total} datos. «Repite el correo» no sale porque no tiene name, ` +
    "y las condiciones solo salen si están marcadas.";
  console.log("Resumen:", total, "datos");
});