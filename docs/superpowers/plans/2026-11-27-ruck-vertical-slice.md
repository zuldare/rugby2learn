# rugby2learn: lección vertical del ruck — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Copiar el sitio de patterns2learn, quitarle todo lo de código y convertirlo en rugby2learn con una lección completa («Placaje y ruck»): campo isométrico con jugadores que se mueven, panel del árbitro, quiz y chuleta, en es/en.

**Architecture:** Astro estático en `web/`, copiado de `/home/zuldare/Projects/patterns2learn/web` (en adelante **p2l**). Cada lección es `scene.ts` + `es.md` + `en.md`. Los pasos declaran solo lo que cambia (`moves`). En build se pliegan en un snapshot completo por paso, que va al HTML; la isla `LessonPlayer` anima la diferencia entre snapshots. El panel de código se sustituye por `RefereePanel`.

**Tech Stack:** Astro 7, TypeScript estricto, Vitest + happy-dom, Playwright, pnpm 12, Node 26 (mise). Sin Java, sin Shiki, sin Mermaid en runtime.

**Spec:** `docs/superpowers/specs/2026-11-27-rugby2learn-design.md` (léelo entero; todo lo que no cambie se hereda de `p2l/docs/spec.md`).

## Global Constraints

- Rugby union a XV; autoridad: *Laws of the Game* de World Rugby, edición vigente. Variaciones de competición solo como callout `warning`.
- Rutas: `/{lang}/rules/{slug}/` y `/{lang}/rules/{slug}/cheatsheet/`; locales `es`, `en`; mismo slug en los dos.
- Prefijo de `localStorage`: `r2l:` (`r2l:progress`, `r2l:theme`, `r2l:tree`).
- Lección: 6–10 pasos; quiz: 3–5 preguntas; cada paso con `@describe:` en es y en.
- Callouts: `seen`, `key-idea`, `referee`, `warning`.
- Sin marcas reales: ni escudos, ni logo de World Rugby, ni nombres de jugadores reales. Equipos ficticios `a` y `b`, identificados por dorsal 1–15.
- Contraste WCAG AA en los tres temas (`paper`, `blueprint`, `dark`); `--team-a`/`--team-b` ≥ 3:1 sobre `--pitch`, y los equipos se distinguen también sin color.
- `prefers-reduced-motion: reduce` → sin tweens: posiciones finales directas.
- Contenido original: no copiar textos ni diagramas de otras webs ni vídeos.
- Licencia MIT; Vercel con Root Directory `web`; Vercel Web Analytics.
- Git trunk-based en `main`, commits pequeños con la línea `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No crear repo remoto ni proyecto en Vercel sin confirmación del autor.
- **Dos puntos de parada obligatorios** (spec §11b): Task 9 (estilo de figuras y gestos) y Task 10 (guion del ruck). No se sigue sin el visto bueno explícito del autor.

## Review Focus

1. **Saltar directamente a un paso** (tecla `End`, clic en la barra de pasos, recarga con progreso guardado): las posiciones deben ser las del snapshot de ese paso, no un estado intermedio. Test en Task 7.
2. **Movimiento reducido con `moves`:** con `reducedMotion: true`, tras `goTo(n)` cada jugador está ya en su posición final y no queda ningún tween vivo. Test en Task 7.
3. **Cambios rápidos de paso mientras se anima:** tras `next(); next(); prev()` seguidos, el DOM muestra exactamente el snapshot del último paso pedido y el balón no se queda a medio arco. Test en Task 7.
4. **Paso sin `referee`:** el panel del árbitro se oculta (sin caja vacía); con `law` pero sin `signal`, se muestra solo la ley. Test en Task 8.
5. **Móvil a 360 px:** la escena del campo y el panel del árbitro no provocan scroll horizontal. Test e2e en Task 12.

---

## Estructura de ficheros

```
rugby2learn/
├── .mise.toml                       # node 26, pnpm 12.21.0 (sin java)
├── .github/workflows/ci.yml         # solo el job web
├── LICENSE                          # MIT, © 2026 Jaime Hernández
├── README.md / README.es.md
└── web/
    ├── src/engine/
    │   ├── types.ts                 # modelo nuevo (Task 3)
    │   ├── snapshots.ts             # resolveSnapshots (Task 3)
    │   ├── iso.ts, tween.ts         # sin cambios
    │   ├── figures.ts               # jugador, árbitro, balón, línea, zona (Task 6)
    │   ├── pitch.ts                 # césped y líneas pintadas (Task 6)
    │   ├── render.ts                # renderScene sin links/packets (Task 6)
    │   ├── player.ts                # LessonPlayer con moves y arcos (Task 7)
    │   └── signals.ts               # catálogo de gestos en SVG (Task 8)
    ├── src/lib/
    │   ├── lessons.ts               # loadLesson/resolveSteps sin snippets (Task 2-3)
    │   ├── validate.ts              # reglas nuevas (Task 4)
    │   ├── lesson-text.ts           # callouts y recap nuevos (Task 4)
    │   ├── laws.ts                  # LAWS (Task 4)
    │   └── catalog.ts               # catálogo rugby (Task 5)
    ├── src/components/RefereePanel.astro   # (Task 8)
    ├── src/pages/[lang]/rules/[slug].astro, [slug]/cheatsheet.astro  # (Task 5, 11)
    ├── src/pages/lab/figuras.astro  # laboratorio de figuras (Task 9)
    └── src/content/lessons/tackle-ruck/{scene.ts, es.md, en.md}     # (Task 11)
