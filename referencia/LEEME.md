# Proyecto Sara | Guía del paquete

Este paquete conserva la versión que Sara podrá recorrer y las instrucciones para la siguiente revisión. Las ocho mejoras de PROMPT.md están pendientes. Las imágenes muestran el estado anterior a esas mejoras.

## Para revisar el regalo

Descomprime el ZIP completo y abre web/index.html en un navegador moderno con WebGL. Pulsa «Entrar al jardín» para habilitar el sonido y el paseo. Puedes pausar la guía y caminar libremente. Al llegar, pulsa «Abrir mi regalo». «Seguir en el jardín» permite continuar sin cerrar la caja.

## Para encargar los cambios

Entrega el ZIP completo junto con PROMPT.md a quien vaya a desarrollarlos. El prompt incluye el contexto, el mensaje definitivo, las ocho correcciones, los controles, la música y las pruebas de aceptación. El primer paso es comparar las dos experiencias originales.

| Ruta | Contenido |
| --- | --- |
| PROMPT.md | Encargo completo en español, listo para copiar. |
| web/index.html | Copia exacta del último Sara.html. Contiene el jardín y la caja personalizada. |
| originales/Night Garden Path (Copy) (1).html | Jardín original intacto. Carga bibliotecas externas. |
| originales/Signable E-Card (Copy) (1).zip | Tarjeta original intacta. Aún falta integrarla en la web. |
| originales/tarjeta/ | index.html y app.js extraídos del ZIP de la tarjeta para su análisis. |
| fuentes/build.cjs | Generador de la página actual a partir del jardín original. |
| fuentes/party.js | Tulipanes, pingüinos, caja, cámara, animaciones, audio y estado. |
| fuentes/panel.txt y fuentes/style.txt | Marcado y estilos insertados en el HTML. |
| fuentes/lib/ | Three.js y complementos usados por la versión actual. |
| capturas/ | Entrada, sorpresa en móvil, escritorio y regreso al camino en Chrome simulado. |
| SHA256.txt | Huellas de los archivos del paquete, salvo el propio listado. |

## Para reconstruir

Con Node.js 22, desde la carpeta que contiene esta guía, ejecuta el siguiente comando. No requiere instalar paquetes adicionales.

    node fuentes/build.cjs

El proceso regenera web/index.html. Guarda cualquier cambio manual de esa página antes de hacerlo. Edita las fuentes para conservar cambios futuros. El generador depende de fragmentos de texto del jardín original. Si se cambia el original, revisa las sustituciones del generador.

Para probar por HTTP con Python 3 instalado, ejecuta desde la misma carpeta

    python -m http.server 8080 --bind 127.0.0.1 --directory web

Abre http://127.0.0.1:8080/ en el mismo equipo. Detén el servidor con Ctrl+C.

## Para publicar después de la revisión

La versión actual no está publicada. En un repositorio dedicado, coloca solo el contenido de web/ en la raíz de la rama que uses para GitHub Pages. El archivo index.html debe quedar en esa raíz. Conserva los originales, las capturas, las fuentes de trabajo y el prompt fuera de la carpeta pública. Prueba el enlace de Pages desde otro dispositivo antes de enviárselo a Sara.
