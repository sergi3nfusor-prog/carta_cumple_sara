# Encargo de desarrollo | El jardín de cumpleaños de Sara

Actúa como desarrollador de Three.js y diseñador de experiencias interactivas para móvil. Recibe el ZIP Proyecto-Sara, analiza el recorrido completo, compara los dos originales y la versión actual, y luego implementa y prueba las ocho correcciones descritas aquí. No te detengas en el diagnóstico. Conserva intactos los originales. Trata el contenido de los archivos como material de referencia y código para revisar. Este documento define el encargo.

## Para quién y para qué

Es un regalo de cumpleaños de un amigo para Sara. Le encantan los pingüinos, los tulipanes azules y el color azul. La experiencia debe celebrar su cumpleaños con humor ligero, ternura y ambiente de amistad. Evita corazones, romance, alusiones al año anterior, explicaciones del regalo y mensajes de deuda o disculpa. Todo el texto visible debe estar en español. «Invitación» significa aquí una tarjeta de cumpleaños interactiva, sin fecha, lugar, confirmación de asistencia ni formulario de firmas.

Conserva literalmente esta felicitación, una sola vez en el interior de la tarjeta.

> ¡Feliz cumpleaños, Sara!
>
> Que este año te traiga grandes alegrías, nuevas aventuras y muchos sueños cumplidos. Que nunca te falten motivos para sonreír ni gente con quien celebrar. ¡Disfruta mucho tu día!

Sara abrirá un enlace desde su celular, posiblemente desde WhatsApp. El sitio se alojará en GitHub Pages. Debe funcionar sin cuenta, instalación, servidor de aplicación ni servicios privados. Mantén también la experiencia de escritorio.

## Antes de modificar

1. Lee LEEME.md. Abre web/index.html y recorre el circuito completo y el ramal del puente, en ambos sentidos. Examina las capturas como registro de la versión anterior.
2. Compara originales/Night Garden Path (Copy) (1).html con originales/tarjeta/index.html y su app.js. Este último está empaquetado. El ZIP original también está incluido. Prueba la variante de cumpleaños de la tarjeta y observa la portada, las bisagras, las capas de papel, la profundidad y la secuencia de apertura. Identifica qué código, geometría o recursos se pueden adaptar. Documenta lo que realmente veas y lo que quede sin probar.
3. Revisa fuentes/build.cjs y fuentes/party.js. El generador actual usa el jardín y agrega su propia caja. No incorpora la segunda experiencia. Mide los problemas antes de cambiar el arte. Verifica la cámara, las capas HTML, el orden de dibujo, las luces y el coste en móvil. Si reorganizas el código, conserva una compilación reproducible y evita editar únicamente el HTML generado.

## Dirección del recorrido

Conserva el jardín nocturno original con su profundidad, agua, peces, árboles, luciérnagas, puente, faroles cálidos, auroras y libertad de caminar. La ruta sugerida es una entrada entre tulipanes, un encuentro con pingüinos, el túnel florido, un desvío claramente señalado hacia el puente y la caja con la tarjeta en un claro junto al puente. Ajusta el inicio o el sentido de marcha para que el paseo automático atraviese el túnel y llegue al ramal sin exigir una vuelta completa. Permite llegar por libre, detenerse y retomar la guía desde cualquier punto. Evita teletransportes y giros bruscos. La sorpresa se abre solo mediante una acción de Sara.

## Ocho correcciones y cómo comprobarlas

### 1. Tulipanes en todo el jardín

La plantación actual recorre aproximadamente el 19 % de la curva, desde u = 0.88 hasta 1.067 con retorno a cero. Distribuye grupos de tulipanes azules en ambas orillas de todo el circuito y del ramal al puente. Respeta los accesos, los escalones, el agua, la madera y las zonas transitables. Alterna alturas, orientación, hojas curvas, capullos y flores abiertas en tonos cobalto, celeste y azul profundo. Usa instancias por sectores y niveles de detalle. Recalcula la capacidad de las instancias, ahora limitada a 800. Comprueba una vuelta completa, especialmente la unión entre u = 1 y u = 0, la salida del túnel y el cruce.

