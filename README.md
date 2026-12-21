# Arcade del Valle 🌴🎮

Colección de **30 minijuegos tropicales** para jugar en el navegador, en español e inglés.

## Qué incluye

- **30 minijuegos**: Colibrí, Lluvia de frutas, La culebra, Memoria tropical, Cangrejos en la playa, Ritmo de salsa, Tenis de playa, Rompe ladrillos, 2048, Buscaminas, Triqui, Cazamosquitos, Carrera del chigüiro, Reflejos, Cálculo rápido, Ahorcado, Revienta globos, Cuatro en línea, Torre, Laberinto, Armadillo glotón, Penaltis, Pesca en el río, Carreras, Rompecabezas, Arepería, Mono saltarín, Bloques que caen, Baloncesto y Frutas en fila.
- **Modo historia**: Leo lee la inscripción de una maquinita y queda atrapado en el Valle de los Juegos. Cada juego es un capítulo con un jefe final; al vencerlo, el juego se desbloquea en el modo normal.
- **Tienda** con 150 diseños (ropa para los animales, fondos y colores) que se compran con monedas ganadas jugando.
- **37 logros**, poderes especiales, modo de 2 jugadores, música de fondo y pausa.

## Cómo jugar

Abre `index.html` en tu navegador. Funciona **sin internet**: no necesita instalar nada ni descargar archivos extra.

## Publicarlo con GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio de GitHub (con `index.html` en la raíz).
2. En el repositorio, ve a **Settings → Pages**.
3. En **Source**, escoge **Deploy from a branch**, selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
4. En unos minutos el juego estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Estructura

```
index.html        Menú principal, modo historia, tienda y logros
games/            Los 30 minijuegos y los archivos compartidos
  base.js         Funciones comunes (pausa, música, poderes, monedas, modo historia)
  skins.js        Diseños de la tienda
  story.js        Capítulos y jefes del modo historia
  fonts/          Tipografía Baloo 2 (incluida para que funcione offline)
```

El progreso (monedas, logros, juegos desbloqueados) se guarda en el navegador de cada jugador.

## Créditos

La tipografía Baloo 2 está bajo la licencia SIL Open Font License.
