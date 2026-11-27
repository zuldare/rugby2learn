<div align="center">

<img src="web/public/og.png" alt="rugby2learn: las reglas del rugby, explicadas para quien empieza a verlo" width="760">

# rugby2learn

**Las reglas del rugby, explicadas para quien empieza a verlo.**<br>
Un curso interactivo, gratuito y de código abierto, hermano de [patterns2learn](https://github.com/zuldare/patterns2learn).

[English](README.md) · **Español**

</div>

---

## Por qué existe

Mucha gente empieza a ver rugby (el Seis Naciones, el Mundial) y se pierde: el árbitro pita y no sabe por qué, o ve un montón de jugadores en el suelo y no entiende qué pasa. rugby2learn explica **lo que estás viendo en la tele**, regla a regla, con el mismo formato que patterns2learn: lecciones cortas por pasos, un dibujo que se mueve, un cuestionario y una chuleta.

## Qué encontrarás

- 🏉 **Lecciones de unos 10 minutos** en **español e inglés**, organizadas por lo que ves en pantalla: lo básico, las faltas de cada minuto, el juego en el suelo, las fases estáticas y el árbitro.
- 🗺️ **Un campo isométrico animado.** Los jugadores se mueven paso a paso y aparecen las líneas que no se ven en la tele, como la de fuera de juego.
- 🧑‍⚖️ **El panel del árbitro.** Cada paso enseña el gesto oficial que hace el árbitro, qué significa, la ley de World Rugby que aplica y la sanción.
- ✅ **Un cuestionario y una chuleta imprimible** con los gestos de la lección, para tenerla en el sofá durante el partido.
- 🎨 **Tres temas** (papel, blueprint y oscuro), navegación con teclado, descripciones para lectores de pantalla y respeto a la preferencia de movimiento reducido.

**Versión 1:** Placaje y ruck ya está disponible. Le siguen Cómo se puntúa, El pase hacia atrás, Avant, Fuera de juego y Melé.

## Cómo está hecho

Es un sitio estático en [Astro](https://astro.build) con TypeScript estricto. El motor de animación no usa librerías: cada lección son datos (jugadores sobre el campo y lo que cambia en cada paso) y un pequeño reproductor anima la diferencia entre un paso y el siguiente.

```mermaid
classDiagram
    direction LR
    class Scene {
      frame: PitchFrame
      entities: Entity[]
      steps: SceneStep[]
    }
    class SceneStep {
      visible: string[]
      highlight: string[]
      moves: Move[]
      referee: RefereeRef
    }
    class Snapshot {
      <<build>>
      posición y postura de cada entidad
    }
    class LessonPlayer {
      <<navegador>>
      goTo(step)
    }
    Scene "1" *-- "6..10" SceneStep
    SceneStep ..> Snapshot : resolveSnapshots()
    LessonPlayer ..> Snapshot : anima entre snapshots
```

Igual que patterns2learn, está construido con [Claude Code](https://claude.com/claude-code) como compañero: [diseño](docs/superpowers/specs/2026-11-27-rugby2learn-design.md), [plan](docs/superpowers/plans/2026-11-27-ruck-vertical-slice.md), [ADRs](docs/adr) y un guion revisado contra el reglamento antes de dibujar cada lección.

<details>
<summary><strong>Para desarrolladores</strong></summary>

### Estructura

- `web/src/content/lessons/<slug>/`: `scene.ts` (campo, jugadores y pasos) más `es.md` y `en.md` (texto de cada paso, resumen y cuestionario).
- `web/src/engine/`: proyección isométrica, campo, figuras, gestos del árbitro, snapshots y reproductor.
- `web/src/lib/`: carga y validación de lecciones, catálogo, leyes y progreso.
- `docs/`: diseño, planes, ADRs y guiones de las lecciones.

### Comandos

Las herramientas (Node 26 y pnpm 12) están fijadas con [mise](https://mise.jdx.dev):

```bash
mise install
cd web
pnpm install
pnpm dev          # http://localhost:4321
pnpm test         # tests unitarios (vitest)
pnpm check        # astro check (tipos)
pnpm build        # build estático en dist/ (valida cada lección)
pnpm test:e2e     # Playwright (en local usa /usr/bin/chromium)
```

### Lo que valida el build

- Los pasos de `es.md` y `en.md` coinciden con los de la escena.
- Cada jugador tiene equipo y dorsal (1–15), sin dorsales repetidos en un mismo equipo.
- Los movimientos solo afectan a entidades visibles y quedan dentro del encuadre.
- Cada gesto existe en el catálogo.
- El número de cada ley coincide con su clave (por ejemplo, `ruck` es la 15).
- Las reglas relacionadas existen en el catálogo.

### Despliegue (Vercel)

Desde `web/` (Root Directory `web`, ver `web/vercel.json`). Node 26 se selecciona con `engines.node`.

</details>

## Referencias

- **La fuente:** World Rugby, [*Laws of the Game*](https://passport.world.rugby/laws-of-the-game/). Cada lección se contrasta con la edición vigente y los gestos siguen las [señales oficiales del árbitro](https://passport.world.rugby/laws-of-the-game/match-official-signals/primary-referee-signals/).
- **Proyecto hermano:** [patterns2learn](https://github.com/zuldare/patterns2learn), patrones de diseño explicados del mismo modo.

Los equipos de las lecciones son ficticios. rugby2learn no está afiliado a World Rugby ni a ninguna federación o club.

## Sobre mí

Soy Jaime Hernández, ingeniero de backend al que le gusta demasiado la teoría y que disfruta todavía más explicándola.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-jaimehernandezortiz-0a66c2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jaimehernandezortiz)
[![GitHub](https://img.shields.io/badge/GitHub-zuldare-1c1f1a?logo=github&logoColor=white)](https://github.com/zuldare)
[![Invítame a un café](https://img.shields.io/badge/Inv%C3%ADtame_a_un_caf%C3%A9-PayPal-5aa646?logo=paypal&logoColor=white)](https://paypal.me/binauraljames)

## Licencia

[MIT](LICENSE) © 2026 Jaime Hernández
