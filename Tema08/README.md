Tarea 8 · Formulario de inscripción

Autor: Javier Barreda Zurera · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene el formulario de inscripción a las «Jornadas de Desarrollo Web 2026» (index.html y js/app.js) y la página recibido.html con su js/recibido.js, que enseña los datos que llegan por GET. Para probarlo, abre la carpeta en VS Code, pulsa Go Live y usa el formulario con la consola abierta (F12).

Capturas
a) La página recién cargada
<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Se ve mi nombre en la navbar y el formulario completo, con sus dos fieldset («Tus datos» y «Tu inscripción») y la tarjeta del resumen en la segunda columna.

b) Ejercicio 2: el mensaje del navegador
<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Con el formulario sin novalidate, al pulsar «Enviar inscripción» con un campo obligatorio vacío el navegador muestra su propio aviso junto a ese campo. Al quitar un required desde F12 y enviar el campo vacío, el navegador deja pasar el formulario con ese dato en blanco. Eso demuestra que la validación del cliente se puede saltar, y por eso el servidor tiene que validar siempre.

c) Ejercicio 3: lo que llega por GET
<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

La barra de direcciones muestra recibido.html?nombre=...&email=..., es decir, los datos viajan en la URL como pares name=valor. «Repite el correo» no llega porque email2 no tiene name, y solo se envían los campos que lo tienen. Una contraseña nunca iría por GET porque quedaría visible en la URL, en el historial del navegador y en los registros del servidor.

d) Ejercicio 4: los errores, junto a cada campo
<img src="capturas/d-ej4-errores.png" alt="Los errores debajo de cada campo" width="600">

Con novalidate y mi JavaScript, cada error aparece bajo su campo en rojo: campo obligatorio vacío (valueMissing), correo mal escrito (typeMismatch), nombre demasiado corto (tooShort) y teléfono que no cumple el pattern (patternMismatch). El texto sale de mensajeDe(), que mira campo.validity y devuelve el mensaje que toca.

e) Ejercicios 5 y 6: eventos y resumen
<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

El contador de caracteres y el valor del nivel se actualizan en directo con el evento input. Los dos correos distintos muestran «Los dos correos no coinciden.», puesto con setCustomValidity. A la derecha, el resumen creado con new FormData(form) lista los datos que se enviarían.

Reflexión

Validar con JavaScript me permite controlar el mensaje de cada error, mostrarlo junto a su campo y dar el foco al primero que falla, en lugar de depender de las burbujas del navegador, que cambian según el navegador y no se pueden personalizar. También puedo añadir reglas propias, como comparar los dos correos con setCustomValidity. Aun así, ni la validación del navegador ni la de JavaScript bastan: ambas se ejecutan en el cliente y se pueden saltar, por ejemplo quitando required desde F12 o enviando la petición a mano. Por eso el servidor tiene que volver a validar siempre los datos que recibe. Respecto a this: en una función flecha no es el formulario, porque hereda el de fuera (window). Por eso en el manejador del submit uso e.target o la constante form.

Fuentes
Validación de formularios, MDN
Validación de restricciones, MDN
FormData, MDN
URLSearchParams, MDN
Funciones flecha, MDN
Formularios y validación, Bootstrap 5.3
Uso de IA

He usado Claude (Anthropic) para estudiar la tarea: me explicó los conceptos, me ayudó a depurar errores de la consola (por ejemplo, un closest(".mb-3") que devolvía null por un div mal cerrado en mi HTML) y me ayudó a redactar este README.