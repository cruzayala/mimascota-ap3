import { Component, computed, inject, input, signal } from '@angular/core';
import {
  IonHeader, IonToolbar, IonButtons, IonBackButton, IonMenuButton, IonTitle, IonContent, IonRefresher,
  IonRefresherContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonButton,
  IonIcon, IonList, IonListHeader, IonItemSliding, IonItem, IonLabel, IonItemOptions, IonItemOption, IonBadge,
  IonFab, IonFabButton, IonNote, AlertController, ToastController,
} from '@ionic/angular';
import { MascotasService, Vacuna } from '../../services/mascotas.service';

@Component({
  selector: 'app-vacunas',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonButtons, IonBackButton, IonMenuButton, IonTitle, IonContent, IonRefresher,
    IonRefresherContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonButton,
    IonIcon, IonList, IonListHeader, IonItemSliding, IonItem, IonLabel, IonItemOptions, IonItemOption, IonBadge,
    IonFab, IonFabButton, IonNote,
  ],
  templateUrl: './vacunas.page.html',
})
export class VacunasPage {
  readonly datos = inject(MascotasService);
  private alert = inject(AlertController);
  private toast = inject(ToastController);
  readonly id = input.required<string>();
  readonly mascota = computed(() => this.datos.porId(Number(this.id())));
  readonly avisoActivo = signal(false);

  alternarAviso(): void {
    this.avisoActivo.update(v => !v);
    this.mensaje(this.avisoActivo() ? 'Aviso activado para la próxima vacuna' : 'Aviso desactivado');
  }

  /** Pull-to-refresh: consulta de nuevo el historial en la clínica. */
  async refrescar(ev: CustomEvent): Promise<void> {
    await this.datos.sincronizar();
    (ev.target as unknown as { complete: () => void }).complete();
    this.mensaje('Historial actualizado');
  }

  async eliminarVacuna(v: Vacuna, deslizable: IonItemSliding): Promise<void> {
    await deslizable.close();
    const m = this.mascota();
    if (m) this.datos.eliminarVacuna(m.id, v.id);
    this.mensaje(`Registro «${v.nombre}» eliminado`);
  }

  async registrar(): Promise<void> {
    const a = await this.alert.create({
      header: 'Registrar vacuna',
      message: 'Esta acción es una demostración: no se guarda en la clínica.',
      buttons: ['Entendido'],
    });
    await a.present();
  }

  hora(): string {
    return this.datos.ultimaSincronizacion().toLocaleTimeString('es-DO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  private async mensaje(texto: string): Promise<void> {
    const t = await this.toast.create({ message: texto, duration: 1700 });
    await t.present();
  }
}
