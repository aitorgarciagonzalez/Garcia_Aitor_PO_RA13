import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton, IonCheckbox, IonContent, IonDatetime, IonDatetimeButton, IonHeader,
  IonInput, IonItem, IonLabel, IonList, IonModal, IonNote, IonSelect, IonSelectOption,
  IonTitle, IonToolbar, ToastController
} from '@ionic/angular/standalone';
import { Sala, SalasService } from '../services/salas.service';

@Component({
  selector: 'app-reserva',
  templateUrl: './reserva.page.html',
  styleUrls: ['./reserva.page.scss'],
  standalone: true,
  imports: [
    FormsModule, IonButton, IonCheckbox, IonContent, IonDatetime, IonDatetimeButton,
    IonHeader, IonInput, IonItem, IonLabel, IonList, IonModal, IonNote, IonSelect,
    IonSelectOption, IonTitle, IonToolbar
  ]
})
export class ReservaPage {
  private readonly salasService = inject(SalasService);
  private readonly toastController = inject(ToastController);

  readonly salas = this.salasService.getSalas();
  readonly fechaMinima = this.calcularFechaMinima();
  correo = '';
  asistentes = 1;
  salaId = '';
  proyector = false;
  fecha = this.fechaMinima;
  correoTocado = false;
  correoValido = false;
  formularioTocado = false;

  get salaSeleccionada(): Sala | undefined {
    return this.salasService.getSala(this.salaId);
  }

  get formularioValido(): boolean {
    return this.correoValido && this.asistentes >= 1 && this.asistentes <= 60 &&
      !!this.salaSeleccionada && !!this.fecha && this.fecha >= this.fechaMinima &&
      (!this.salaSeleccionada || this.asistentes <= this.salaSeleccionada.aforo);
  }

  private calcularFechaMinima(): string {
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    return new Date(manana.getTime() - manana.getTimezoneOffset() * 60_000)
      .toISOString().slice(0, 10);
  }

  validarCorreo(event: CustomEvent<{ value?: string | null }>): void {
    this.correo = event.detail.value ?? '';
    this.correoTocado = true;
    this.correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.correo);
  }

  cambiarSala(event: CustomEvent<{ value: string }>): void {
    this.salaId = event.detail.value;
  }

  async reservar(): Promise<void> {
    this.formularioTocado = true;
    if (!this.formularioValido || !this.salaSeleccionada) return;
    const toast = await this.toastController.create({
      message: `Reserva confirmada: ${this.salaSeleccionada.nombre} para ${this.asistentes} personas`,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
    this.reiniciarFormulario();
  }

  private reiniciarFormulario(): void {
    this.correo = '';
    this.correoValido = false;
    this.correoTocado = false;
    this.asistentes = 1;
    this.salaId = '';
    this.proyector = false;
    this.fecha = this.fechaMinima;
    this.formularioTocado = false;
  }
}
