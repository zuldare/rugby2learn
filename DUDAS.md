# Dudas pendientes

Preguntas que han surgido trabajando en modo ausente. En cada una he aplicado la opción que me parecía más razonable (ver `DECISIONES.md`); responde cuando puedas y lo ajusto.

1. **Despliegue automático Vercel ↔ GitHub.** `vercel git connect` falla porque la app de Vercel en GitHub no tiene acceso a `zuldare/rugby2learn`. Hay que darle acceso en https://github.com/settings/installations → Vercel → Configure → añadir el repo. Mientras tanto despliego a producción a mano con el CLI tras cada lección.
2. **"Commit a master".** El repo usa `main` (no hay rama `master`). Hago los commits en `main`. ¿Quieres renombrarla a `master`?
3. **Vista de los 15 jugadores en «El campo y las posiciones».** Las figuras salen pequeñas porque el encuadre ocupa casi medio campo. ¿Prefieres una vista más cercana (por ejemplo, solo delanteros y medios) o que baje el límite de zoom de la cámara para todo el curso?
4. **Siguiente paso.** Con las 15 lecciones hechas, ¿quieres que siga con mejoras pendientes (por ejemplo, el instante en que el campo muestra el paso 1 al recargar, o la sombra del balón que sube con él), o con otra cosa?