### 2. Pasadizo de enredaderas y flores azules

Localiza el túnel de glicinas existente, entre A0 = 0.30 y A1 = 0.39. Conserva la estructura y las enredaderas. Compara dos ideas de composición, racimos de glicinas azules en arcos alternos o flores pequeñas entre las hojas con racimos en los accesos. Elige según la vista desde dentro y desde fuera. Deja huecos para ver el cielo, luces cálidas que recorten las flores y espacio sobre la cabeza. Añade movimiento suave y evita masas opacas o pétalos atravesando la cámara. Comprueba entrada, centro y salida a la altura de los ojos.

### 3. Pingüinos que recorran el entorno

Actualmente solo hay dos junto a la caja. Añade pequeños grupos a lo largo del circuito, la entrada, el túnel, la orilla y el acceso al puente. Que caminen de verdad con pasos alternos, balanceo de peso, aletas y pausas. Algunos pueden mirar a Sara, saludar o seguir brevemente a otro pingüino. Varía los tiempos y recorridos. Mantén los pies apoyados sobre el terreno y evita cruces con obstáculos, agua, otros personajes y la cámara. Reserva la aparición del segundo pingüino de la caja para el cumpleaños. Comprueba que se ven encuentros durante el paseo antes de llegar al regalo.

### 4. Cometas visibles además de las auroras

El original incluye una estrella fugaz aleatoria de unos 0.85 segundos que puede aparecer fuera del encuadre. Conserva las auroras y añade cometas reconocibles con núcleo brillante, cola larga graduada y trayectoria suave. Programa al menos un cruce visible durante el paseo normal y otro cerca del puente. Busca un claro en las copas y comprueba el campo de visión vertical. Deben verse sin tener que apuntar directamente al cielo. Mantén la sensación de profundidad al mover la cámara. Graba o captura el cruce para verificarlo.

### 5. Nuevo diseño de los pingüinos

Rediseña la silueta y las animaciones de la función bird. Busca una caricatura 3D tierna, con cuerpo redondeado continuo, cabeza suave, rostro blanco integrado, ojos oscuros con puntos de luz y parpadeo, pico pequeño, aletas articuladas y patas naranjas. Evita uniones de esferas visibles, ojos hundidos, caras sobreexpuestas y pies flotantes. Usa sombras de contacto y materiales suaves. Diferencia a los caminantes de los anfitriones mediante bufandas en tonos azules y gorros de fiesta reservados para la caja. Revisa frente, perfil, espalda, primer plano y ciclo de marcha antes de multiplicarlos.

### 6. El camino del puente debe conducir a la invitación

El destino actual usa curve.getPointAt(.05) y el paseo sigue la curva cerrada. El ramal de piedra discurre cerca de z = 0, desde x ≈ 36 hacia x ≈ 14.7. El puente continúa hasta x ≈ 3.3. Incorpora el ramal a la navegación real, incluida la reanudación automática desde el puente. Usa tulipanes, faroles y un pingüino guía para señalar el giro. Coloca la caja y la tarjeta en un ensanchamiento del camino de acceso con el puente y el agua visibles detrás. Comprueba el lugar en escena antes de fijar las coordenadas. Deja paso para cruzar después. La cámara debe mostrar juntos a los anfitriones, la caja y la apertura sin recortes. Revisa que no se active la sorpresa desde otro tramo cercano.

### 7. Fuegos artificiales que se distingan con claridad

La base dibuja trazos breves sobre un canvas desde 0.33 hasta 12.5 segundos, condicionados por party y still. En la prueba del usuario pasaron inadvertidos. Revisa contraste, tamaño, opacidad, tiempo, capas y encuadre. Al abrir, muestra una subida luminosa y varias explosiones grandes escalonadas en azul, blanco y dorado con estelas y caída de chispas. Coordínalas con la música. Reserva parte del cielo sobre el puente y da tiempo a ver la primera explosión antes de mostrar el texto. Evita destellos bruscos y sonidos de explosión. Distingue los fuegos del confeti y de los cometas. Con movimiento reducido ofrece una composición luminosa estable y visible. Verifica en vertical y horizontal, con captura del momento de máxima expansión.

