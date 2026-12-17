# Tarea 10 · Cafetería con patrones

**Autor:** Javier Barreda Zurera · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27


En esta carpeta está mi cafetería con la carta de las bebidas disponibles, un pedido con su total y el registro de avisos por cada interacción con la carta de bebidas.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Aqui se ve mi cafetería, la cafetería de Javier, y en la consola el error que sale al crearBebida("cafe). Aunque la función existe en bebidas.js, al cargar el código, declara cada archivo dentro de él y no pasa al ámbito global, y como la consola trabaja en el ámbito global, no lo encuentra.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

La captura muestra la carta con el Especial Javier, con el pedido de la bebida especial con el extra de caramelo. La bebida cuesta 1,60 porque por cada letra de mi nombre suma 0,10, así 0,60 por las 6 letras de mi nombre.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Esta captura es después de quitar una bebida con su x. Al quitarla, el pedido avisa a todos los que se habían suscrito y cada uno hace su parte, como pintarPedido que pinta la lista y el total pintarContador, cambia el número de bebidas, anotar añade un nuevo registro con la hora, y firmar con mi firma de  "Te atiende Javier" con el contador de bebidas pedidas. Todo se actualiza solo porque quitar llama a notificar.
## Uso de IA

No he usado la IA, el readme está hecho completamente a mano.
