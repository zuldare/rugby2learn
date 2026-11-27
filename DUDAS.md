# Dudas pendientes

Preguntas que han surgido trabajando en modo ausente. En cada una he aplicado la opción que me parecía más razonable (ver `DECISIONES.md`); responde cuando puedas y lo ajusto.

1. **Despliegue automático Vercel ↔ GitHub.** `vercel git connect` falla porque la app de Vercel en GitHub no tiene acceso a `zuldare/rugby2learn`. Hay que darle acceso en https://github.com/settings/installations → Vercel → Configure → añadir el repo. Mientras tanto despliego a producción a mano con el CLI tras cada lección.
2. **"Commit a master".** El repo usa `main` (no hay rama `master`). Hago los commits en `main`. ¿Quieres renombrarla a `master`?
