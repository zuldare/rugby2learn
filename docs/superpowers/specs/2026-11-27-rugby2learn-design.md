# rugby2learn — Diseño

> **Las reglas del rugby, explicadas para quien empieza a verlo.**
> Curso visual e interactivo: cada regla es una lección por pasos sobre un campo isométrico animado, con el gesto del árbitro al lado.

- **Estado:** borrador, 2026-11-27
- **Proyecto de referencia:** `/home/zuldare/Projects/patterns2learn` (en adelante **p2l**). Este diseño describe solo lo que **cambia** respecto a p2l; todo lo no mencionado se hereda tal cual de `p2l/docs/spec.md` y de su código.
- **Convención de diagramas:** UML en Mermaid dentro del Markdown (igual que p2l).

---

## 1. Intención

Mucha gente empieza a ver rugby (Seis Naciones, Mundial) y se pierde: el árbitro pita y no sabe por qué, ve un montón de jugadores en el suelo y no entiende qué pasa. rugby2learn le explica **lo que está viendo en la tele**, regla a regla, con el mismo formato que ya funciona en p2l: lección corta por pasos, diagrama animado, quiz y chuleta.

### 1.1 Público

Espectadores novatos de **rugby union a XV**. No juegan ni entrenan; quieren entender un partido. No se asume ningún conocimiento previo de rugby.

### 1.2 Objetivos

- Que tras las 6 lecciones de la v1 alguien pueda seguir un partido y entender la mayoría de pitidos.
- Que sepa **leer los gestos del árbitro**, que es la pista que la tele le da en cada parada.
- Reutilizar al máximo el motor y la infraestructura de p2l.

### 1.3 No-objetivos

- Rugby a 7, rugby league, touch, tag: fuera (como mucho, una nota «en sevens cambia…»).
- Reglamento exhaustivo o formación de árbitros/jugadores. Se explica lo que un espectador necesita, no cada subcláusula.
- Táctica y estrategia (sistemas de juego, jugadas ensayadas).
- Vídeo real de partidos.

### 1.4 Anti-objetivos (sería un fracaso aunque funcione)

- **Que sea un reglamento con dibujos.** Si una lección se lee como el texto legal, ha fallado. Se parte siempre de «qué ves en pantalla».
- **Que sea incorrecto.** Cada lección se contrasta con las *Laws of the Game* vigentes de World Rugby. Un error de reglas destruye la confianza.
- **Usar marcas reales:** ni escudos de clubes/selecciones, ni el logo de World Rugby, ni nombres de jugadores reales. Los equipos son ficticios (colores neutros, ver §6).
- **Copiar contenido** de webs de reglas o vídeos explicativos (misma regla de originalidad que p2l).

---

## 2. Enfoques considerados

| Enfoque | Qué supone | Veredicto |
|---|---|---|
| **A. Copiar `p2l/web` y adaptar** | Copiar el sitio Astro a este repo (git nuevo, sin historial), quitar todo lo de código y añadir lo de rugby | **Elegido.** Hereda temas, i18n, progreso, accesibilidad, quiz, chuleta, SEO y tests e2e ya probados. Contra: arrastra restos de p2l que hay que limpiar |
| B. Astro desde cero, portar el motor | Proyecto limpio; re-montar temas, i18n, impresión, tests | Descartado: ~el doble de trabajo para llegar al mismo sitio |
| C. Motor como paquete compartido entre repos | Extraer `engine/` a un paquete usado por p2l y rugby2learn | Descartado por prematuro; se puede extraer si aparece un tercer «X2learn» |

Elegido por el autor: **A**.

---

## 3. Alcance

### 3.1 Catálogo completo (visión)

Organizado por **situaciones que ves en pantalla**, no por orden del reglamento. El árbol del curso muestra todo; lo que no tiene lección aparece como «Próximamente» (igual que p2l, en `web/src/lib/catalog.ts`).

| Bloque | Lecciones |
|---|---|
| **Lo básico** | Cómo se puntúa · El campo y las posiciones · El pase hacia atrás |
| **Faltas que ves cada minuto** | Avant · Pase adelantado · Fuera de juego · Placaje alto / juego peligroso |
| **El juego en el suelo** | Placaje y ruck · Maul |
| **Fases estáticas** | Melé · Touche · Saque inicial y de 22 |
| **El árbitro** | Golpe de castigo vs. free kick · Ventaja · Tarjetas y TMO |

