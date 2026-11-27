# Gestos — MiMascota (AP3)

Los cuatro gestos funcionan en el **emulador de Android Studio** (AVD Pixel 7, Android 15, API 35), con la app instalada como APK nativa generada con Capacitor. El video `AP3_Perez_Maximo.mp4` los muestra en acción; los puntos blancos marcan dónde toca el dedo (opción «Mostrar toques» de Android). Las capturas se tomaron en el mismo emulador.

## 1. Swipe para eliminar — `ion-item-sliding`
- **Dónde:** Mis mascotas (`mascotas.page.html`) y el historial de Vacunas.
- **Código:** `<ion-item-sliding>` con `<ion-item-options side="end">`; el método `eliminar()` en `mascotas.page.ts` quita la mascota y muestra un toast con «Deshacer».
- **Captura:** `gesto1_swipe_eliminar.png`
- **Propósito:** quitar un registro con un solo movimiento, sin entrar a otra pantalla, y poder recuperarlo si fue un error.

## 2. Pull-to-refresh — `ion-refresher`
- **Dónde:** Mis mascotas, Ficha y Vacunas.
- **Código:** `<ion-refresher slot="fixed" (ionRefresh)="refrescar($event)">`; `refrescar()` espera la sincronización y llama a `complete()`.
- **Captura:** `gesto2_pull_to_refresh.png`
- **Propósito:** actualizar los datos de la clínica cuando el usuario lo decida, sin buscar un botón.

## 3. Pinch/Zoom sobre una imagen
- **Dónde:** foto de la mascota en la Ficha (`ficha.page.ts`, métodos `alTocar`, `alMover`, `alSoltar`).
- **Código:** con dos toques se mide la distancia inicial entre los dedos y se escala la imagen en proporción (de 1x a 4x), usando el punto medio como origen. Con la foto ampliada, un dedo la desplaza. Doble clic o el chip «Restablecer» vuelve a 1x.
- **Captura:** `gesto3_pinch_zoom.png`
- **Propósito:** revisar detalles de la foto de la mascota, por ejemplo una herida o una marca en la piel.

## 4. Long-press para menú contextual
- **Dónde:** cada mascota de la lista (`mascotas.page.ts`, métodos `inicioLongPress`, `moverLongPress`, `finLongPress`).
- **Código:** al tocar se inicia un temporizador de 550 ms; si el dedo se mueve más de 10 px se cancela (es un swipe o un scroll). Al cumplirse el tiempo se abre un `ion-action-sheet` con Ver ficha, Ver vacunas, Compartir y Eliminar.
- **Captura:** `gesto4_long_press.png`
- **Propósito:** ofrecer acciones rápidas sobre una mascota sin tener que abrir su ficha.

## Problema encontrado y solución
- **Error:** la primera versión del long-press usaba `GestureController.create()` con `threshold: 0`. Ese gesto se capturaba en cuanto el dedo tocaba la fila y bloqueaba el swipe de `ion-item-sliding` en la misma fila: la opción «Eliminar» no aparecía.
- **Segundo detalle:** al soltar el dedo después del long-press, el toque final cerraba el menú recién abierto.
- **Solución:** el long-press se reescribió con eventos táctiles propios (`touchstart`, `touchmove`, `touchend`) que no capturan el gesto, de modo que el swipe sigue funcionando. Además, al soltar se llama a `preventDefault()` si el menú ya se abrió. Se volvió a probar en el emulador de Android: los dos gestos funcionan en la misma fila.

## Errores al pasar al emulador de Android y cómo se resolvieron
- **Pinch con el ratón:** en el emulador el ratón solo produce un dedo, así que el zoom no se podía probar con un clic. **Intento de solución:** se usó la entrada multitáctil del emulador (dos dedos enviados por `adb` con `sendevent` al panel táctil virtual). Al principio los toques no llegaban a la app porque faltaba la presión del toque (`ABS_MT_PRESSURE`); al agregarla, la WebView recibió los dos dedos y la foto llegó a 4x.
- **Botón «Atrás» de Android:** cerraba la app en vez de volver a la pantalla anterior. **Solución:** se instaló `@capacitor/app`, que conecta el botón con la navegación de Ionic.
- **Barra de estado encima de la barra de la app:** Android 15 dibuja de borde a borde y el título quedaba debajo de la hora y la batería. **Solución:** `android.adjustMarginsForEdgeToEdge: 'force'` en `capacitor.config.ts`, `@capacitor/status-bar` y el fondo verde de la ventana en `MainActivity.java`.
