# Menú lateral — MiMascota (AP3)

- **Archivo:** `app.component.ts` (en el proyecto: `src/app/app.ts`).
- **Componentes:** `ion-split-pane` + `ion-menu` + `ion-menu-toggle` + `ion-list` + `ion-icon`.
- **Encabezado:** logo de la huella y nombre de la app, con el nombre del estudiante.
- **Opciones con iconos:** Mis mascotas, Ficha de Luna, Vacunas de Luna y Cerrar sesión. La opción activa se resalta en verde claro.
- **Pantalla ancha:** `ion-split-pane when="md"` deja el menú fijo a la izquierda en pantallas de 768 px o más. La captura `menu_tablet_split_pane.png` es el mismo emulador girado a horizontal, donde el ancho supera ese límite. En vertical el menú se abre con el botón de menú o deslizando desde el borde (`menu_movil.png`).
- **Capturas:** emulador de Android Studio (Pixel 7, Android 15).