```

---

### Task 1: Copiar p2l y dejarlo en verde con el nombre nuevo

**Files:**
- Create (copia): `web/**` desde `p2l/web`, `.mise.toml`, `LICENSE`, `.github/workflows/ci.yml`
- Modify: `web/package.json`, `web/src/lib/progress.ts`, `web/src/lib/theme.ts`, `web/src/scripts/tree-folds.ts`, `web/src/layouts/BaseLayout.astro`, `web/src/layouts/LessonLayout.astro`, `web/src/pages/lab/figuras.astro`

**Interfaces:**
- Produces: un sitio que compila y pasa los tests con solo la fixture `__fixtures__/demo`.

- [ ] **Step 1: Copiar** con `rsync -a --exclude node_modules --exclude dist --exclude .astro --exclude .p2l-tools --exclude test-results --exclude playwright-report --exclude '*.log' ../patterns2learn/web/ web/`. Copiar `LICENSE` y `.github/workflows/ci.yml`. **No copiar** `.github/FUNDING.yml`, `docs/`, `examples/`, `.playwright-mcp/`.
- [ ] **Step 2: Borrar las 23 lecciones GoF:** todo `web/src/content/lessons/*` salvo `__fixtures__/`.
- [ ] **Step 3: Renombrar.** `package.json` `name: "rugby2learn-web"`; las claves `p2l:progress`, `p2l:theme` y `p2l:tree` pasan a `r2l:*` en todos los ficheros donde aparecen (`grep -rn "p2l:" web/src`). La variable `P2L_FIXTURES` pasa a `R2L_FIXTURES` (en `lessons.ts`, `vitest.config.ts` y cualquier script). `.mise.toml` queda sin `java`. En `ci.yml`, borrar el job `examples`.
- [ ] **Step 4: Ajustar los tests que dependían de lecciones GoF concretas** (`catalog.test.ts`, `pages.test.ts`, `lessons.test.ts` y los e2e `lesson`, `cheatsheet`, `diagrams`, `mobile`) para que usen la fixture `demo` o se salten con `test.skip` y un comentario `// rehecho en Task 12`. Ningún test se borra todavía.
- [ ] **Step 5: Verificar**
  Run: `cd web && pnpm install && pnpm test && pnpm check && pnpm build`
  Expected: todo pasa; `grep -rn "p2l" web/src` sin resultados salvo comentarios históricos.
- [ ] **Step 6: Commit** `chore: copiar web de patterns2learn y renombrar a rugby2learn`

### Task 2: Quitar el camino del código

**Files:**
- Delete: `web/src/lib/snippets.ts`, `web/src/lib/highlight.ts`, `web/src/lib/structure.ts`, `web/src/components/CodePanel.astro`, `web/src/components/RunItLink.astro`, `web/src/scripts/uml.ts`, `web/src/styles/code.css`, `web/tests/unit/snippets.test.ts`, `web/tests/unit/highlight.test.ts`, `web/tests/unit/structure.test.ts`, `web/tests/e2e/diagrams.spec.ts`
- Modify: `web/src/lib/lessons.ts`, `web/src/lib/validate.ts`, `web/src/engine/types.ts`, `web/src/layouts/LessonLayout.astro`, `web/src/pages/[lang]/patterns/[slug]/cheatsheet.astro`, `web/src/styles/tokens.css`, `web/package.json`, fixture `demo/scene.ts`

**Interfaces:**
- Produces: `loadLesson(slug): Promise<Lesson>` sin el campo `snippets`; `validateLesson(slug, scene, texts): string[]` (tres parámetros).

- [ ] **Step 1: Quitar de `validate.test.ts`** los casos de snippet, y cambiar las llamadas a `validateLesson` a tres argumentos. Run `pnpm test` → FAIL (la firma aún tiene cuatro).
- [ ] **Step 2: Implementar:** borrar los ficheros listados; quitar `examplesRoot`, la carga de snippets, `isSafeSnippetPath`, `SnippetRef`, `code`, `snippet` en `ResolvedStep`, `Lesson.snippets`; quitar las dependencias `shiki` y `mermaid` de `package.json`; quitar los tokens `--syntax-*` y `--code-hl` de `tokens.css`; quitar `CodePanel`, `RunItLink` y el bloque UML/código de la lección y la chuleta. Quitar `code` de la fixture.
- [ ] **Step 3: Verificar** `pnpm install && pnpm test && pnpm check && pnpm build` → PASS; `grep -rniE "snippet|shiki|mermaid|examples/" web/src` → vacío.
- [ ] **Step 4: Commit** `refactor: quitar panel de código, snippets y UML`

### Task 3: Modelo de rugby y plegado de snapshots

**Files:**
- Modify: `web/src/engine/types.ts`, `web/src/lib/lessons.ts`, fixture `web/src/content/lessons/__fixtures__/demo/{scene.ts,es.md,en.md}`
- Create: `web/src/engine/snapshots.ts`, `web/tests/unit/snapshots.test.ts`

**Interfaces:**
- Produces (en `types.ts`, sustituyendo los tipos de p2l equivalentes):

```ts
export type Category = 'basics' | 'common-fouls' | 'ground' | 'set-pieces' | 'referee';
export type EntityKind = 'player' | 'referee' | 'ball' | 'line' | 'zone';
export type Team = 'a' | 'b';
export type Pose = 'standing' | 'bound' | 'ground';
export type Outcome = 'penalty' | 'free-kick' | 'scrum' | 'lineout' | 'play-on' | 'advantage-played';
export type Card = 'yellow' | 'red';
/** Coordenadas en metros: x a lo largo del campo (0 = línea de ensayo del equipo a), y a lo ancho (0–70). 1 unidad de rejilla = 1 m. */
export type IsoPoint = { x: number; y: number; z?: number };
export type Entity = {
  id: string; kind: EntityKind; label?: string; pos: IsoPoint; to?: IsoPoint;
  team?: Team; number?: number; pose?: Pose; tone: Tone;
};
export type Move = { entity: string; pos?: IsoPoint; to?: IsoPoint; pose?: Pose; arc?: boolean };
export type LawRef = { number: number; key: LawKey };          // LawKey de lib/laws.ts (Task 4)
export type RefereeRef = { signal?: SignalName; law?: LawRef; outcome?: Outcome; card?: Card }; // SignalName de engine/signals.ts (Task 8)
export type SceneStep = { id: string; visible: string[]; highlight: string[]; moves: Move[]; referee?: RefereeRef };
export type PitchFrame = { from: IsoPoint; to: IsoPoint };
export type Scene = { frame: PitchFrame; entities: Entity[]; steps: SceneStep[] };
export type EntityState = { pos: IsoPoint; to?: IsoPoint; pose?: Pose };
export type Snapshot = Record<string, EntityState>;
export type Recap = { why: string; who: string[]; allowed: string[]; notAllowed: string[]; related: string[] };
export type ResolvedStep = SceneStep & { text: StepText; snapshot: Snapshot; arcs: string[] };
```

Hasta Task 4 y Task 8, `LawKey` y `SignalName` pueden declararse como `string` provisional en `types.ts`; esas tasks los estrechan.

- `resolveSnapshots(scene: Scene): Snapshot[]` en `engine/snapshots.ts`: un snapshot por paso, en orden.
- `resolveSteps(lesson, lang): ResolvedStep[]` rellena `snapshot` y `arcs` (ids de las entidades cuyo `move` de ese paso tiene `arc: true`).

- [ ] **Step 1: Escribir los tests que fallan** en `snapshots.test.ts`:

```ts
test('step 0 starts from entity.pos and applies its own moves', ...)
// entities: p1 at {x:10,y:20}; step0 moves p1 → {x:12,y:20}
// expect(resolveSnapshots(scene)[0].p1.pos).toEqual({x:12,y:20})
test('moves accumulate: an entity keeps its last position in later steps', ...)
// step1 has no move for p1 → expect(snaps[1].p1.pos).toEqual({x:12,y:20})
test('pose and line end (to) fold independently of pos', ...)
// step1 moves p1 {pose:'ground'} → pos unchanged, pose 'ground'; line l1 {to:{x:30,y:70}} → to updated, pos unchanged
test('every entity appears in every snapshot, visible or not', ...)
test('snapshots are independent objects (mutating one does not affect the next)', ...)
```

- [ ] **Step 2: Run** `pnpm test snapshots` → FAIL (`resolveSnapshots` not defined).
- [ ] **Step 3: Implementar** `resolveSnapshots` (copia profunda por paso: `structuredClone` del anterior y luego aplicar los moves) y actualizar `types.ts`, `resolveSteps` y la fixture `demo` al modelo nuevo: 2 jugadores, 1 balón y 6 pasos, con un `arc: true`. Tipos de recap y frontmatter de la fixture en el formato nuevo.
- [ ] **Step 4: Run** `pnpm test && pnpm check` → los tests de snapshots pasan. Los de `render`, `player` y `figures` aún usan el modelo viejo: márcalos `test.skip` con `// rehecho en Task 6/7`. `pnpm check` puede fallar solo en `render.ts`, `player.ts`, `figures.ts` e `icons.ts`; anota los errores, se arreglan en Task 6/7.
- [ ] **Step 5: Commit** `feat: modelo de rugby y plegado de moves en snapshots`

