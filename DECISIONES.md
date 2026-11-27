# Decisiones tomadas en modo ausente

Registro de decisiones tomadas sin consultar mientras se construyen las lecciones del curso, una a una. Cada entrada: qué, por qué y qué cuesta si está mal.

## Proceso

- **Orden de las lecciones:** primero el resto de «Empieza aquí» (Cómo se puntúa → El pase hacia atrás → Avant → Fuera de juego → Melé) y luego el resto del catálogo por bloques (El campo y las posiciones, Pase adelantado, Placaje alto, Maul, Touche, Saques de reinicio, Golpe de castigo y free kick, Ventaja, Tarjetas y TMO).
- **Por cada lección:**
  - consulto la ley en World Rugby Passport;
  - escribo escena y textos es/en;
  - el build valida;
  - reviso capturas;
  - un revisor independiente comprueba las reglas;
  - corrijo, hago commit en `main`, push y despliegue a producción.
- **Commits en `main`:** el usuario dijo "master", pero el repo usa `main`. Coste si está mal: renombrar la rama.
- **Despliegue tras cada lección:** cada lección se publica en cuanto pasa la revisión, para que la web esté siempre al día. Coste: si una lección tiene un error de reglas que pasó la revisión, estará publicada hasta que se corrija.
- **Tema claro por defecto** (petición del autor): sin elección guardada, el tema es papel aunque el sistema prefiera oscuro. Esto sustituye la regla del spec §5.2 (`prefers-color-scheme`). Se mantiene `<meta name="color-scheme" content="light dark">` para que el tema oscuro, si se elige, siga pintando bien los controles nativos.

## Lección: Cómo se puntúa (`scoring`)

- **Motor:**
  - nueva entidad `posts` (palos de 5,6 m con larguero a 3 m);
  - `arc` acepta una altura en metros para las patadas (`arc: 7`);
  - la cámara encuadra solo las figuras (jugadores, balón, árbitro, palos) y deja fuera líneas y zonas, que ocupan todo el campo y alejaban demasiado la vista. Esto también acerca algo la cámara en «Placaje y ruck».
- **Gesto nuevo:** «Ensayo y ensayo de castigo» (brazo en vertical, de espaldas a la línea de balón muerto).
- **Pasos:** un solo paso para golpe de castigo a palos y drop (los dos valen 3), para quedarse en 8.
- **Límite de 60 s:** se menciona como ensayo de ley global en la transformación (8.8c está marcado así en Passport).
- **Revisión de reglas:** 5 puntos, todos aplicados (el más importante: el ensayo no es «lo máximo de una vez», porque el ensayo de castigo vale 7).

## Lección: El pase hacia atrás (`pass-backwards`)

- **Ley 11:** World Rugby la llama ahora *Knock forward or throw forward* (antes *knock-on*). La etiqueta inglesa de la ley y su URL de Passport se actualizan. En el catálogo se mantiene «Avant / Knock-on», que es lo que se oye en las retransmisiones, y la lección explica el nombre nuevo.
- **Gestos nuevos** (para esta lección y las siguientes): pase adelantado, avant (*knock forward*) y melé.
- **Las líneas de tono acento** se pintan en el crema del balón, porque el verde acento casi no se veía sobre el césped.
- **Qué decide si un pase es adelantado:** la lección insiste en que es el movimiento de los brazos del pasador (definición de *throw forward*), no dónde cae el balón respecto al suelo.
- **Revisión de reglas:** 2 matices aplicados (la línea de referencia no decide; la ventaja y la opción de saque de banda en el pase adelantado).

## Estilo de los jugadores: sprite deportivo retro

- **Petición del autor:** que los cabezones se parecieran a una captura de un juego de fútbol de NES. Por la regla de originalidad del spec (y para no recrear el aspecto de un juego concreto) **no se copia** su arte. Se toma el estilo genérico: cara color piel con pelo, ojos y cejas; camiseta, pantalón y medias separados; botas; césped con franjas de corte. Detalle en ADR 0001.
- **Tonos de piel:** cuatro, asignados por dorsal, para que la plantilla sea diversa. Coste si no gusta: cambiar 4 tokens en `tokens.css`.

