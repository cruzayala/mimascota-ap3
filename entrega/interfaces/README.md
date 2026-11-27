# Interfaces — MiMascota (AP3)

Tres pantallas de la app, construidas con Ionic 9 + Angular y empaquetadas para Android con Capacitor 7. Cada una usa al menos tres componentes de la lista de la consigna. Las capturas son del emulador de Android Studio (Pixel 7, Android 15).

| Pantalla | Archivo HTML | Captura | Componentes Ionic |
|---|---|---|---|
| 1. Mis mascotas | `pantalla1_mis_mascotas.html` | `pantalla1_mis_mascotas.png` | ion-card, ion-list, ion-item-sliding, ion-refresher, ion-fab |
| 2. Ficha de Luna | `pantalla2_ficha.html` | `pantalla2_ficha.png` | ion-card, ion-list, ion-fab (con ion-fab-list), ion-refresher |
| 3. Vacunas | `pantalla3_vacunas.html` | `pantalla3_vacunas.png` | ion-card, ion-list, ion-item-sliding, ion-refresher, ion-fab |

Las tres pantallas siguen el diseño de la Semana II (AP2): mismo color principal (#14665F), tarjeta crema para lo próximo y lista para el historial. El menú lateral (ion-menu) está disponible en todas.
