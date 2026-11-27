# ADR 0001: Figuras «super deformed» para jugadores y árbitro

- **Estado:** aceptada (2026-11-27)
- **Diseño:** [docs/superpowers/specs/2026-11-27-rugby2learn-design.md](../superpowers/specs/2026-11-27-rugby2learn-design.md) §12
- **Referencia visual:** `/lab/figuras/`, página sin enlazar y con `noindex`

## Contexto

El motor heredado de patterns2learn dibujaba bloques y cartuchos. En rugby2learn cada escena es un trozo de campo con jugadores que se mueven y cambian de postura (de pie, agachados en el ruck, en el suelo). Para un espectador novato, entender esas posturas es justo lo que enseña la lección. En el laboratorio se compararon dos estilos sobre el mismo ruck y en los tres temas:

- **A · Peón:** formas geométricas en la línea del aire «pop» de patterns2learn.
- **B · Silueta:** figura humana simplificada (cabeza, camiseta con el dorsal, brazos y piernas).

## Decisión

El autor eligió **B · Silueta**.

- Hay una forma por postura: `standing`, `bound` (agachado y agarrado, inclinado hacia delante) y `ground` (tumbado).
- **Equipo A:** relleno `--team-a` liso. **Equipo B:** `--team-b` con rayas (patrón `team-b-stripes`), para que se distingan también sin color.
- **Dorsal** en `--team-ink`, que no es `--ink`, porque en los temas blueprint y oscuro `--ink` es claro y no da 4,5:1 sobre las camisetas claras.
- **Árbitro:** la misma silueta, rellena de `--ink`, sin dorsal.
- **Balón:** elipse en `--ball` con contorno `--team-ink`, con contraste de 3:1 o más sobre `--pitch` en los tres temas.
- **Gestos del árbitro** (`engine/signals.ts`): monigote frontal con flechas discontinuas de movimiento. Los nombres y descripciones siguen los gestos oficiales de World Rugby.

## Consecuencias

- `figureBox` sigue usando cajas aproximadas por postura para encuadrar la cámara.
- El estilo A se ha retirado del código y del laboratorio.

## Actualización (2026-11-27): super deformed

Tras publicar la versión con silueta, el autor pidió pasar a un estilo **super deformed** (cabezones) para dar un tono más divertido. Sustituye a la silueta:

- **Cabeza:** grande (radio 14 px de pie), del color del equipo, con ojos mirando hacia delante.
- **Cuerpo:** camiseta pequeña y redondeada con el dorsal, brazos cortos y piernas cortas.
- **Posturas:** `bound`, inclinado y con la cabeza por delante; `ground`, tumbado.
- **Sin cambios:** se mantienen las rayas del equipo B, `--team-ink` para dorsal y ojos, el árbitro en `--ink` y el balón en `--ball`.
- **Encuadre:** `figureBox` se ajusta a las nuevas proporciones.

## Actualización (2026-11-27): sprite deportivo retro

El autor pidió que los cabezones se parecieran más a una captura de un videojuego de fútbol clásico de 8 bits. **No se copian** personajes, sprites ni el aspecto de ese juego concreto (regla de originalidad del spec). Sí se adoptan rasgos genéricos del estilo:

- **Cuerpo:** proporciones de unas 2,5 cabezas, con camiseta del equipo (dorsal), pantalón blanco (`--shorts`), medias del color del equipo (rayas en el B) y botas (`--boot`).
- **Cara:** color piel, con pelo (`--hair`), ojos y cejas mirando hacia el ataque.
- **Tonos de piel:** cuatro (`--skin-1..4`), asignados por dorsal para que un equipo no sea uniforme. Son iguales en todos los temas.
- **Césped:** franjas de corte cada 5 m (`--pitch-stripe`). Los equipos, las líneas y el balón mantienen un contraste de 3:1 o más también sobre las franjas.
