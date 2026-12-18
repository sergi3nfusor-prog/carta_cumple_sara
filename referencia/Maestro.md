# PROMPT MAESTRO — MEJORAS VISUALES Y FUNCIONALES DEL JARDÍN INTERACTIVO

## Objetivo general

Actúa como desarrollador senior de Three.js, especialista en animación 3D, diseño de experiencias interactivas, optimización gráfica para móviles y pruebas de interfaces web.

Analiza el proyecto ZIP adjunto y el documento de instrucciones existente. **Implementa las ocho correcciones solicitadas, mejorándolas artística y técnicamente, sin reconstruir innecesariamente el proyecto ni perder las características que ya funcionan.**

El resultado debe sentirse como un mundo tridimensional cuidadosamente diseñado, con una exploración natural y una celebración final espectacular, pero delicada.

Conserva el contenido personalizado existente. No agregues nombres, fechas, lugares, mensajes ni datos nuevos. Mantén la felicitación original literalmente y una sola vez.

No conviertas la experiencia en una página tradicional, una presentación de diapositivas ni una sucesión de paneles HTML.

## 1. Diagnóstico obligatorio antes de modificar

Examina:

- `LEEME.md` y las instrucciones originales.
- `web/index.html`, como versión actualmente generada.
- `fuentes/build.cjs`, encargado de reconstruir la web.
- `fuentes/party.js`, que contiene las adiciones tridimensionales y la celebración.
- `fuentes/style.txt` y `fuentes/panel.txt`.
- El jardín tridimensional original.
- La tarjeta tridimensional original, tanto su HTML como su JavaScript.
- Las capturas disponibles.

Identifica los problemas visuales y funcionales verificables, su causa en el código y la corrección correspondiente.

Antes de alterar una función, confirma qué otras funciones dependen de ella. Conserva copias intactas de los originales y trabaja sobre una versión separada.

No realices modificaciones únicamente en el HTML generado. Los cambios deben permanecer al reconstruir mediante las fuentes.

---

## 2. Corrección 1 — Jardín completo de tulipanes azules

**Problema actual:** los tulipanes están concentrados en una sección limitada del circuito.

**Corrección mejorada:**

Distribuye tulipanes durante todo el recorrido circular y también a lo largo del acceso al puente, sin crear filas artificialmente idénticas.

Implementa al menos cuatro variantes geométricas: flores completamente abiertas, flores semiabiertas, capullos y tulipanes inclinados.

Utiliza una paleta de azul cobalto, azul profundo y celeste, con pequeñas variaciones naturales de luminosidad.

Agrupa las flores en composiciones orgánicas: algunas más próximas al camino, otras detrás, con espacios visuales entre grupos. Evita cubrir piedras, escalones, agua y zonas transitables.

Mantén su movimiento suave con el viento, evitando oscilaciones exageradas.

**Exigencias técnicas:**

- Corregir la distribución por parámetros de la curva y el retorno entre 1 y 0.
- Recalcular la capacidad de las instancias, actualmente limitada a 800.
- Utilizar instanciación, distribución reproducible y optimización por distancia cuando corresponda.
- Evitar que las flores atraviesen la cámara o los personajes.

**Prueba de aceptación:** recorrer el circuito completo y el ramal, comprobando que los tulipanes aparecen de forma continua, variada y estéticamente equilibrada.

## 3. Corrección 2 — Túnel floral tridimensional

Transforma el túnel actual en uno de los momentos visuales más atractivos del recorrido.

Conserva los arcos y enredaderas originales. Mejora su composición con flores azules colgantes, hojas de distintas tonalidades y racimos de diferentes tamaños.

Aprovecha la profundidad: los racimos próximos a la cámara deben proporcionar sensación de inmersión, mientras que el fondo debe permanecer visible.

Introduce pequeñas luces cálidas entre las ramas, sin iluminar todas las flores uniformemente. La combinación de azul y dorado debe generar contraste.

**Evitar:** un techo completamente opaco, acumulaciones de geometría, movimientos excesivos y flores que obstruyan el paso.

