/*
  Tarea 9 · DWEC · [Tu nombre y apellidos]
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "primer manejador de eventos");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "segundo manejador de eventos");

const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador de eventos"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador de eventos"));

const btnUnaVez = document.querySelector("#btnUnaVez");
btnUnaVez.addEventListener("click", (e) => {
console.log("Ejercicio 1 · target:", e.target, "| currentTarget:", e.currentTarget);
anotar1("once", "solo responde al primer click");
e.currentTarget.textContent = "Ya no responde";
}, { once: true });


// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
  console.log("Ejercicio 1 · registro vaciado");
}

document.querySelector("#limpiar1").addEventListener("click", () => limpiarRegistro1());


// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const etiquetaMayus = document.querySelector("#mayus");
const etiquetaCtrl = document.querySelector("#ctrl");
const etiquetaAlt = document.querySelector("#alt");
const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");
const soloLetras = document.querySelector("#soloLetras");
const avisoLetras = document.querySelector("#avisoLetras");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key === " " ? "(espacio)" : e.key;
  codigo.textContent = e.code;
  marcar(etiquetaMayus, e.getModifierState("CapsLock"));
  marcar(etiquetaCtrl, e.ctrlKey);
  marcar(etiquetaAlt, e.altKey);
  console.log(`Ejercicio 2 · key: ${e.key} · code: ${e.code}`);
});

soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = "0123456789".includes(e.key);
  if (esCaracter && !esCifra && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · tecla cancelada: ${e.key}`);
   } else {
    aviso2.textContent = "";
   }
});



document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    ultimoEvento = null;
    teclas.value = "";
    tecla.textContent = "_";
    codigo.textContent = "_";
    marcar(etiquetaMayus, false);
    marcar(etiquetaCtrl, false);
    marcar(etiquetaAlt, false);
    console.log("Ejercicio 2 · Esc: registros y teclas limpiados");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

caja.addEventListener("click", (e) => {
  anotar3(e, "burbujeo");
  if (pararEnMedio.checked && e.currentTarget.id === "medio") {
    e.stopPropagation();
    registro3.lastElementChild.append(" -> stopPropagation()");
    console.log("Ejercicio 3 · propagación detenida en medio");
  }
});

});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");
const formIdea = document.querySelector("#formIdea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}


function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;
  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.classList.add("btn-close");
  cerrar.setAttribute("aria-label", "Borrar");
  li.append(span, cerrar);
  ideas.append(li);
  console.log(`Ejercicio 4 · idea creada: ${texto}`);
}

formIdea.addEventListener("submit", (e) => {
  e.preventDefault();
  const  texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 · idea vacia, no se añade");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

ideas.addEventListener("input", () => idea.classList.remove("is-invalid"));

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }
  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Ejercicio 4 · idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-bg-light");
    console.log("Ejercicio 4 · idea tachada")
  }
  actualizarTotal();
});




actualizarTotal();

 


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp:  /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPQRSTVWXYZ]{3}$/i,
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
  };

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");

comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  if (regla === undefined) {
    return;
  }
  patron.textContent = String(regla);
  if(campo.value.trim() === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }
  const valido = regla.test(campo.value);
  campo.classList.toggle("is-valid", valido);
  campo.classList.toggle("is-invalid", !valido);
  console.log(`Ejercicio 5 · ${campo.id}: ${campo.value} → ${valido ? "válido" : "no válido"}`);
});

const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");

document.querySelector("#ocultar").addEventListener("click", () => {
  const telefonos = /[6789][0-9]{8}/g;
  const texto = texto5.value;
  const encontrados = texto.match(telefonos);
  const total = encontrados === null ? 0 : encontrados.length;

  resultado5.textContent = texto.replace(telefonos, "*********");
  aviso5.textContent = `Telefonos ocultados: ${total}.`;
  console.log(`Ejercicio 5 · telefonos ocultados: ${total}`);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");
const saludo = document.querySelector("#saludo");
const verCookies = document.querySelector("#verCookies");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
const trozo = document.cookie.split("; ").find((c) => c.startsWith(`${nombre}=`));
if (trozo === undefined) {
  return null;
}
return decodeURIComponent(trozo.slice(nombre.length +1));
}

// TODO: vuelve a escribir la cookie vacía, con max-age=0 y el mismo path=/.
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;

}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}


function mostrarPreferencias() {
const nombre = leerCookie("nombre");
const tema = leerCookie("tema");

aplicarTema(tema);
document.querySelector(tema === "oscuro" ? "#temaOscuro" : "#temaClaro").checked = true;
nombre6.value = nombre === null ? "" : nombre;

if (nombre === null) {
  saludo.textContent = "No hay preferencias guardadas.";
} else {
  saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
}
verCookies.textContent = document.cookie === "" ? "(vacío)" : document.cookie;
console.log(`Ejercicio 6 · nombre: ${nombre} · tema: ${tema}`);
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Ejercicio 6 · nombre vacio, no se guardan preferencias");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  console.log("Ejercicio 6 · cookies guardadas");
  mostrarPreferencias();
});


nombre6.addEventListener("input", () => nombre6.classList.remove("is-invalid"));

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  console.log("Ejercicio 6 · cookies borradas");
  mostrarPreferencias();
});

mostrarPreferencias();
