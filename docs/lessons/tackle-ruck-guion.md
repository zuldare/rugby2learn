# Guion: «Placaje y ruck» (`tackle-ruck`)

- **Estado:** borrador para el visto bueno del autor (Task 10). Revisado contra las leyes 14 y 15 por un revisor independiente; corregidos sus 4 puntos.
- **Categoría:** `ground` (El juego en el suelo) · unos 10 minutos · nivel `beginner`
- **Fuente:** World Rugby, *Laws of the Game*, consultadas el 2026-11-27 en World Rugby Passport:
  - [Ley 14 · Placaje](https://passport.world.rugby/laws-of-the-game/laws-by-number/14-tackle/)
  - [Ley 15 · Ruck](https://passport.world.rugby/laws-of-the-game/laws-by-number/15-ruck/)
  - Las páginas no indican número de edición; el pie dice «© World Rugby 2009 - 2026».
  - Los textos están parafraseados, no copiados.

## Definiciones que usa la lección

- **Placaje (14.1, 14.2):** el portador del balón es sujetado y llevado al suelo por uno o más rivales. «En el suelo» significa tumbado, sentado o con al menos una rodilla apoyada (en el suelo o sobre un jugador que está en el suelo).
- **Placador (14.5):**
  - suelta enseguida al placado y el balón;
  - se aparta o se levanta;
  - solo puede jugar el balón si está de pie, llega desde la dirección de su línea de ensayo y todavía no se ha formado un ruck (14.6).
- **Placado (14.7):**
  - libera el balón de inmediato: lo suelta, lo pasa o lo empuja en cualquier dirección menos hacia delante (colocarlo sí puede hacerlo en cualquier dirección);
  - se aparta del balón y no se tumba encima ni al lado para taparlo.
- **Los que llegan (14.8):** de pie y desde la dirección de su propia línea de ensayo.
- **Ruck (15.2):** al menos un jugador de cada equipo, de pie y en contacto, sobre el balón en el suelo.
- **Líneas de fuera de juego en el ruck (15.4):** una por equipo, paralela a la línea de ensayo y pasando por el punto más retrasado (normalmente el pie) de cualquier jugador de ese equipo en el ruck. Si ese punto está en la línea de ensayo o detrás, la línea de fuera de juego es la de ensayo. (En el placaje ya existen en cuanto alguien está de pie sobre el balón, 14.10; la lección lo simplifica.)
- **Unirse al ruck (15.5–15.7):**
  - de pie y desde detrás de su línea de fuera de juego;
  - al lado del último jugador, nunca por delante;
  - agarrándose a un compañero o a un rival antes de cualquier otro contacto (o a la vez).
  - En la tele se dice «entrar por la puerta».
- **Sin manos (15.11):** con el ruck formado nadie toca el balón con la mano. La única excepción es quien ya lo tenía agarrado antes de que se formara y sigue de pie. Se juega con los pies (15.14).
- **«Úsalo» (15.17):** cuando el balón está ganado y disponible, el árbitro dice «úsalo» y hay que sacarlo del ruck en 5 segundos. Si no, melé.
- **Fin del ruck (15.19, 15.20):** el balón sale, o quien lo va a jugar lo levanta del suelo, o el balón llega a la línea de ensayo. Si el balón queda atascado y no va a salir en un tiempo razonable: melé para el equipo que avanzaba.
- **Sanciones:** las faltas de placador, placado y de entrada al ruck se castigan con **golpe de castigo**.

## Escena

- **Encuadre (`frame`):** x 30–48 y y 20–38, en metros. Juego hacia la derecha: el equipo A ataca hacia x = 100.
- **Equipo A:**
  - el **12**, portador del balón y luego placado;
  - el **4**, primer apoyo;
  - el **5**, segundo apoyo;
  - el **9**, medio melé.
- **Equipo B:**
  - el **6**, placador;
  - el **7**, llega a disputar el balón;
  - el **3**, defensor que espera fuera del ruck.
- **Árbitro:** a un lado, cerca del ruck.
- **Líneas de fuera de juego:** `off-a` y `off-b`, que se mueven a mano para que coincidan con el pie más retrasado de cada equipo.

## Pasos

| # | id | Título es / en | Qué se ve en el campo | Árbitro (panel) |
|---|---|---|---|---|
| 1 | `carry` | Qué ves: un montón tras cada placaje / What you see: a pile after every tackle | El 12 de A corre con el balón y el 6 de B va a por él. | — |
| 2 | `tackle` | El placaje / The tackle | El 6 sujeta al 12 y los dos caen (`ground`). | Ley 14 · Placaje |
| 3 | `release` | Soltar y apartarse / Release and roll away | El 6 se aparta. El 12 deja el balón hacia atrás, hacia los suyos, y se aparta. | Gesto *El placador no suelta al placado* · Ley 14 · Golpe de castigo |
| 4 | `ruck-forms` | Se forma el ruck / The ruck forms | Llegan el 4 de A y el 7 de B, de pie y agarrados sobre el balón (`bound`). | Ley 15 · Ruck |
| 5 | `offside-lines` | Las líneas de fuera de juego / The offside lines | Aparecen `off-a` y `off-b` por el último pie de cada equipo. El 3 de B y el 9 de A esperan detrás de su línea. | Gesto *Fuera de juego en ruck* · Ley 15 · Golpe de castigo |
| 6 | `joining` | Cómo se entra: por la puerta / How to join: through the gate | El 5 de A se une desde detrás, junto al 4, agarrándose. La línea de A se ajusta a su pie. | Gesto *Entrar al ruck por el lado* · Ley 15 · Golpe de castigo |
| 7 | `no-hands` | Sin manos / No hands | Resaltado el balón: se talona hacia atrás con el pie. | Gesto *Manos en el ruck* · Ley 15 · Golpe de castigo |
| 8 | `use-it` | El balón sale: «úsalo» / The ball comes out: "use it" | El 9 recoge el balón y lo pasa en arco. El ruck se acaba. | Ley 15 · Melé (si no se juega en 5 s) |

### Texto por paso

**1 · `carry`**
- **Texto:** En cada partido verás decenas de veces lo mismo: alguien es placado y en un segundo hay un montón de jugadores encima del balón. Parece un caos, pero tiene reglas muy concretas. Vamos a verlas a cámara lenta.
- **Callout `seen`:** «Ese montón casi siempre es un *ruck*.»
- **@describe:** El 12 del equipo rojo corre con el balón hacia la derecha; el 6 del equipo azul se acerca para placarle.

**2 · `tackle`**
- **Texto:** Hay placaje cuando el portador es sujetado y llevado al suelo por un rival. Basta con que tenga una rodilla apoyada. Si solo lo sujetan pero sigue de pie, no es placaje; si llegan más jugadores y se agarran, puede formarse un maul (otra lección).
- **Callout `key-idea`:** «Una rodilla en el suelo ya cuenta como "en el suelo".»
- **@describe:** El 6 azul sujeta al 12 rojo y los dos caen al césped; el balón sigue en las manos del 12.

**3 · `release`**
- **Texto:** Ya en el suelo, los dos tienen deberes inmediatos.
  - El placador suelta al placado y se aparta o se levanta.
  - El placado libera el balón (lo suelta, lo pasa o lo deja hacia atrás) y se aparta. No puede quedarse encima tapándolo.
- **Callout `referee`:** «Si el placador no suelta, el árbitro junta los brazos y los abre: golpe de castigo.»
- **@describe:** El 6 azul se aparta rodando. El 12 rojo deja el balón detrás de él, hacia su equipo.

**4 · `ruck-forms`**
- **Texto:** Llegan el 4 rojo y el 7 azul, de pie, y se agarran por encima del balón. En cuanto hay al menos un jugador de cada equipo, de pie y en contacto sobre el balón en el suelo, hay **ruck**.
- **Callout `key-idea`:** «De pie y en contacto: si llegas tirándote al suelo, no cuenta.»
- **@describe:** El 4 rojo y el 7 azul, agachados y agarrados, empujan sobre el balón que está en el suelo detrás del 12.

**5 · `offside-lines`**
- **Texto:** Al formarse el ruck aparecen dos líneas invisibles, una por equipo, que pasan por el punto más retrasado (normalmente el pie) de cualquier jugador de cada equipo en el ruck. Quien no está en el ruck tiene que quedarse detrás de la línea de su equipo.
- **Callout `warning`:** «Adelantarse a esa línea para molestar es fuera de juego y el árbitro pita golpe de castigo.»
- **@describe:** Aparecen dos líneas discontinuas a cada lado del ruck; el 9 rojo y el 3 azul esperan detrás de la suya.

**6 · `joining`**
- **Texto:** Para unirte al ruck tienes que:
  - llegar de pie;
  - entrar desde detrás de la línea de tu equipo, al lado del último compañero (nunca por delante);
  - agarrarte a alguien.

  Por eso en la tele se habla de «entrar por la puerta».
- **Callout `referee`:** «Entrar por el lado: brazo horizontal que se mueve de lado. Golpe de castigo.»
- **@describe:** El 5 rojo entra por detrás junto al 4 y se agarra; la línea roja retrocede hasta su pie.

**7 · `no-hands`**
- **Texto:** Con el ruck formado, nadie puede tocar el balón con la mano. Se gana empujando al rival o talonando el balón hacia atrás con los pies. Es la falta que más se pita en un ruck.
- **Callout `referee`:** «Manos en el ruck: el árbitro hace un barrido con la mano a ras de suelo.»
- **@describe:** El balón, resaltado, sale talonado hacia atrás entre los pies de los delanteros rojos.

**8 · `use-it`**
- **Texto:**
  - Normalmente el 9 (el medio melé) recoge el balón y lo pasa: en ese momento el ruck se acaba.
  - Si el balón está ganado y nadie lo saca, el árbitro grita «¡úsalo!» y hay cinco segundos para jugarlo. Si no se juega, melé.
  - Si el balón queda atascado y no va a salir, también es melé, para el equipo que iba hacia delante.
- **Callout `warning`:** «Por un ensayo de ley global de World Rugby, quien está o estuvo en el ruck no puede atacar al jugador que, a menos de 1 m del ruck, intenta sacar el balón (normalmente el 9). Es golpe de castigo.»
- **@describe:** El 9 rojo recoge el balón detrás del ruck y lo pasa a su izquierda en arco.

## Resumen (recap)

- **why:** Que el balón vuelva a estar disponible rápido tras un placaje, de forma segura y sin que nadie lo tape ni haga trampas.
- **who:** el placador · el placado · los jugadores que llegan · el medio melé (9) · el árbitro
- **allowed:**
  - Jugar el balón con los pies.
  - Empujar al rival para ganar el balón.
  - Unirse de pie, por detrás del último compañero y agarrándose.
  - Colocar el balón en cualquier dirección al ser placado.
- **notAllowed:**
  - Tocar el balón con la mano dentro del ruck.
  - Entrar por el lado o por delante del último jugador.
  - Quedarse encima del balón tras ser placado.
  - Adelantarse a la línea de fuera de juego.
  - Tardar más de 5 segundos tras el «úsalo».
- **related:** `offside`, `maul`, `penalty-free-kick`

## Quiz (4 preguntas)

1. ¿Cuándo hay ruck?
   - Opciones: «Cuando alguien es placado» · «Cuando hay al menos un jugador de cada equipo de pie y en contacto sobre el balón en el suelo» · «Cuando hay más de cuatro jugadores en el suelo»
   - **Respuesta:** 2.ª. *El placaje sin más no es ruck; hace falta un jugador de cada equipo de pie sobre el balón.*
2. Te han placado. ¿Qué puedes hacer con el balón?
   - Opciones: «Quedártelo hasta que lleguen tus compañeros» · «Soltarlo, pasarlo o dejarlo hacia atrás enseguida» · «Lanzarlo hacia delante a un compañero»
   - **Respuesta:** 2.ª. *Hay que liberarlo de inmediato, y nunca pasándolo hacia delante.*
3. Un jugador mete la mano en el ruck para sacar el balón. ¿Qué pita el árbitro?
   - Opciones: «Golpe de castigo» · «Melé» · «Nada, si lo hace rápido»
   - **Respuesta:** 1.ª. *Tocar el balón con la mano en el ruck es golpe de castigo.*
4. El árbitro dice «¡úsalo!». ¿Qué significa?
   - Opciones: «Que el ruck ha terminado» · «Que hay cinco segundos para sacar el balón o será melé» · «Que el equipo defensor puede entrar a por el balón»
   - **Respuesta:** 2.ª. *El balón está ganado: hay que jugarlo en cinco segundos.*

(Las respuestas se reparten entre posiciones al escribir el `.md`, porque el test exige que no caigan todas en la misma.)
