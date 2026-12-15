import { Component } from '@angular/core';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonItem, IonList, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { BotonConfirmacionComponent, EstadoConfirmacion } from '../components/boton-confirmacion/boton-confirmacion.component';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  templateUrl: './catalogo.page.html',
  styleUrl: './catalogo.page.scss',
  imports: [BotonConfirmacionComponent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonItem, IonList, IonTitle, IonToolbar]
})
export class CatalogoPage {
  readonly eventos: string[] = [];

  registrar(origen: string, evento: string): void {
    const hora = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
    this.eventos.unshift(`${hora} · ${origen} · ${evento}`);
  }

  registrarEstado(origen: string, estado: EstadoConfirmacion): void {
    this.registrar(origen, `estadoCambio: ${estado}`);
  }
}