## Lección: Avant (`knock-on`)

- **Ocho pasos:** qué ves, definición, el avant, recuperarlo antes de que caiga, caerse hacia atrás, *charge down*, arrancado por el rival y la sanción. Los casos que no son avant se cuentan como «otra situación» sobre la misma escena.
- **Avant intencionado:** se menciona que puede acabar en tarjeta (Ley 9, juego desleal), además del golpe de castigo de la Ley 11.3.
- **Revisión de reglas:** sin errores; 2 retoques de redacción aplicados.

## Lección: Fuera de juego (`offside`)

- **Alcance:** solo juego abierto (Ley 10, «Offside and onside in open play»). El fuera de juego en ruck, melé y touche se explica en cada lección.
- **Gesto nuevo:** «Fuera de juego de los 10 metros» (las dos manos abiertas sobre la cabeza). El revisor lo puso en duda sin consultar la fuente; se mantiene porque figura en la lista oficial de Passport (ver `docs/referee-signals.md`).
- **Revisión de reglas:** corregido que a un jugador atrapado por la regla de los 10 metros no le habilita ninguna acción del rival (10.8).
- **Motor:** el equipo azul se dibuja mirando hacia su lado de ataque (figura reflejada, con el dorsal sin invertir), para que en ruck y melé los dos equipos se miren de frente.

## Lección: Melé (`scrum`)

- **Escena:** los 16 delanteros con su dorsal real; el pilier izquierdo (1) de cada equipo en su lado izquierdo según hacia dónde ataca, frente al pilier derecho (3) rival. Las filas se separan algo más que en la realidad para que se lean las figuras.
- **Gestos nuevos:** «Pilier que tira hacia abajo» e «Introducción torcida en la melé».
- **Revisión de reglas:** 3 puntos aplicados (el empuje adelantado es antes de que *entre* el balón; el 9 que no introduce no pasa la línea central del túnel, 19.30, ensayo de ley global; quién introduce si no hubo falta).
- **`docs/law-notes.md`:** resumen de las leyes consultadas, para no tener que volver a pedirlas.

## Lección: Pase adelantado (`forward-pass`)

- **Enfoque:** cómo se juzga (los brazos del pasador; el balón puede avanzar con la inercia de la carrera sin ser falta), la ventaja, la melé y el pase intencionado (golpe de castigo).
- **Revisión de reglas:** añadido el saque rápido como opción si el balón sale. Se descartan dos puntos del revisor: «unos cinco segundos» en el gesto de ventaja (es la descripción oficial de Passport) y *throw in* para la melé (es el término de la Ley 19).

## Lección: Placaje alto y juego peligroso (`high-tackle`)

- **Gesto nuevo:** «Placaje alto» (la mano pasa por delante del cuello).
- **Contenido:** línea de sanción (hombros en élite; muchas federaciones la bajan en el rugby amateur), placaje legal frente a placaje alto, tarjetas, placaje a un jugador en el aire y revisión del TMO.
- **Roja de 20 minutos (élite):** se usa la redacción de la Ley 9.30 en Passport («ni intencionada ni muy peligrosa»). El revisor proponía «deliberado o temerario», pero no es lo que dice el texto consultado. Coste si la guía cambió: retocar una frase.
- **Revisión de reglas:** aplicados el caso del contacto inevitable (el placado se agacha de golpe) y la variación de la línea de sanción por federación.

## Lección: Maul (`maul`)

- **Gestos nuevos:** «Hundir un ruck o maul a propósito» y «Balón injugable en el maul» (melé para el equipo que no tenía el balón al empezar el maul, según la descripción oficial del gesto).
- **Escena:** maul en juego abierto (el 8 rojo sujetado de pie por el 6 azul), no tras una touche, para poder contar cómo se forma. El maul tras touche se menciona como lo más típico.
- **Revisión de reglas:** corregidos el «úsalo» (ya no se puede volver a empujar) y qué hace que el maul acabe en melé.
- **Retoque:** en «Placaje alto», separados el 14 y el 11 en el paso del jugador en el aire, que se solapaban.