**Prueba de aceptación:** mostrar tres vistas verificables: entrada, centro y salida del túnel, a la altura real de la cámara del personaje.

## 4. Corrección 3 — Personajes distribuidos por el jardín

Actualmente los personajes principales se concentran junto a la caja. Añade encuentros secundarios durante la exploración.

Crea pequeños grupos con movimientos independientes y comportamientos variados:

- Caminar con alternancia real de patas y transferencia de peso.
- Detenerse para observar el entorno.
- Girar la cabeza y mirar brevemente hacia la cámara.
- Saludar moviendo una aleta.
- Caminar en pareja o seguir brevemente a otro personaje.
- Reanudar su actividad de manera natural.

No sincronices todos los movimientos. Cada personaje debe tener su propio ritmo y una trayectoria controlada.

Añade detección básica de obstáculos y evita que los modelos atraviesen el agua, las plantas, la cámara o unos a otros.

La aparición especial dentro de la caja debe reservarse para la celebración.

**Prueba de aceptación:** durante el paseo deben producirse varios encuentros visibles antes de llegar a la sorpresa.

## 5. Corrección 4 — Cometas cinematográficos y auroras

Conserva las auroras existentes, pero añade cometas claramente identificables.

Cada cometa debe tener un núcleo luminoso, una cola gradual y una trayectoria tridimensional suave.

Programa acontecimientos visibles durante el recorrido, no exclusivamente apariciones aleatorias que puedan ocurrir fuera de cámara.

Incluye un cometa durante la exploración y otro cerca del puente.

Ajusta su trayectoria según el encuadre de la cámara, sin producir movimientos artificiales ni parecer un elemento fijo de la pantalla.

**Prueba de aceptación:** demostrar con capturas o grabaciones que ambos cometas son visibles desde la posición normal del visitante.

## 6. Corrección 5 — Rediseño de los personajes tridimensionales

Rediseña la función de construcción de personajes para conseguir una estética de animación 3D tierna y profesional.

Mejora:

- Continuidad entre cabeza y cuerpo.
- Superficie suave y silueta reconocible.
- Rostro blanco integrado, sin apariencia de piezas pegadas.
- Ojos expresivos con reflejos delicados y parpadeo.
- Pico proporcional y patas correctamente apoyadas.
- Aletas articuladas con movimiento natural.
- Materiales de apariencia suave, sombras de contacto y luces equilibradas.

Mantén accesorios en tonos azules y reserva elementos festivos especiales para la secuencia final.

No multipliques el nuevo modelo por toda la escena hasta comprobar que funciona correctamente desde el frente, perfil, espalda y durante la marcha.

**Prueba de aceptación:** revisar el modelo quieto, caminando, girando y en primer plano, sin uniones visualmente defectuosas ni pies flotantes.

## 7. Corrección 6 — Recorrido real hacia el puente

Este es un cambio estructural prioritario.

El paseo actual utiliza principalmente una curva cerrada, mientras que el acceso al puente constituye un ramal independiente.

Implementa un sistema de navegación con puntos de paso y conexiones, de modo que el recorrido guiado pueda abandonar el circuito principal, atravesar el acceso y llegar a la caja.

**Requisitos:**

1. La ruta guiada debe atravesar el túnel floral.
2. Debe ofrecer una señal visual clara hacia el puente.
3. El giro hacia el ramal debe ser progresivo.
4. La velocidad y orientación de la cámara deben mantenerse suaves.
5. El visitante debe poder detener el paseo y caminar libremente.
6. La guía debe poder reanudarse desde una posición intermedia.
7. La caja debe ubicarse en un espacio amplio próximo al puente, sin bloquearlo.
8. Se debe poder continuar explorando después de la celebración.

No permitas teletransportes, cambios bruscos de dirección ni activaciones accidentales desde otro tramo del circuito.

**Prueba de aceptación:** llegar desde el inicio mediante navegación automática y navegación manual; abandonar y retomar ambas sin reiniciar el mundo.

## 8. Corrección 7 — Fuegos artificiales realmente visibles

