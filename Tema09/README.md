# Tarea 9 · Laboratorio de eventos

**Autor:** Javier Barreda Zurera · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27



Esta carpeta contiene el Laboratorio de eventos correspondiente del tema 9: una página con seis cards (eventos, teclado, captura y burbujeo, delegación, expresiones regulares y cookies). Todo el JavaScript está en js/app.js. Para probarla, abro la carpeta en VS Code, pulso Go Live y dejo la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Nada más cargar se ve mi nombre en la navbar y las seis cards. El ejercicio 6 dice "vacío" en el document.cookie porque aún no hay preferencias de cookies definidos.
### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con .onclick sale una sola línea porque es una única propiedad: la segunda asignación sustituye a la primera. Con addEventListener salen dos, porque los manejadores se acumulan en una lista. En el teclado, e.key cambia con Mayús («a» / «A») y e.code no («KeyA»); en la casilla de cifras, preventDefault() cancela la tecla y se muestra el aviso.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar en «interior» con la captura activada, el orden es: captura en exterior, medio e interior, y luego burbujeo en interior, medio y exterior. e.target siempre es «interior» (donde se hizo el clic) y e.currentTarget cambia: es la caja cuyo manejador se ejecuta. Con «Parar en medio», el burbujeo termina en «medio» y «exterior» no se entera. Las ideas nuevas se tachan sin haberles puesto ningún manejador, porque el clic burbujea hasta la lista.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Hay campos correctos e incorrectos como por ejemplo, una matrícula con vocal que falla y el texto con los tres teléfonos ocultados. ^ y $ obligan a que la expresión cubra el texto entero. Sin la g, match() solo devuelve la primera coincidencia y replace() solo oculta el primer teléfono.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Tras guardar mi nombre con el tema oscuro y recargar, la página sigue en oscuro y muestra un saludo. En document.cookie están nombre y tema, con el valor codificado (encodeURIComponent). Duran 30 días (max-age), valen para todo el sitio (path=/) y llevan SameSite=Lax. Para borrarlas se reescriben vacías con max-age=0.

## Reflexión

El burbujeo hace posible la delegación: como el clic sube del li a la lista, un único manejador en la ul se entera de todos los clics y, con e.target.closest("li"), sabe cuál fue. Gano menos código y menos manejadores, y las ideas nuevas funcionan sin engancharles nada. Comprobar un formato con una expresión regular en el navegador no basta, porque el usuario puede modificar el JavaScript o enviar los datos sin pasar por la página; la validación debe repetirse en el servidor. Además, un formato válido no garantiza que el dato exista. En una cookie guardaría preferencias poco sensibles, como el tema o el nombre; nunca contraseñas, datos bancarios ni datos personales delicados, porque viajan al servidor en cada petición y se pueden leer y modificar desde el navegador.


## Uso de IA

He usado Anthropic Claude para obtener un Readme más competente y definir correctamente lo que me pedía cada apartado, y he necesitado la IA para un entendimiento completo del ejercicio 5 y 6, ya que no sabía como moverme bien, aparte de correciones de pequeños errores en el resto de ejercicios que la IA me ha ayudado a corregir.