### Task 4: Validador, leyes, callouts y recap

**Files:**
- Create: `web/src/lib/laws.ts`
- Modify: `web/src/lib/validate.ts`, `web/src/lib/lesson-text.ts`, `web/src/i18n/{es,en}.ts`, `web/tests/unit/validate.test.ts`, `web/tests/unit/lesson-text.test.ts`, `web/src/styles/lesson.css`

**Interfaces:**
- Produces:

```ts
// lib/laws.ts
export const LAWS = {
  advantage: 7, scoring: 8, 'foul-play': 9, offside: 10, 'knock-on': 11, restarts: 12,
  tackle: 14, ruck: 15, maul: 16, lineout: 18, scrum: 19, 'penalty-free-kick': 20, 'in-goal': 21,
} as const;
export type LawKey = keyof typeof LAWS;
export function isLawKey(v: unknown): v is LawKey;
```

  Textos i18n: `law.<key>` (nombre de la ley), `outcome.<Outcome>` y `card.<Card>`, en es y en. Esto obliga a ampliar `UiKey`; si las claves con punto no encajan en el `typeof en`, usa camelCase (`lawRuck`, `outcomePenalty`…) y documenta el mapeo con un helper `lawLabel(lang, key)`, `outcomeLabel(lang, o)`, `cardLabel(lang, c)` en `lib/laws.ts`.

