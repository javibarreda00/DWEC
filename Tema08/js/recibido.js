
console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
const parrafoConsulta = document.querySelector("#consulta");
const cuerpoTabla = document.querySelector("#datos");
const aviso = document.querySelector("#aviso");

// 1. La consulta tal cual, o nada si no hay
parrafoConsulta.textContent = location.search || "(nada)";

//2. Una fila por cada dato
let total = 0;
for (const [campo,valor] of parametros) {
  const fila = document.createElement("tr");

  const celdaCampo = document.createElement("th");
  celdaCampo.scope= "row";
  celdaCampo.textContent = campo;

//textContent: son datos de fuera, nada de innerHTML

const celdaValor = document.createElement("td");
celdaValor.textContent = valor === "" ? "(vacío)" : valor;

fila.append(celdaCampo, celdaValor);
cuerpoTabla.append(fila);
total ++;
}
console.log("Datos recibidios:", total);

// 3.Si no ha llegado nada, se muestra el aviso

if(total === 0) {
  aviso.classList.remove("d-none");
}



