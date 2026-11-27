# MiMascota

App móvil hecha con **Ionic 9 + Angular** para la asignatura Programación de Dispositivos Móviles (UAPA), Semana III, AP3.

MiMascota reúne las vacunas, la medicación y los resultados de laboratorio de tus mascotas.

## Qué incluye
- **3 pantallas:** Mis mascotas, Ficha de la mascota y Vacunas.
- **4 gestos:** swipe para eliminar (`ion-item-sliding`), pull-to-refresh (`ion-refresher`), pinch/zoom sobre la foto y long-press para el menú contextual.
- **Menú lateral** (`ion-menu`) con encabezado, iconos y `ion-split-pane` para pantallas anchas (tablet o teléfono en horizontal).

Los datos son de ejemplo y se guardan en memoria: la app no se conecta a una clínica real.

## Ejecutar en Android (emulador o teléfono)
La app se empaqueta como APK nativa con **Capacitor 7**. Se probó en el emulador de Android Studio (AVD Pixel 7, Android 15, API 35).

Requisitos: Node 20 o 22 (Angular 22 no acepta Node 24), Android Studio con el SDK 35.

```bash
npm install
npm run build              # genera dist/mimascota/browser
npx cap sync android       # copia la web y los plugins al proyecto android/
npx cap run android        # o abrir android/ en Android Studio y pulsar Run
```
Sin Android Studio abierto, también funciona:
```bash
cd android && ./gradlew assembleDebug
adb -s emulator-5554 install -r app/build/outputs/apk/debug/app-debug.apk
```

Plugins de Capacitor usados:
- `@capacitor/app`: el botón «Atrás» de Android vuelve a la pantalla anterior en vez de cerrar la app.
- `@capacitor/status-bar`: la barra de estado toma el color verde de la app.

### Probar en el navegador (opcional)
```bash
npm start          # http://localhost:4200
```

## Autor
Máximo Junior Pérez Morel · Matrícula 100073842
