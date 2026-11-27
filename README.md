# MiMascota · AP3 Interfaces y gestos con Ionic

**Universidad Abierta para Adultos (UAPA)** · Programación de Dispositivos Móviles · Semana III
**Estudiante:** Máximo Junior Pérez Morel · Matrícula 100073842

▶ **Video AP3:** https://cruzayala.github.io/mimascota-ap3/

MiMascota reúne las vacunas, la medicación y los resultados de laboratorio de las mascotas. La app está hecha con **Ionic 9 + Angular 22** y se empaqueta como APK nativa de Android con **Capacitor 7**. Se probó en el emulador de Android Studio (AVD Pixel 7, Android 15, API 35).

| Mis mascotas | Ficha de Luna | Vacunas |
|---|---|---|
| <img src="entrega/interfaces/pantalla1_mis_mascotas.png" width="240"> | <img src="entrega/interfaces/pantalla2_ficha.png" width="240"> | <img src="entrega/interfaces/pantalla3_vacunas.png" width="240"> |

## Qué incluye

- **3 interfaces** con componentes Ionic (`ion-card`, `ion-list`, `ion-item-sliding`, `ion-refresher`, `ion-fab`, `ion-menu`). Detalle en [`entrega/interfaces`](entrega/interfaces).
- **4 gestos** que funcionan en el emulador: deslizar para eliminar, halar para actualizar, pellizcar para hacer zoom y mantener presionado para el menú contextual. Detalle, errores encontrados y soluciones en [`entrega/gestos`](entrega/gestos).
- **Menú lateral** con `ion-menu` y `ion-split-pane` para pantallas anchas. Detalle en [`entrega/menu`](entrega/menu).
- **Video** de la app en el emulador: **[verlo en el navegador](https://cruzayala.github.io/mimascota-ap3/)** (archivo: [`entrega/AP3_Perez_Maximo.mp4`](entrega/AP3_Perez_Maximo.mp4)).
- **AT3**: [`entrega/AT3_Perez_Maximo.pdf`](entrega/AT3_Perez_Maximo.pdf).

| Swipe para eliminar | Pull-to-refresh | Pinch / zoom | Long-press |
|---|---|---|---|
| <img src="entrega/gestos/gesto1_swipe_eliminar.png" width="180"> | <img src="entrega/gestos/gesto2_pull_to_refresh.png" width="180"> | <img src="entrega/gestos/gesto3_pinch_zoom.png" width="180"> | <img src="entrega/gestos/gesto4_long_press.png" width="180"> |

## Estructura

```
app/        código de la app (Ionic + Angular + proyecto Android de Capacitor)
entrega/    carpetas /interfaces, /gestos y /menu de la consigna, video y AT3
```

## Ejecutar en Android

Requisitos: Node 20 o 22 y Android Studio con el SDK 35.

```bash
cd app
npm install
npm run build
npx cap sync android
npx cap run android      # o abrir app/android en Android Studio y pulsar Run
```

Más detalles en [`app/README.md`](app/README.md).

Los datos de las mascotas son de ejemplo y se guardan en memoria.
