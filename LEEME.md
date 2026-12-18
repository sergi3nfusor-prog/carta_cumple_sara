# Jardín de Sara · Edición del puente

## Abrir el regalo

Abre web/index.html en un navegador. Es un único archivo con el motor y los recursos integrados. En móvil conviene abrir la dirección web desde el navegador, ya que algunos visores de adjuntos bloquean JavaScript.

Pulsa «Entrar al jardín». La guía atraviesa el túnel y toma el ramal del puente. Usa «Pausar paseo» para explorar y «Ir al regalo» para retomar el camino. Con movimiento reducido, el paseo empieza en pausa.

En el móvil, mueve el pulgar izquierdo para caminar y el derecho para mirar. En escritorio, usa WASD, ratón y Espacio. F alterna la guía, M controla el sonido durante el paseo y Esc libera el cursor.

Al llegar, espera a que la cámara termine de colocarse. Pulsa «Abrir mi regalo». En horizontal, «Ampliar» acerca el texto en pantallas de poca altura. Con «Seguir en el jardín» puedes cruzar el puente y luego volver con «Ver felicitación». La página guarda el progreso en la sesión de la pestaña. Al recargar, pulsa «Entrar al jardín» para reanudar y habilitar el audio. «Repetir desde el inicio» borra ese progreso.

## Reconstruir

Desde la carpeta que contiene este archivo, con Node.js 22, ejecuta

    node fuentes/build.cjs

El generador escribe web/index.html. Mantén intacto el HTML de originales, ya que el generador identifica fragmentos del jardín para integrar los módulos. No requiere npm. Para probar el sitio por HTTP con Python 3 ejecuta

    python -m http.server 8080 --bind 127.0.0.1 --directory web

Abre http://127.0.0.1:8080/ y detén el servidor con Ctrl+C.

## Publicar en GitHub Pages

1. En un repositorio dedicado, sube únicamente el contenido de web/ a la raíz de la rama main. El archivo debe llamarse index.html.
2. En Settings → Pages selecciona Deploy from a branch, main y / (root). Guarda los cambios.
3. Cuando GitHub muestre la URL, ábrela en una pestaña nueva desde el móvil y prueba el sonido, la apertura y el regreso. Comparte esa dirección.
4. Para actualizar, sustituye index.html con la compilación nueva. El sitio seguirá accesible mientras el repositorio y Pages continúen habilitados.

No publiques la carpeta completa. Las fuentes, referencias y capturas son para desarrollo. No se ha desplegado esta entrega.

## Archivos

- fuentes/party.js controla la navegación, el estado y la cámara. flowers.js incluye el paisaje y los cometas. model.js y friends.js definen los pingüinos. box.js, show.js y audio.js forman la celebración. compat.js gestiona el rendimiento y la alternativa sin WebGL.
- fuentes/panel.txt contiene la única copia de la felicitación. El lienzo de la tarjeta se imprime desde ese contenido. style.txt define los controles.
- originales/ conserva los dos archivos recibidos y los componentes extraídos de la tarjeta.
- referencia/ conserva los encargos y las capturas anteriores. Los documentos de esa carpeta describen la versión anterior.
- INFORME.md detalla el diagnóstico y las pruebas. Abre Galeria.html para ver las evidencias sin conexión.