- [ ] **Step 1: Tests que fallan en `validate.test.ts`**, uno por regla del spec §8.3 y con el texto de error exacto:
  - `step "x" law ruck must be number 15 (got 14)` cuando `law.number !== LAWS[key]`
  - `step "x" has unknown law "foo"`
  - `step "x" has unknown signal "foo"` (usar un stub de `isSignalName` hasta Task 8: acepta `['penalty']`)
  - `step "x" moves entity "p9" which is not visible`
  - `step "x" moves unknown entity "zz"`
  - `entity "p1" at step "x" is outside frame` (posición resuelta fuera de `frame.from`–`frame.to`)
  - `entity "l1" (line) needs "to"` y `entity "p1" (player) cannot have "to"`
  - `entity "p1" (player) needs team and number 1..15`; `entity "b" (ball) cannot have team/number`
  - `duplicate number 9 in team a`
  - `recap.related "foo" is not in the catalog` (recibe el catálogo como parámetro; ver Task 5)
- [ ] **Step 2: Tests que fallan en `lesson-text.test.ts`:** `> [!seen]`, `> [!key-idea]`, `> [!referee]` y `> [!warning]` generan `<aside class="callout callout--seen">` y equivalentes; `> [!spring]` ya no se reconoce (queda como blockquote normal). `validateFrontmatter` exige `recap.why` (string) y `recap.who`, `recap.allowed`, `recap.notAllowed`, `recap.related` (listas), con el mensaje `must be an object with why, who, allowed, notAllowed, related`. `level` sigue existiendo.
- [ ] **Step 3: Run** `pnpm test validate lesson-text` → FAIL.
- [ ] **Step 4: Implementar.** Firma nueva: `validateLesson(slug: string, scene: Scene, texts: Record<Locale, LessonText>, catalogSlugs: ReadonlySet<string>): string[]`. Usa `resolveSnapshots` para la regla del frame. Quitar la validación de iconos y links. Estilos de `callout--seen` y `callout--referee` en `lesson.css` (reusar los de `problem` y `spring`). Los textos `law.*`, `outcome.*` y `card.*` en i18n; nombres de ley en español: Ventaja, Puntuación, Juego sucio, Fuera de juego, Avant y pase adelantado, Saques de reinicio, Placaje, Ruck, Maul, Touche, Melé, Golpe de castigo y free kick, Zona de ensayo.
- [ ] **Step 5: Run** `pnpm test validate lesson-text` → PASS.
- [ ] **Step 6: Commit** `feat: validador de rugby, leyes y callouts nuevos`

### Task 5: Catálogo, categorías, rutas `/rules/` y portada

**Files:**
- Modify: `web/src/lib/catalog.ts`, `web/src/components/CourseTree.astro`, `web/src/pages/[lang]/index.astro`, `web/src/i18n/{es,en}.ts`, `web/src/components/Seo.astro`, `web/astro.config.mjs` (si el sitemap filtra rutas), `web/tests/unit/catalog.test.ts`, `web/tests/unit/pages.test.ts`, `web/src/config.ts`
- Move: `web/src/pages/[lang]/patterns/` → `web/src/pages/[lang]/rules/`

