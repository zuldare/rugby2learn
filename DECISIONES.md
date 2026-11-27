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