> «Placaje» y «ruck» pueden quedar como una lección («Placaje y ruck») o dos. Decisión del constructor al escribir el ruck; el catálogo se ajusta en consecuencia.

### 3.2 Versión 1 (lanzamiento) — 6 lecciones

Cómo se puntúa · El pase hacia atrás · Avant · Placaje y ruck · Fuera de juego · Melé (este es también el orden de «Empieza aquí» y del catálogo).

**Primer entregable: lección vertical completa del ruck** (dentro de «Placaje y ruck»). Valida motor con jugadores que se mueven, línea de fuera de juego, panel del árbitro, temas, idiomas, quiz, chuleta y despliegue — el equivalente al Strategy de p2l.

### 3.3 Secciones

Igual que p2l: **Aprende** (lecciones), **Quiz** (3–5 preguntas por lección), **Chuleta** imprimible por lección. Además, en visión (no v1): una **chuleta global de gestos del árbitro** para tener en el sofá durante el partido.

---

## 4. Modelo pedagógico: anatomía de una lección

Arco fijo de **6 a 10 pasos** (sustituye a «problema → solución → así lo hace Spring»):

1. **Qué ves:** la situación tal como aparece en la tele.
2. **Qué está pasando:** quién hace qué, paso a paso, sobre el campo.
3. **Por qué existe la regla:** seguridad, continuidad del juego, justicia.
4. **La falta típica y cómo la señala el árbitro.**
5. **Resumen**, quiz y chuleta.

Cada paso tiene tres vistas sincronizadas:

| Vista | Contenido |
|---|---|
| Campo isométrico | Estado del campo en ese paso: jugadores visibles y su posición, resaltados, balón en movimiento, líneas (fuera de juego, ensayo) |
| Panel de texto | Explicación, con callouts `seen` («Qué ves»), `key-idea`, `referee` y `warning` |
| **Panel del árbitro** (sustituye al panel de código) | Gesto del árbitro en SVG, su significado, la ley de World Rugby citada y la sanción |

### 4.1 Boceto del primer entregable (ruck)

Orientativo; el guion final lo valida el autor.

1. Qué ves: un jugador placado y un montón encima.
2. El placaje: el placador debe soltar y apartarse; el placado debe, de inmediato, pasar, soltar, colocar o empujar el balón en cualquier dirección salvo hacia delante.
3. Se forma el ruck: al menos un jugador de cada equipo, de pie y en contacto físico, cerrados alrededor del balón en el suelo.
4. Sin manos: en el ruck el balón solo se juega con los pies.
5. Aparece la línea de fuera de juego: el último pie de cada equipo en el ruck.
6. Entrar por la puerta: desde detrás de ese último pie, no por los lados.
7. El balón sale: normalmente lo juega el medio melé (el 9). Si el balón está ganado y jugable pero nadie lo juega, el árbitro dice «úsalo» (*use it*) y hay 5 segundos para jugarlo; puede hacerlo cualquier jugador.
8. Falta típica (manos en el ruck / entrar por el lado) → golpe de castigo, con su gesto.

---

## 5. Experiencia de usuario

### 5.1 Layout

El de p2l (p2l spec §5.1), cambiando el **panel de código** por el **panel del árbitro** en la columna central, plegable igual que el de código. En móvil, el orden es: campo, barra de pasos, texto y panel del árbitro (en pestaña plegable).

**Panel del árbitro, por paso:**

```
┌────────────────────────────┐
│   [figura SVG del gesto]   │
│  Golpe de castigo          │
│  Brazo extendido en        │
│  diagonal hacia el equipo  │
│  que no ha cometido falta  │
│  ─────────────────────────  │
│  Ley 15 · Ruck             │
│  Sanción: golpe de castigo │
└────────────────────────────┘
```

Un paso puede no tener gesto (por ejemplo, «Qué ves»). Entonces el panel muestra solo la ley que aplica, o se oculta si tampoco hay ley.

**Portada:** presentación, bloque **«Empieza aquí»** con el orden recomendado de la v1 (Cómo se puntúa → Pase hacia atrás → Avant → Placaje y ruck → Fuera de juego → Melé) y el árbol completo.

