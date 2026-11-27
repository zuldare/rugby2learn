# SDD ledger — plan: docs/superpowers/plans/2026-11-27-ruck-vertical-slice.md
Setup: Ruling: rama feature/ruck-slice en el mismo árbol (sin worktree) — repo nuevo con solo docs, nada que aislar — coste si falla: ninguno, se mergea a main al final.
Pre-flight: T3→T4/T8 LawKey/SignalName provisionales como string en T3; T4 y T8 los estrechan. OK.
Pre-flight: T4 validateLesson(catalogSlugs) ← T5 catalogSlugs. Ruling: en T4 loadLesson pasa los slugs del catalog.ts existente (GoF) y la fixture usa related: []; T5 lo cambia por el catálogo de rugby — coste: ninguno.
Pre-flight: T6 renderScene data-snapshots → T7 player lo consume. OK.
Task 1: Ruling: la fixture demo cita código de examples/ (inexistente), así que pages.test.ts queda en test.skip hasta Task 2 y el build se verifica sin fixtures — coste: ninguno, Task 2 los reactiva.
Task 1: Ruling: borrado lab/figuras.astro (importaba la lección strategy) y lab.spec en skip; structure.test.ts borrado ya (se borraba en Task 2) — coste: ninguno, Task 9 rehace el lab.
Task 1: complete (commits 716c680..05765e8, tests: bash -c 'cd web && pnpm test' →              learn more: https://vitest.dev/guide/improving-performance#test-environments)
Task 2: Ruling: RED del cambio de firma de validateLesson se observa en `pnpm check` (TS2554), no en vitest (JS ignora el argumento extra) — coste: ninguno.
Task 2: Ruling: se conservan .code-panel (CSS) y mountCodePanel (lesson.ts) para reutilizarlos como panel del árbitro en Task 8 — coste: código muerto temporal.
Task 2: Ruling: tests de portada y árbol GoF en pages.test.ts → test.skip "rehecho en Task 5"; los de enlace al ejemplo ejecutable, borrados (ya no hay examples/) — coste: ninguno.
Task 2: complete (commits 05765e8..3215b42, tests: bash -c 'cd web && pnpm test && pnpm check' → - 0 hints)
Task 3: Ruling: Recap nuevo + frontmatter de la fixture se mueven a Task 4 (allí cambia validateFrontmatter) y Category a Task 5 (allí cambia catalog.ts) — evita romper el build/validación entre tareas — coste: ninguno.
Task 3: Ruling: quitadas ya las comprobaciones de links/packets/iconos del validador (el modelo ya no los tiene) — coste: ninguno.
Task 3: Ruling: pages.test.ts en skip hasta Task 6 porque render.ts aún usa links y el build falla; render/player/figures tests siguen pasando en runtime con escenas propias (no hizo falta skip). pnpm check: 79 errores, todos en render/player/figures, sus tests y tests/unit/fixtures/scene.ts e iso.test — se arreglan en Task 6/7.
Task 3: complete (commits 3215b42..615137a, tests: bash -c 'cd web && pnpm test' →              learn more: https://vitest.dev/guide/improving-performance#test-environments)
Task 4: Ruling: SignalName se estrecha ya en Task 4 con engine/signals.ts provisional (SIGNALS=['penalty']); Task 8 lo amplía — coste: ninguno.
Task 4: Ruling: claves i18n camelCase (lawRuck, outcomeFreeKick, cardRed) con helpers lawLabel/outcomeLabel/cardLabel en lib/laws.ts; claves de recap intent/participants/pros/cons → why/who/allowed/notAllowed; estilos de callout en base.css (donde ya vivían), no lesson.css — coste: ninguno.
Task 4: Ruling: validador también rechaza outcome/card desconocidos (no estaba en la lista pero lo pide la regla 1 del spec) — coste: ninguno.
Task 4: complete (commits 615137a..5b29420, tests: bash -c 'cd web && pnpm test' →              learn more: https://vitest.dev/guide/improving-performance#test-environments)
Task 5: Ruling: `pnpm build` y los tests de páginas (rutas /rules/, portada, árbol) quedan escritos pero en skip hasta Task 6, porque render.ts aún no compila con el modelo nuevo; se verifican allí — coste: un fallo de rutas se detectaría una tarea más tarde.
Task 5: Ruling: añadidos CATEGORIES y catalogName(slug, lang) en catalog.ts (los usan la portada y el recap de Task 11) — coste: ninguno.
Task 5: complete (commits 5b29420..0b3ce0c, tests: bash -c 'cd web && pnpm test' →              learn more: https://vitest.dev/guide/improving-performance#test-environments)
Task 6: Ruling: token nuevo --team-ink (color del dorsal y contorno del árbitro) en vez de --ink, porque en blueprint/dark --ink es claro y no puede dar 4.5:1 sobre camisetas claras que a la vez den 3:1 sobre el césped. Equipos: a rojo claro #ffc2b8, b azul claro #b9e0ff + rayas — coste: un token más.
Task 6: Ruling: las etiquetas de línea (`label`) no se dibujan en el campo (no son traducibles); el nombre de la línea va en el texto del paso — coste: menos rotulación en el campo; se puede revisar en el lab (Task 9).
Task 6: Ruling: renderScene({step}) recibe índice de paso (no el objeto), y las figuras se ordenan por profundidad del snapshot horneado; el player reordena (Task 7) — coste: ninguno.
Task 6: Ruling: pages.test y player.test en skip hasta Task 7 (el build importa player.ts con exports viejos) — coste: rutas /rules/ se verifican en Task 7.
Task 6: complete (commits 0b3ce0c..4ff97f2, tests: bash -c 'cd web && pnpm test' →              learn more: https://vitest.dev/guide/improving-performance#test-environments)
Task 7: Ruling: el player calcula los snapshots con resolveSnapshots(scene) en vez de leer data-snapshots (tiene la escena en el JSON de la página; misma función que el build) — coste: data-snapshots queda solo como dato inspeccionable.
Task 7: Ruling: un cambio de postura redibuja la figura al empezar el paso (no se interpola); el arco solo se aplica al avanzar exactamente un paso — coste: ninguno.
Task 7: pages.test reactivado: build con fixture, rutas /rules/, portada "Empieza aquí" y árbol de 15 reglas pasan.
Task 7: complete (commits 4ff97f2..78313c6, tests: bash -c 'cd web && pnpm test && pnpm check' → - 0 hints)
Task 8: Ruling: gestos verificados en passport.world.rugby (Match official signals). Renombrados a los oficiales: hands-in-ruck → handling-in-ruck ("Handling ball in ruck or scrum"), side-entry → joining-from-side ("Joining a ruck or a maul in front of the back foot and from the side"); descripciones parafraseadas de las de World Rugby — coste: ninguno.
Task 8: Ruling: el panel se oculta en pasos sin `referee` con una regla CSS por paso (mismo mecanismo que StepPanel), así funciona sin JS; clave i18n del título `refereePanel` (choca con la categoría `referee`) — coste: ninguno.
Task 8: complete (commits 78313c6..3a547dd, tests: bash -c 'cd web && pnpm test && pnpm check' → - 0 hints)
Task 9: Ruling: los dos estilos candidatos son solo de figuras de jugador (peón / silueta); los gestos del árbitro tienen un único estilo (monigote) en el lab — coste: si el autor quiere otro estilo de gesto, se redibuja en el paso 4.
Task 9: pasos 1–2 hechos (lab + e2e en verde). PARADA en el paso 3: esperando elección del autor.
Task 9: autor eligió B · Silueta. Peón retirado; token --ball añadido (balón invisible en tema oscuro); balón del lab pegado al ruck; ADR 0001.
Task 9: Ruling: maté un `astro dev` en :4321 que ocupaba el puerto y hacía que Playwright reutilizara un servidor sin la página del lab — coste: si era el servidor de desarrollo del autor, tendrá que relanzarlo.
Task 9: complete (commits 3a547dd..088a02d, tests: bash -c 'cd web && pnpm test && pnpm exec playwright test --project=desktop tests/e2e/lab.spec.ts' →   3 passed (4.7s))
Task 10: Ruling: corrección al spec §4.1 — el placado puede soltar, pasar o empujar en cualquier dirección salvo hacia delante, y colocar en cualquier dirección (14.7a). La protección del 9 es ensayo global de ley 15.18 (protege a quien saca el balón a <1 m). Revisión independiente: 4 puntos, todos aplicados. PARADA en el paso 4: esperando visto bueno del autor al guion.
Task 10: autor aprobó el guion.
Task 10: complete (commits 088a02d..4f2b568, tests: bash -c 'test -s docs/lessons/tackle-ruck-guion.md && grep -q 'aprobado' docs/lessons/tackle-ruck-guion.md && echo guion-ok' → guion-ok)
Task 11: Ruling: añadido el 10 rojo (receptor del pase del 9) que no estaba en el guion, para que el pase en arco tenga destino — coste: un jugador más en el paso 8.
Task 11: Ruling: recap en un componente LessonRecap.astro antes del quiz; enlaces a leyes solo con URL verificada (14-tackle, 15-ruck), el resto apuntaría al índice de leyes; la chuleta usa como mini-campo el paso con más jugadores visibles (no hay paso "recap") — coste: ninguno.
Task 11: complete (commits 4f2b568..626bf33, tests: bash -c 'cd web && pnpm test && pnpm check' → - 0 hints)
Task 12: e2e encontró un fallo real (Review Focus 1): al recargar con progreso guardado, los jugadores se animaban desde el paso 0. Arreglado con LessonPlayerOptions.startAt (test unitario RED→GREEN) y lesson.ts lo usa. También se restauró la regla CSS que oculta el panel del árbitro antes de montar (borrada por error en Task 2) y el lab es responsive.
Task 12: Ruling: los e2e de diagramas UML y del enlace "ejecútalo" se eliminaron (no existen en rugby2learn); el de "no page scrolls sideways" cubre ahora portada, lección, chuleta y lab — coste: ninguno.
Task 12: complete (commits 626bf33..2845377, tests: bash -c 'cd web && pnpm test && pnpm check && pnpm build >/dev/null && pnpm exec playwright test' →   46 passed (36.9s))
Task 13: Ruling: vercel.json no necesita cambios (la opción "Include files outside Root Directory" es del panel de Vercel y ya no hace falta); favicon recolorado al verde césped. No se crea repo remoto ni proyecto Vercel (pendiente de confirmación del autor).
Task 13: complete (commits 2845377..abd5049, tests: bash -c 'cd web && pnpm test && pnpm check' → - 0 hints)
Final review: opus reviewer → Critical 0, Important 1, Minor 6.
Final: fixed referee:{} mostraba panel vacío — validate test "an empty referee block is rejected" RED→GREEN, suite 157/157 + e2e 46/46.
Final: Ruling: re-grado Minor 5a ("la falta que más se pita") a Important por el anti-objetivo de exactitud del spec — fixed, test "no unsourced claim" RED→GREEN, suite 157/157.
Final: minor (deferred): en recarga/enlace profundo el campo muestra el paso 0 un instante antes de montar el script (texto y panel ya están en el paso N).
Final: minor (deferred): si se interrumpe un pase, el balón cae al suelo antes de seguir; la sombra del balón sube con él durante el arco.
Final: minor (deferred): en móvil (<600px) el lienzo tiene min-width 540px y se desplaza dentro de su caja (heredado de p2l, la página no hace scroll).
Final: minor (deferred): desempate del orden de pintado distinto entre render estático (índice) y player (orden DOM).
Final: minor (deferred): paso release dice "dejarlo hacia atrás" y el resumen "colocar en cualquier dirección": compatibles, unificar redacción.
Final: minor (deferred): el paso release muestra el gesto de "placador no suelta" en un paso de juego correcto; quizá rotular "si no…".
Final: Ruling: declinado por el revisor — redacción del ensayo de ley 15.18: verificado en Passport en Task 10 (la página lo marca GLOBAL LAW TRIAL) — se mantiene — coste: si el ensayo termina, hay que retirar el aviso.