**Interfaces:**
- Produces:

```ts
export interface CatalogEntry { slug: string; category: Category; name: Record<Locale, string> }
export const CATALOG: readonly CatalogEntry[];
export const START_HERE: readonly string[] = ['scoring', 'pass-backwards', 'knock-on', 'tackle-ruck', 'offside', 'scrum'];
export function catalogGroups(lessons: Lesson[], lang: Locale): { cat: Category; items: CatalogItem[] }[];
export const catalogSlugs: ReadonlySet<string>;
```

  Catálogo (slug: es / en), en este orden y por categoría:
  - `basics`: `scoring` Cómo se puntúa / How scoring works · `pitch-positions` El campo y las posiciones / The pitch and positions · `pass-backwards` El pase hacia atrás / Passing backwards
  - `common-fouls`: `knock-on` Avant / Knock-on · `forward-pass` Pase adelantado / Forward pass · `offside` Fuera de juego / Offside · `high-tackle` Placaje alto y juego peligroso / High tackles and dangerous play
  - `ground`: `tackle-ruck` Placaje y ruck / Tackle and ruck · `maul` Maul / Maul
  - `set-pieces`: `scrum` Melé / Scrum · `lineout` Touche / Lineout · `restarts` Saque inicial y de 22 / Kick-offs and restarts
  - `referee`: `penalty-free-kick` Golpe de castigo y free kick / Penalty and free kick · `advantage` Ventaja / Advantage · `cards-tmo` Tarjetas y TMO / Cards and TMO

  Nombres de categoría en i18n: Lo básico / The basics · Faltas que ves cada minuto / Fouls you see every minute · El juego en el suelo / The game on the ground · Fases estáticas / Set pieces · El árbitro / The referee.

- [ ] **Step 1: Tests que fallan:** `catalog.test.ts`: 15 entradas, slugs únicos, cada slug de `START_HERE` está en `CATALOG`, cada entrada tiene nombre en es y en, y `catalogGroups([], 'es')` devuelve 5 grupos en el orden de arriba con todos los items «próximamente». `pages.test.ts`: las rutas generadas son `/{lang}/rules/{slug}/`.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implementar.** Mover las páginas a `rules/`; enlaces, `canonical`, `hreflang` y sitemap con `/rules/`. Portada: textos de presentación de rugby2learn (borrador; el autor los revisa en Task 13), bloque «Empieza aquí» desde `START_HERE` y árbol completo. `config.ts`: nombre del sitio `rugby2learn` y lema «Las reglas del rugby, explicadas para quien empieza a verlo» / «Rugby rules, explained for new fans». `loadLesson` pasa `catalogSlugs` a `validateLesson`.
- [ ] **Step 4: Run** `pnpm test && pnpm build` → PASS (el build solo genera la fixture si `R2L_FIXTURES=1`).
- [ ] **Step 5: Commit** `feat: catálogo de rugby, rutas /rules/ y portada`

### Task 6: Tokens, campo y figuras (render estático)

**Files:**
- Modify: `web/src/styles/tokens.css`, `web/src/styles/engine.css`, `web/src/engine/figures.ts`, `web/src/engine/render.ts`, `web/tests/unit/contrast.test.ts`, `web/tests/unit/render.test.ts`, `web/tests/unit/figures.test.ts`
- Create: `web/src/engine/pitch.ts`
- Delete: `web/src/engine/icons.ts`, `web/tests/unit/icons.test.ts`

**Interfaces:**
- Consumes: `Scene`, `Snapshot`, `resolveSnapshots` (Task 3).
- Produces:

```ts
// pitch.ts — líneas reales del campo en metros (x: 0 ensayo propio, 22, 40 (10 m), 50, 60, 78, 100 ensayo rival; y: 0–70, líneas de 5 m y 15 m discontinuas)
export function pitchMarkup(frame: PitchFrame): string;
// figures.ts
export function figureMarkup(e: Entity, state: EntityState): string;   // <g class="fig fig--player team-a pose-ground" data-id=…>
export function figureBox(e: Entity, state: EntityState): Box;         // caja en pantalla para el encuadre
// render.ts
export type RenderOptions = { step?: number; label?: string; describedBy?: string };
export function renderScene(scene: Scene, opts?: RenderOptions): string;
```

  `renderScene` incrusta `data-snapshots` (JSON de `resolveSnapshots(scene)`, solo `pos`, `to` y `pose`) en el `<svg>` para que el player no recalcule. Cada figura se posiciona con `transform="translate(sx sy)"` sobre `project(pos)`, de modo que moverla es cambiar el `transform`. Las líneas y zonas usan `pos`/`to` proyectados. Orden de pintado: `depth` como en p2l. Tokens nuevos en los tres temas: `--pitch`, `--pitch-line`, `--team-a`, `--team-b`, `--offside`; acento verde césped en lugar del verde Spring.

  Figuras **provisionales y simples** (el estilo final se decide en Task 9): jugador = cilindro/peón isométrico con el dorsal; equipo `a` relleno liso, equipo `b` relleno con rayas horizontales (patrón SVG) para distinguirlos sin color; `bound` agachado (más bajo e inclinado), `ground` tumbado. Árbitro en `--ink` con silbato. Balón: elipse. Línea `--offside`: discontinua con etiqueta.