### 5.2 Temas

Los tres temas de p2l (`paper`, `blueprint`, `dark`) con la misma mecánica. Cambios:

- El acento deja de ser «verde Spring» y pasa a ser **verde césped**. Los valores los elige el constructor con las mismas restricciones de contraste AA que p2l.
- Tokens nuevos: `--team-a`, `--team-b` (los dos equipos ficticios), `--pitch` (césped del campo), `--pitch-line` (líneas pintadas) y `--offside` (línea de fuera de juego). Los dos equipos deben distinguirse **también sin color** (patrón o contorno distinto) y cumplir ≥ 3:1 como elemento gráfico sobre `--pitch` en los tres temas.

### 5.3 Idiomas, progreso, accesibilidad y analítica

Como p2l (§5.3–5.6). Cambios:

- Rutas: `/{lang}/rules/{slug}` y `/{lang}/rules/{slug}/cheatsheet`.
- Clave de `localStorage`: `r2l:progress` (también la del tema, con prefijo `r2l:`).
- Terminología: en español se usa la que se oye en las retransmisiones españolas (ensayo, melé, touche, ruck, maul, avant, golpe de castigo, medio melé…). Cada término de jerga se explica la primera vez que aparece en una lección.

---

## 6. Dominio: dos equipos ficticios

Todas las lecciones usan los mismos dos equipos para que el curso se sienta conectado: **equipo A** y **equipo B**, con colores de los tokens `--team-a`/`--team-b`. Sin escudos ni nombres reales. Los jugadores se identifican por **dorsal** (1–15), que además enseña las posiciones (el 9 es el medio melé, etc.). Un árbitro aparece en escena cuando aporta.

Los nombres visibles de los equipos (si los hay) los decide el constructor; deben ser neutros, en es/en, y no coincidir con clubes reales.

---

## 7. Arquitectura

### 7.1 Repositorio

```
rugby2learn/
├── .mise.toml          # node 26 (sin java)
├── LICENSE             # MIT
├── README.md / README.es.md
├── docs/               # este diseño, planes, ADRs
└── web/                # copiado de p2l/web y adaptado
    ├── src/engine/     # motor isométrico + figuras de rugby + gestos
    ├── src/lib/        # carga y validación de lecciones, progreso
    ├── src/content/lessons/<slug>/{scene.ts, es.md, en.md}
    ├── src/components/
    ├── src/pages/
    └── src/styles/
```

No hay `examples/`. El repo es un monorepo de una sola app, pero se mantiene `web/` como raíz de la app por coherencia con p2l (Vercel con Root Directory `web`).

### 7.2 Qué se quita de p2l

- `examples/` completo, Java y Maven en `.mise.toml`, el paso `mvn verify` de CI.
- `src/lib/snippets.ts`, `src/lib/highlight.ts`, Shiki, `CodePanel.astro`, `RunItLink.astro`, `styles/code.css`, tokens `--syntax-*` y `--code-hl`.
- La opción de Vercel «Include files outside of the Root Directory».
- Las 23 lecciones GoF, `pages/lab/figuras.astro`, las figuras «Taller» y los iconos que no se usen. Los directorios de herramientas locales (`.p2l-tools`, `.playwright-mcp`, logs) **no** se copian.
- Mermaid como dependencia de la web, salvo que algún componente lo siga necesitando.

### 7.3 Qué se añade

| Pieza | Qué hace |
|---|---|
| Figuras de rugby (`engine/figures.ts`) | Jugador (cuerpo, color de equipo, dorsal; posturas `standing`, `bound` agachado/agarrado, `ground` en el suelo), árbitro, balón, porterías |
| Campo (`engine/pitch.ts`) | Césped y líneas pintadas (ensayo, 22, 10 m, medio campo, 5 m y 15 m) como fondo de la escena; cada escena enseña solo un trozo (encuadre) |
| Líneas de escena | Entidades tipo línea para fuera de juego, «la puerta» del ruck, línea de ensayo resaltada… |
| Movimiento entre pasos | Un paso puede recolocar jugadores y cambiar su postura; el reproductor los anima con tweens (respetando `prefers-reduced-motion`) |
| Gestos del árbitro (`engine/signals.ts`) | Catálogo cerrado de gestos dibujados en SVG, igual que el catálogo de iconos de p2l. La v1 incluye los que necesiten sus 6 lecciones |
| `RefereePanel.astro` | Panel del árbitro (§5.1) |
| Validador | Reglas nuevas (§8.3) |

