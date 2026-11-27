import { Injectable, signal } from '@angular/core';

export interface Vacuna {
  id: number;
  nombre: string;
  fecha: string;
  estado: 'Aplicada' | 'Pendiente';
}

export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  peso: string;
  foto: string;
  color: string;
  proxima: { nombre: string; fecha: string };
  medicacion: string;
  laboratorio: string;
  vacunas: Vacuna[];
}

const INICIALES: Mascota[] = [
  {
    id: 1, nombre: 'Luna', especie: 'Perra', raza: 'Mestiza', edad: '3 años', peso: '14 kg',
    foto: 'assets/luna.svg', color: '#D6EAE1',
    proxima: { nombre: 'Antirrábica', fecha: '10 de diciembre' },
    medicacion: 'Sin registros activos', laboratorio: '1 informe recibido',
    vacunas: [
      { id: 11, nombre: 'Polivalente', fecha: '15 de agosto de 2026', estado: 'Aplicada' },
      { id: 12, nombre: 'Desparasitación', fecha: '2 de septiembre de 2026', estado: 'Aplicada' },
      { id: 13, nombre: 'Tos de las perreras', fecha: '10 de octubre de 2026', estado: 'Aplicada' },
    ],
  },
  {
    id: 2, nombre: 'Milo', especie: 'Gato', raza: 'Doméstico', edad: '2 años', peso: '4 kg',
    foto: 'assets/milo.svg', color: '#F5EAD8',
    proxima: { nombre: 'Triple felina', fecha: '18 de diciembre' },
    medicacion: 'Antipulgas mensual', laboratorio: 'Sin informes',
    vacunas: [
      { id: 21, nombre: 'Triple felina', fecha: '18 de junio de 2026', estado: 'Aplicada' },
      { id: 22, nombre: 'Leucemia felina', fecha: '20 de julio de 2026', estado: 'Aplicada' },
    ],
  },
  {
    id: 3, nombre: 'Toby', especie: 'Perro', raza: 'Beagle', edad: '5 años', peso: '11 kg',
    foto: 'assets/toby.svg', color: '#E4ECF4',
    proxima: { nombre: 'Polivalente', fecha: '5 de enero' },
    medicacion: 'Suplemento articular', laboratorio: '2 informes recibidos',
    vacunas: [
      { id: 31, nombre: 'Antirrábica', fecha: '3 de marzo de 2026', estado: 'Aplicada' },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class MascotasService {
  readonly mascotas = signal<Mascota[]>(structuredClone(INICIALES));
  readonly ultimaSincronizacion = signal<Date>(new Date());
  private siguienteId = 100;

  porId(id: number): Mascota | undefined {
    return this.mascotas().find(m => m.id === id);
  }

  eliminar(id: number): Mascota | undefined {
    const m = this.porId(id);
    this.mascotas.update(lista => lista.filter(x => x.id !== id));
    return m;
  }

  restaurar(m: Mascota, posicion: number): void {
    this.mascotas.update(lista => {
      const copia = [...lista];
      copia.splice(Math.min(posicion, copia.length), 0, m);
      return copia;
    });
  }

  agregar(nombre: string, especie: string): void {
    const nueva: Mascota = {
      id: this.siguienteId++, nombre, especie, raza: 'Sin registrar', edad: 'Sin registrar', peso: '—',
      foto: 'assets/paw.svg', color: '#EEF2F6',
      proxima: { nombre: 'Por programar', fecha: 'Consulta pendiente' },
      medicacion: 'Sin registros activos', laboratorio: 'Sin informes', vacunas: [],
    };
    this.mascotas.update(lista => [...lista, nueva]);
  }

  eliminarVacuna(mascotaId: number, vacunaId: number): void {
    this.mascotas.update(lista => lista.map(m => m.id !== mascotaId ? m : { ...m, vacunas: m.vacunas.filter(v => v.id !== vacunaId) }));
  }

  /** Simula una sincronización con la clínica veterinaria. */
  sincronizar(): Promise<void> {
    return new Promise(resolve => setTimeout(() => {
      this.ultimaSincronizacion.set(new Date());
      resolve();
    }, 1200));
  }
}