- [ ] **Step 1: Tests que fallan.** `contrast.test.ts`: por tema, `--team-a` y `--team-b` ≥ 3 sobre `--pitch`; `--pitch-line` ≥ 3 sobre `--pitch`; `--offside` ≥ 3 sobre `--pitch`; `--ink` ≥ 4.5 sobre `--team-a` y `--team-b` (el dorsal se lee). `render.test.ts`: el SVG contiene una figura por entidad con `data-id`; `data-snapshots` parsea a un array con tantos elementos como pasos; con `{step: 2}`, las figuras no visibles en ese paso llevan `is-hidden` y su `transform` es el del snapshot 2; las líneas del campo fuera de `frame` no se dibujan. `figures.test.ts`: los equipos `a` y `b` generan clases distintas y el `b` referencia el patrón de rayas; `pose-ground` y `pose-bound` cambian la clase y la caja.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implementar.** Quitar de `render.ts` todo lo de links, packets, pills de paquete y `TWIN_OFFSET`; conservar `fitViewBox`, `parseBox`, `escapeXml`, `MARGIN` y la lógica de encuadre por paso.
- [ ] **Step 4: Run** `pnpm test && pnpm check` → PASS salvo `player.ts` (Task 7).
- [ ] **Step 5: Commit** `feat: campo isométrico, figuras de rugby y tokens nuevos`

### Task 7: LessonPlayer con movimiento

**Files:**
- Modify: `web/src/engine/player.ts`, `web/tests/unit/player.test.ts`, `web/src/scripts/lesson.ts`

**Interfaces:**
- Consumes: el SVG de `renderScene` (con `data-snapshots` y `data-id` por figura); `tween()` de `tween.ts`.
- Produces: `new LessonPlayer(root: HTMLElement, scene: Scene, opts?: LessonPlayerOptions)` con la misma API pública que p2l (`goTo`, `next`, `prev`, `index`, `destroy`, `onStep`). Constantes `MOVE_MS = 700` y `ZOOM_MS = 450`; `ARC_HEIGHT = 1.5` (metros de altura en el punto medio de un pase con `arc`).

  `goTo(i)`: cancela los tweens (contador de generación, como p2l), aplica las clases de visibilidad y resaltado de `steps[i]` y anima cada figura del transform del snapshot de origen al del snapshot `i`. Origen = posición actual en pantalla. Las entidades en `arcs` del paso siguen una parábola en `z`. Si `i` no es contiguo al paso actual, no hay arco: se anima en línea recta. Reencuadre igual que p2l.

- [ ] **Step 1: Tests que fallan** (happy-dom, escena de la fixture renderizada con `renderScene`):
  - `goTo(3) with reducedMotion places every figure at snapshot 3 immediately` (compara `transform` con la proyección del snapshot 3)
  - `jumping from 0 to 5 ends exactly at snapshot 5` (avanzando timers falsos `MOVE_MS`)
  - `next(); next(); prev() mid-animation leaves the DOM at snapshot 1 with no running tween` (Review Focus 3)
  - `ball with arc reaches the destination and its z is 0 at both ends`
  - `keyboard ← → Home End still work` (se conserva el test de p2l)
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implementar.** Borrar todo lo de packets.
- [ ] **Step 4: Run** `pnpm test && pnpm check` → todo PASS, sin `test.skip` pendientes de Task 6/7.
- [ ] **Step 5: Commit** `feat: el reproductor anima jugadores y balón entre snapshots`

### Task 8: Gestos del árbitro y RefereePanel

**Files:**
- Create: `web/src/engine/signals.ts`, `web/src/components/RefereePanel.astro`, `web/tests/unit/signals.test.ts`
- Modify: `web/src/engine/types.ts` (`SignalName`), `web/src/lib/validate.ts` (quitar el stub), `web/src/layouts/LessonLayout.astro`, `web/src/scripts/lesson.ts`, `web/src/i18n/{es,en}.ts`, `web/src/styles/lesson.css`, `web/tests/unit/pages.test.ts`

**Interfaces:**
- Produces:

```ts
export const SIGNALS = ['penalty', 'free-kick', 'advantage', 'tackler-not-releasing', 'not-releasing', 'hands-in-ruck', 'side-entry', 'offside-ruck'] as const;
export type SignalName = (typeof SIGNALS)[number];
export function isSignalName(v: unknown): v is SignalName;
export function signalMarkup(name: SignalName): string; // <svg viewBox="0 0 120 160" role="img"> figura del árbitro, solo tokens
```

  i18n por gesto: `signal.<name>.title` y `signal.<name>.desc` (qué hace el árbitro con los brazos), en es y en (o camelCase como en Task 4). **Antes de dibujar, verificar cada gesto** con los gestos oficiales del árbitro de World Rugby (laws.world.rugby, sección *Referee signals*). Si un gesto no existe tal cual, se quita de `SIGNALS` y se anota en el commit.

  `RefereePanel.astro` (props `lang`, `steps: ResolvedStep[]`): un bloque por paso (oculto salvo el actual, como `StepPanel`), con la estructura del boceto del spec §5.1: gesto, título, descripción, `Ley N · nombre` y `Sanción: outcome` (+ tarjeta si hay). Sin `referee`: el bloque lleva `hidden` y el contenedor del panel también, si el paso actual no tiene nada. Con `law` y sin `signal`: solo la línea de la ley. Plegable en móvil con el mecanismo del antiguo `CodePanel` (botones «Ver árbitro» / «Ocultar árbitro»).

- [ ] **Step 1: Tests que fallan.** `signals.test.ts`: cada `SignalName` produce un SVG no vacío sin colores literales (regex `/#[0-9a-f]{3,6}/i` no aparece) y con texto i18n en es y en. `pages.test.ts` (render de la fixture): un paso con `referee.signal` muestra el SVG del gesto y `Ley 15 · Ruck`; un paso sin `referee` tiene su bloque con `hidden`; un paso con solo `law` no tiene SVG (Review Focus 4).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implementar** con dibujos provisionales (figura de palitos con contorno `--ink`; el estilo final, en Task 9). Añadir a la fixture un paso con gesto, uno solo con ley y uno sin nada.
- [ ] **Step 4: Run** `pnpm test && pnpm check && R2L_FIXTURES=1 pnpm build` → PASS.
- [ ] **Step 5: Commit** `feat: gestos del árbitro y panel del árbitro`

### Task 9: Laboratorio de figuras — ⛔ PARADA: visto bueno del autor

**Files:**
- Modify: `web/src/pages/lab/figuras.astro` (sin enlazar, `noindex`), `web/tests/e2e/lab.spec.ts`, `web/src/engine/figures.ts`, `web/src/engine/signals.ts`, `web/src/styles/engine.css`
- Create: `docs/adr/0001-figuras-rugby.md`

- [ ] **Step 1:** La página `/lab/figuras/` muestra, en los tres temas (selector `?theme=`): un trozo de campo con una situación de ruck (3+3 jugadores en las tres posturas, árbitro, balón, línea de fuera de juego) y la rejilla con los 8 gestos. Proponer **dos estilos** lado a lado: (A) «peón» geométrico continuista con el aire pop de p2l (contorno `--ink`, `--pop-shadow`) y (B) silueta humana simplificada.
- [ ] **Step 2:** `lab.spec.ts`: la página carga sin errores de consola en los tres temas y tiene `noindex`. Run `pnpm test:e2e --project desktop lab` → PASS.
- [ ] **Step 3: PARAR.** Hacer capturas de los dos estilos en los tres temas (Playwright) y pedir al autor que elija o pida cambios. **No seguir hasta tener su respuesta.**
- [ ] **Step 4:** Aplicar el estilo elegido a `figures.ts` y `signals.ts`, retirar el no elegido del laboratorio y escribir el ADR 0001 (contexto, opciones, decisión), con el formato del ADR 0001 de p2l.
- [ ] **Step 5:** `pnpm test && pnpm test:e2e --project desktop lab` → PASS. Commit `feat: estilo de figuras y gestos (ADR 0001)`

### Task 10: Guion del ruck — ⛔ PARADA: visto bueno del autor

**Files:**
- Create: `docs/lessons/tackle-ruck-guion.md`

- [ ] **Step 1: Verificar las leyes 14 (Placaje) y 15 (Ruck)** en laws.world.rugby, edición vigente, y anotar al principio del guion la fecha de consulta y las definiciones que se usan, parafraseadas (no copiadas).
- [ ] **Step 2: Escribir el guion** a partir del boceto del spec §4.1 (8 pasos). Por paso: id (kebab-case), título es/en, qué se ve en el campo (jugadores con dorsal, qué se mueve), el texto en 2–4 frases, el callout si lo hay, y `referee` (gesto, ley, sanción) si aplica. Más: el recap (`why`, `who`, `allowed`, `notAllowed`, `related`: `offside`, `maul`, `penalty-free-kick`) y 4 preguntas de quiz con explicación. Variaciones de competición (por ejemplo la protección del 9 en la base del ruck), solo como `warning`.
- [ ] **Step 3: Revisión independiente de exactitud:** un agente nuevo lee el guion junto con las leyes 14 y 15 y lista los errores de reglas. Corregirlos todos.
- [ ] **Step 4: PARAR.** Pasar el guion al autor. **No dibujar la escena hasta tener su visto bueno.** Aplicar sus cambios.
- [ ] **Step 5: Commit** `docs: guion de la lección Placaje y ruck`