### 7.4 Despliegue

Como p2l: GitHub (repo propio) → GitHub Actions (`pnpm test`, `pnpm check`, `pnpm build`, Playwright) → Vercel con Root Directory `web`. Vercel Web Analytics. Crear el repo remoto y el proyecto en Vercel requiere confirmación del autor.

---

## 8. Modelo de contenido

### 8.1 Ficheros de una lección

Igual que p2l: `scene.ts` (independiente del idioma) y `{es,en}.md` (frontmatter + un apartado `## @step:<id>` por paso, con callouts y `@describe:`). **Los pasos siguen siendo snapshots, no deltas.**

### 8.2 Cambios en el modelo

```mermaid
classDiagram
  direction LR
  class Scene {
    +frame: PitchFrame
    +entities: Entity[]
    +steps: SceneStep[]
  }
  class PitchFrame {
    +from: IsoPoint
    +to: IsoPoint
  }
  class Entity {
    +id: string
    +kind: EntityKind
    +label: string
    +pos: IsoPoint
    +to?: IsoPoint
    +team?: Team
    +number?: 1..15
    +pose?: Pose
    +tone: Tone
  }
  class SceneStep {
    +id: string
    +visible: string[]
    +highlight: string[]
    +moves: Move[]
    +referee?: RefereeRef
  }
  class Move {
    +entity: string
    +pos?: IsoPoint
    +to?: IsoPoint
    +pose?: Pose
    +arc?: boolean
  }
  class RefereeRef {
    +signal?: SignalName
    +law?: LawRef
    +outcome?: Outcome
    +card?: Card
  }
  class LawRef {
    +number: number
    +key: string
  }
  class EntityKind {
    <<enumeration>>
    player
    referee
    ball
    line
    zone
  }
  class Pose {
    <<enumeration>>
    standing
    bound
    ground
  }
  class Team {
    <<enumeration>>
    a
    b
  }
  class Outcome {
    <<enumeration>>
    penalty
    free-kick
    scrum
    lineout
    play-on
    advantage-played
  }
  class Card {
    <<enumeration>>
    yellow
    red
  }
  Scene *-- PitchFrame
  Scene *-- "*" Entity
  Scene *-- "6..10" SceneStep
  SceneStep *-- "*" Move
  SceneStep *-- "0..1" RefereeRef
  RefereeRef --> LawRef
```

- `SnippetRef`, `code`, `links`, `packets` y `size` desaparecen; en su lugar, `referee` y `moves`.
- **Los `moves` se acumulan** *(decisión de Claude)*: cada paso declara solo lo que cambia respecto al anterior (posición, extremo `to` de una línea, postura). **El build los pliega** en un snapshot completo por paso, y eso es lo que llega al HTML y al reproductor. Así se escribe cómodo y `goTo(n)` sigue siendo determinista sin reproducir pasos. El reproductor anima con tweens la diferencia entre dos snapshots.
- **El balón es una entidad** (`kind: ball`) y se mueve con `moves`. Un pase es un `move` del balón con `arc: true` (trayectoria en arco), una patada igual con un arco más alto. No hay enlaces ni paquetes: en rugby no aportan nada que no exprese el movimiento.
- **Líneas y zonas:** una `line` va de `pos` a `to`; una `zone` es el rectángulo con esquinas `pos` y `to`. **La línea de fuera de juego se escribe a mano** en cada paso *(decisión de Claude)*: calcularla exigiría modelar quién está en el ruck, y eso no compensa. La revisión de exactitud (§9) comprueba que coincida con el último pie.
- `RefereeRef.outcome` es **cómo se reanuda el juego** (golpe de castigo, free kick, melé, touche, se sigue jugando, ventaja aprovechada). La ventaja no es una sanción: se representa con su propio gesto (`signal`) y `outcome: play-on`. Las tarjetas van aparte (`card?: Card`) porque se suman a un golpe de castigo.
- El texto de cada gesto, ley y sanción (nombre y descripción, es/en) vive en `web/src/i18n/` o en un catálogo de contenido; `LawRef.key` apunta a ese texto. El número de ley va en el modelo para poder validarlo.
- **Recap** pasa a: `why` (para qué existe la regla), `who` (quién interviene), `allowed[]`, `notAllowed[]`, `related[]` (slugs de otras lecciones).
- `Category` pasa a los bloques del §3.1: `basics`, `common-fouls`, `ground`, `set-pieces`, `referee`.