## Corte por límite de uso (2026-11-27)

La sesión se interrumpió tras Maul y se reanudó con Touche; ver las secciones siguientes.

## Lección: Touche (`lineout`)

- **Escena:** el balón bota dentro del campo antes de salir, para que la touche sea donde sale (una patada directa a la banda desde fuera del propio 22 se saca a la altura de la patada, como explica el paso).
- **Gestos nuevos:** lanzamiento torcido, fuera de juego en la touche, levantar antes de tiempo.
- **Revisión de reglas:** 4 puntos aplicados (la línea de touche pasa por la marca; la touche acaba con un ruck o maul solo cuando todos los pies pasan la línea de touche; tras un lanzamiento torcido se elige touche o melé, así que se quita la sanción fija; condiciones del saque rápido).
- **Criterio del panel del árbitro:** el gesto de cada paso es el de la falta típica de esa fase, aunque en la escena el juego sea correcto; el texto lo presenta como «si…».

## Lección: Saque inicial y de 22 (`restarts`)

- **Gesto nuevo:** «Saque de 22 o desde la línea de ensayo» (el brazo apunta a la línea).
- **Escena:** el encuadre no llega a la banda (y = 70), así que el saque directo a la banda se explica en el texto, sin animarlo. El saque desde la línea de ensayo también se explica solo en el texto.
- **Revisión de reglas:** corregido que solo un tanto (ensayo o patada convertida) da saque inicial, y precisado cuándo hay saque de 22.

## Lección: Golpe de castigo y free kick (`penalty-free-kick`)

- **Escena:** junto a la banda, para animar el golpe de castigo pateado a la banda y explicar que la touche la lanza el equipo que pateó.
- **Revisión de reglas:** 3 matices aplicados (no retroceder siempre da golpe de castigo 10 m más adelante, aunque fuera free kick; el límite de la propia línea de ensayo; volver a estar en juego tras un castigo jugado rápido).

## Lección: Ventaja (`advantage`)

- **Escena:** un avant azul, y el rojo recoge el balón suelto. Se muestran la ventaja conseguida y la versión en la que no llega (vuelta a la melé). Más la «jugada gratis» con ventaja de golpe de castigo y los casos en que no se da ventaja.
- **Revisión de reglas:** sin errores; añadidas dos omisiones de la Ley 7 (saques mal ejecutados; segunda falta del infractor).

## Lección: Tarjetas y TMO (`cards-tmo`)

- **Gesto nuevo:** «El árbitro consulta al TMO» (los índices dibujan una pantalla).
- **Contenido:** el TMO aconseja y el árbitro decide; amarilla (10 min), dos amarillas = roja, roja con la sustitución a los 20 min en élite (redacción de la Ley 9.30) y faltas repetidas.
- **Revisión de reglas:** sin errores. Se omite a propósito la excepción de primera línea con amarilla (otro jugador puede cambiarse para que la melé siga disputándose), por ser demasiado detalle para empezar.

## Lección: El campo y las posiciones (`pitch-positions`)

- **Ley nueva en el catálogo:** Ley 1 «El campo» (`ground`), con su URL de Passport.
- **Escena:** el equipo rojo completo colocado como para una melé. En los pasos de delanteros y medios solo se ve ese grupo, para que la cámara se acerque. La vista de los 15 se ve pequeña, porque el encuadre ocupa casi medio campo. Coste: figuras pequeñas en dos pasos.
- **Revisión de reglas:** sin errores; aplicados 4 matices (medidas mínimas y máximas, todas las líneas continuas, «alcanzar» la línea de 10 m, el 9 también introduce en la melé).

## Estado final

- **Las 15 lecciones del catálogo están hechas, revisadas y publicadas.**
- **Pendiente de decisión del autor:** ver `DUDAS.md`.