### Task 11: Lección «Placaje y ruck» y chuleta

**Files:**
- Create: `web/src/content/lessons/tackle-ruck/{scene.ts,es.md,en.md}`
- Modify: `web/src/pages/[lang]/rules/[slug]/cheatsheet.astro`, `web/src/styles/print.css`, `web/src/layouts/LessonLayout.astro` (recap)

**Interfaces:**
- Consumes: todo lo anterior; el guion aprobado de Task 10.

- [ ] **Step 1: Escribir la lección** tal como está el guion aprobado: `category: 'ground'`, `frame` con un trozo de unos 25 × 20 m alrededor del ruck, dorsales realistas (el placado es un 12 del equipo a; el 9 aparece para jugar el balón) y la línea de fuera de juego movida a mano en cada paso para que coincida con el último pie de cada equipo.
- [ ] **Step 2: Recap en la lección:** el bloque final muestra `why`, `who`, «Se puede» (`allowed`), «No se puede» (`notAllowed`) y los enlaces `related` (si la lección no existe, el nombre del catálogo con «Próximamente», sin enlace). En el resumen, un enlace a la ley en World Rugby.
- [ ] **Step 3: Chuleta:** título, `why`, mini-campo del último paso, se puede / no se puede, y los gestos del árbitro que aparecen en la lección con su significado. Se imprime en una sola página A4 (`print.css`).
- [ ] **Step 4: Run** `pnpm test && pnpm check && pnpm build` → PASS (el validador acepta la lección real). Revisar a ojo `pnpm dev` en `/es/rules/tackle-ruck/` y `/en/…`, recorriendo los pasos.
- [ ] **Step 5: Commit** `feat: lección Placaje y ruck`

### Task 12: Tests e2e de la lección

**Files:**
- Modify: `web/tests/e2e/lesson.spec.ts`, `web/tests/e2e/cheatsheet.spec.ts`, `web/tests/e2e/mobile.spec.ts`, `web/playwright.config.ts` (quitar `diagrams.spec.ts` del `testMatch`)

- [ ] **Step 1: Rehacer** los tests marcados `// rehecho en Task 12` contra `/es/rules/tackle-ruck/`: recorrer los pasos con `→`; `End` lleva al último paso y el panel del árbitro muestra el gesto de golpe de castigo; el quiz da feedback; el progreso se guarda en `r2l:progress` y al recargar se vuelve al paso guardado con las posiciones de ese snapshot (Review Focus 1); la chuleta tiene los gestos y cabe en una página al imprimir (`page.pdf`, 1 página).
- [ ] **Step 2: Móvil 360 px** (Review Focus 5): `document.documentElement.scrollWidth <= 360` en la lección y en la chuleta; el panel del árbitro se pliega y despliega.
- [ ] **Step 3: Run** `pnpm test:e2e` → PASS en los proyectos desktop y mobile.
- [ ] **Step 4: Commit** `test: e2e de la lección Placaje y ruck`

### Task 13: README, OG, CI y revisión final

**Files:**
- Create: `README.md`, `README.es.md`
- Modify: `web/scripts/make-og.mjs`, `web/public/og.png`, `.github/workflows/ci.yml`, `web/vercel.json`

- [ ] **Step 1: README** en es y en, con la estructura del de p2l (por qué existe, qué encontrarás, cómo está hecho con IA y para desarrolladores), adaptado: sin Java ni `examples/`, con el modelo de lección de rugby y referencias a World Rugby (*Laws of the Game*, enlace) y a patterns2learn como proyecto hermano. Licencia MIT.
- [ ] **Step 2: Imagen OG** regenerada con `pnpm og` (texto «rugby2learn» y el lema); sin marcas reales.
- [ ] **Step 3: CI:** solo el job `web`; `vercel.json` sin la opción de incluir ficheros fuera del Root Directory.
- [ ] **Step 4: Verificación completa** `cd web && pnpm test && pnpm check && pnpm build && pnpm test:e2e` → todo PASS. Pegar la salida resumida en el informe.
- [ ] **Step 5: Commit** `docs: README, imagen OG y CI`
- [ ] **Step 6:** Preguntar al autor si quiere crear el repo en GitHub y el proyecto en Vercel. No hacerlo sin confirmación.