### 8.3 Reglas de validación (fallan el build)

Se mantienen las de p2l (p2l spec §7.3) salvo la 3 (snippets), que se sustituye por estas:

1. Cada `signal` existe en el catálogo de gestos, y cada `law.key`, `outcome` y `card` tienen texto en es y en en.
2. Cada `move.entity` existe y es visible en ese paso. Las posiciones resueltas caen dentro de `frame`. `to` solo se admite en `line` y `zone` (y es obligatorio en ellas).
3. `team` y `number` solo se admiten en `player`; un `player` los lleva obligatoriamente, y no hay dos jugadores del mismo equipo con el mismo dorsal en una escena.
4. Los slugs de `recap.related` existen en el catálogo.

---

## 9. Exactitud del contenido

- Fuente de autoridad: las **Laws of the Game de World Rugby**, en la edición vigente al escribir cada lección (laws.world.rugby). La numeración actual de referencia: 7 Ventaja, 8 Puntuación, 9 Juego sucio, 10 Fuera de juego en juego general, 11 Avant y pase adelantado, 12 Saque inicial y saques de reinicio, 14 Placaje, 15 Ruck, 16 Maul, 18 Touche, 19 Melé, 20 Golpes de castigo y free kicks, 21 Zona de ensayo.
- **Ley escrita frente a lo que se ve en la tele** *(decisión de Claude)*: se enseña la ley global vigente. Cuando una competición importante aplica una variación o un ensayo de ley (por ejemplo, la roja de 20 minutos o la protección del medio melé en la base del ruck), se añade como callout `warning` («En algunas competiciones…»), nunca como regla principal.
- **Alcance de «Fuera de juego»** *(decisión de Claude)*: la Ley 10 (juego general y patadas). El fuera de juego en ruck, maul, melé y touche se explica en su lección y se enlaza desde `related`, sin repetirlo. El constructor **verifica** esa numeración y las variaciones de ley globales vigentes antes de escribir cada lección.
- Cada lección incluye, en el resumen, un enlace a la ley correspondiente en la web de World Rugby.
- Revisión por un agente independiente de cada lección, centrada en la exactitud de las reglas, antes de darla por buena (el mismo bucle que p2l).

---

## 10. Decidido por el autor

- Público: espectadores novatos.
- Panel del árbitro en lugar del panel de código.
- v1 de 6 lecciones (puntuación, pase hacia atrás, avant, placaje y ruck, melé, fuera de juego); primer entregable: el ruck.
- Enfoque A: copiar `p2l/web` y adaptar.

## 11. Propuesto por Claude (corregible)

- Rugby union a XV y reglamento de World Rugby.
- Arco de lección «qué ves → qué pasa → por qué → gesto del árbitro».
- Catálogo por bloques de situaciones (§3.1).
- Equipos ficticios A y B identificados por dorsal; acento verde césped.
- Rutas `/rules/`, prefijo `r2l:`, licencia MIT, mismo sistema de donaciones que p2l.

## 11b. Puntos de aprobación del autor

El constructor **se detiene y pide el visto bueno del autor** en dos momentos del primer entregable: (1) el guion de pasos del ruck antes de dibujar la escena, y (2) el estilo de figuras y gestos en la página de laboratorio, antes de usarlo en lecciones. La revisión independiente de exactitud no sustituye ese visto bueno.

## 12. Queda para el constructor

- Diseño concreto de las figuras de jugador, postura y gestos (estilo coherente con el aire «pop» de p2l: contorno `--ink`, sombra `--pop-shadow`). Se recomienda una página de laboratorio sin enlazar (como `/lab/figuras/` de p2l) para iterar el estilo con el autor antes de dibujar todas las lecciones.
- Valores exactos de los tokens nuevos.
- Cómo se dibuja la parte de campo de cada escena (densidad de líneas, perspectiva del encuadre).
- Imagen OG, README y textos de portada.