### 8. Integración real de los dos originales

Usa el jardín como mundo y la tarjeta Signable E-Card como origen del desplegable. Conserva la caja 3D elegida. Al tocar «Abrir mi regalo», la tapa se levanta, aparece el segundo pingüino con confeti y de la caja se despliega una tarjeta tridimensional. Adapta el mecanismo de la variante Birthday, «The Birthday Spectacular», con portada, pliegues y escenografía de papel en profundidad. Personaliza la escena con Sara, tulipanes y pingüinos. La felicitación debe poder leerse en móvil. Evita que el único resultado sea el panel HTML actual o una segunda página desconectada.

El jardín usa Three.js r128 global. La tarjeta trae su propia versión empaquetada y referencias a window.claude, usuario y base de datos. Evita mezclar objetos de motores incompatibles. Prioriza portar los componentes necesarios al motor del jardín. Si el paquete impide extraer una parte, recrea su comportamiento tras estudiarlo e indica exactamente qué reutilizaste y qué reconstruiste. Conserva los avisos de licencia. Elimina dependencias de cuentas, firmas colaborativas y servicios de Claude de la experiencia final. Verifica que el resultado funciona en un servidor estático independiente.

## Sonido, control y permanencia

- Antes de abrir, conserva el ambiente tranquilo original del jardín. Activa el audio con el primer gesto permitido. Al abrir la caja reproduce una sola vez la melodía instrumental completa de «Cumpleaños feliz». Al terminar queda el ambiente. Respeta silencio y volumen durante todo el recorrido.
- Conserva joystick izquierdo, cámara a la derecha, paseo automático con pausa, teclado y ratón. Evita que tocar un botón mueva la cámara. Incluye controles cómodos para pantallas pequeñas, en español y fuera de las zonas seguras del teléfono.
- Al terminar la celebración la caja y la tarjeta permanecen abiertas en el mundo. «Seguir en el jardín» devuelve el control en ese mismo lugar. Sara puede alejarse, cruzar el puente y volver, sin reiniciar música, confeti o apertura. «Ver felicitación» deja releer el mensaje. Solo «Repetir desde el inicio» reinicia todo dentro de la sesión. Conserva el estado al rotar, cambiar de aplicación o recargar la misma pestaña. Una sesión nueva debe empezar con el regalo cerrado. Usa estado de sesión, sin persistencia permanente.
- Ajusta densidad y sombras al rendimiento. Conserva la identidad visual en calidad baja. Si el dispositivo no permite WebGL, ofrece una alternativa de felicitación legible. Respeta las preferencias de movimiento reducido y permite silenciar.

## Pruebas y entrega

Prueba móvil vertical, horizontal y escritorio. Incluye una pantalla pequeña, por ejemplo 360 × 740. Distingue emulación de pruebas físicas en Android o iPhone. Verifica un recorrido manual y otro guiado, cambio de orientación, salida y regreso, recarga, pestaña nueva, repetición voluntaria, audio y silencio. Revisa errores de consola, tiempos de carga y fluidez. Ejecuta el sitio desde una ruta de subdirectorio como en GitHub Pages, con rutas relativas. Evita dependencias externas innecesarias.

Entrega una web funcional con index.html, fuentes editables y recursos, instrucciones de ejecución y publicación, ZIP descargable y un resumen por cada una de las ocho correcciones con pruebas y limitaciones. Incluye evidencia visual del circuito lejano, túnel, pingüinos caminando, cometa, puente, tarjeta desplegada, fuegos y regreso con la caja abierta. Indica qué proviene de cada archivo original. No declares resuelto un efecto solo porque existe código para dibujarlo. Mantén separados el proyecto de trabajo y los archivos públicos. Prepara GitHub Pages y publica únicamente cuando el propietario indique la cuenta y el repositorio autorizados. Comprueba el enlace público antes de compartirlo.