El efecto actual necesita mayor presencia y una composición mejor definida.

Diseña una secuencia con tres momentos:

**Primero, anticipación:** una estela luminosa asciende hacia una zona visible del cielo.

**Segundo, explosión principal:** aparece una expansión amplia en tonos azules, blanco y dorado, con partículas de diferente tamaño, brillo y velocidad.

**Tercero, celebración:** varias explosiones secundarias escalonadas acompañan la apertura y el despliegue de la tarjeta, con estelas que se atenúan progresivamente.

Los fuegos deben parecer situados detrás del escenario tridimensional, no como simples dibujos pegados a la pantalla.

Coordina su duración con la animación de la caja y la música. La primera explosión debe tener suficiente tiempo de visualización antes de mostrar el mensaje.

Distingue claramente fuegos artificiales, confeti y cometas.

Con movimiento reducido, sustituye la animación por una composición luminosa estática y perceptible.

**Prueba de aceptación:** capturar el instante de máxima expansión desde móvil vertical, horizontal y escritorio.

## 9. Corrección 8 — Integración auténtica de la tarjeta tridimensional

Este será el principal elemento de la experiencia.

La apertura actual no debe terminar únicamente mostrando un cuadro HTML. Debe convertirse en una secuencia tridimensional.

**Secuencia obligatoria:**

1. La cámara se aproxima suavemente a la caja.
2. Se habilita el botón para abrirla.
3. La tapa se levanta mediante una animación articulada.
4. Aparece el segundo personaje con una reacción festiva.
5. Confeti y luces acompañan la aparición de la tarjeta.
6. La tarjeta emerge físicamente de la caja.
7. La portada se despliega mediante bisagras o pliegues.
8. Se revelan elementos de papel con profundidad y decoración personalizada.
9. La cámara se ajusta para permitir leer cómodamente la felicitación.
10. La tarjeta y la caja permanecen abiertas dentro del mundo.

Estudia el mecanismo tridimensional de la tarjeta original. Reutiliza sus principios de portada, pliegues y capas de papel, adaptándolos al único motor Three.js elegido para el proyecto.

Evita mezclar objetos creados con diferentes instancias incompatibles del motor.

La felicitación debe permanecer completamente legible en pantallas pequeñas. Puede utilizarse una capa HTML accesible vinculada visualmente a la tarjeta, siempre que forme parte de la misma experiencia y no parezca una página desconectada.

No duplicar el texto.

**Prueba de aceptación:** mostrar la tarjeta cerrada, a medio abrir y completamente desplegada, con la caja y los personajes visibles según el encuadre.

---

## 10. Mejora adicional — Dirección artística unificada

El resultado debe mantener una identidad visual consistente de principio a fin.

Utiliza:

- Azules profundos para la noche y el entorno.
- Azules luminosos y celestes para flores, personajes y detalles principales.
- Dorado cálido para faroles, luces y acentos de celebración.
- Materiales suaves, reflejos controlados y sombras creíbles.
- Movimientos orgánicos y transiciones cinematográficas discretas.

Evita decoraciones excesivas, interfaces recargadas, colores discordantes y efectos que compitan por la atención.

La escena final debe tener una composición clara: personajes, caja, tarjeta, puente, flores y cielo reconocibles, sin superposiciones confusas.

## 11. Mejora adicional — Sonido y sincronización

Conserva el ambiente sonoro del jardín antes y después de la celebración.

El sonido debe iniciarse únicamente después de una interacción permitida por el navegador.

Al abrir la caja, reproduce una sola vez la melodía instrumental completa de cumpleaños, usando un recurso autorizado o una síntesis original apropiada.

Sincroniza la melodía con el levantamiento de la tapa, aparición del personaje, apertura de la tarjeta y fuegos artificiales.

Al concluir, debe continuar el ambiente del jardín, sin reiniciar la melodía.

El control de silencio debe funcionar en todas las etapas.

## 12. Mejora adicional — Estado persistente y navegación libre

Implementa una máquina de estados explícita, por ejemplo:

`EXPLORACIÓN → ACERCAMIENTO → APERTURA → CELEBRACIÓN → FINALIZADO → EXPLORACIÓN_LIBRE`

La escena no debe perder coherencia al pasar de una etapa a otra.

Una vez abierta, la caja permanece abierta. El visitante puede alejarse, cruzar el puente, regresar y volver a ver la felicitación.

La música, el confeti y los fuegos no deben reproducirse automáticamente de nuevo.

Solo la acción explícita de repetir desde el inicio debe reiniciar toda la experiencia.

Conserva el progreso durante recargas y cambios de orientación dentro de la misma sesión de pestaña, sin utilizar almacenamiento permanente entre sesiones independientes.

Revisa cuidadosamente los eventos que actualmente utilizan la variable `party`, la detección de proximidad, el botón de regreso y la restauración de sesión para impedir reactivaciones inesperadas.

## 13. Mejora adicional — Rendimiento y compatibilidad móvil

La experiencia debe estar optimizada prioritariamente para móviles, pero conservar su calidad en escritorio.

Implementa:

- Ajuste automático de resolución de renderizado.
- Reducción controlada de sombras y partículas según rendimiento.
- Instancing para objetos repetidos.
- Reutilización de geometrías y materiales.
- Limitación de operaciones costosas por fotograma.
- Reducción de efectos secundarios fuera del campo visual.
- Interfaz táctil con botones suficientemente grandes.
- Respeto de las áreas seguras de pantalla.
- Compatibilidad con orientación vertical y horizontal.
- Alternativa legible cuando WebGL no esté disponible.
- Compatibilidad con la preferencia de movimiento reducido.

No elimines indiscriminadamente los elementos esenciales del jardín al reducir la calidad gráfica.

---

## 14. Orden obligatorio de implementación

Trabaja en este orden:

**Fase A — Estabilidad:** reconstrucción reproducible, navegación hacia el puente, estado de sesión y controles.

**Fase B — Entorno:** distribución completa de tulipanes, mejora del túnel y cometas.

**Fase C — Personajes:** rediseño, animación de marcha y distribución.

**Fase D — Celebración:** caja, integración de la tarjeta, fuegos artificiales y sincronización musical.

**Fase E — Optimización:** pruebas móviles, efectos adaptativos, accesibilidad y corrección de errores.

Verifica cada fase antes de comenzar la siguiente.

## 15. Pruebas obligatorias

Prueba como mínimo:

- Móvil vertical de 360 × 740 píxeles.
- Móvil vertical de 390 × 844 píxeles.
- Móvil horizontal.
- Escritorio de 1280 × 760 píxeles.
- Recorrido guiado completo.
- Recorrido manual completo.
- Entrada y salida del túnel.
- Acceso y cruce del puente.
- Apertura y permanencia de la caja.
- Lectura de la tarjeta.
- Regreso al jardín.
- Repetición voluntaria.
- Recarga y cambio de orientación.
- Sonido activado y silenciado.
- Movimiento reducido y pérdida de contexto WebGL.

Comprueba errores de consola, fluidez, tamaño de recursos y funcionamiento desde una ruta de subdirectorio compatible con GitHub Pages.

Diferencia las pruebas realizadas en emulador de las ejecutadas en dispositivos físicos.

## 16. Entregables

Entrega:

1. Proyecto web funcional completo.
2. Fuentes editables y compilación reproducible.
3. Recursos necesarios para ejecución estática.
4. ZIP del resultado final.
5. Instrucciones de ejecución y publicación.
6. Evidencias visuales de las ocho correcciones.
7. Informe técnico breve con el resultado comprobado de cada corrección, problemas encontrados y limitaciones.

No declares terminada una corrección porque el código exista. Debe verse y funcionar correctamente.

No publiques automáticamente ni sustituyas la versión original sin autorización.

**Criterio final:** el jardín debe conservar su identidad, ofrecer exploración libre y culminar en una celebración tridimensional memorable, visualmente coherente y completamente funcional desde un teléfono.