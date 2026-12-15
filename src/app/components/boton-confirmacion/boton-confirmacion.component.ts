import { Component, EventEmitter, HostListener, Input, OnDestroy, Output } from '@angular/core';
import { IonButton } from '@ionic/angular/standalone';

/** Estados posibles del botón de confirmación. */
export type EstadoConfirmacion = 'reposo' | 'confirmando';

/**
 * Botón reutilizable que pide una segunda pulsación antes de ejecutar una acción.
 * @example <app-boton-confirmacion texto="Borrar" (confirmado)="borrar()" />
 */
@Component({
  selector: 'app-boton-confirmacion',
  standalone: true,
  imports: [IonButton],
  templateUrl: './boton-confirmacion.component.html',
  styleUrl: './boton-confirmacion.component.scss'
})
export class BotonConfirmacionComponent implements OnDestroy {
  /** Texto que se muestra en reposo. @default 'Aceptar' */
  @Input() texto = 'Aceptar';
  /** Texto que se muestra mientras espera la segunda pulsación. @default '¿Seguro?' */
  @Input() textoConfirmacion = '¿Seguro?';
  /** Tiempo máximo para confirmar, en milisegundos. Nunca es inferior a 500. @default 3000 */
  @Input()
  get tiempoEspera(): number { return this._tiempoEspera; }
  set tiempoEspera(valor: number) {
    this._tiempoEspera = Math.max(500, Number(valor) || 3000);
    if (this.estado === 'confirmando') this.iniciarTemporizador();
  }
  private _tiempoEspera = 3000;
  /** Color Ionic utilizado en reposo. @default 'primary' */
  @Input() color = 'primary';
  /** Deshabilita la interacción del botón. @default false */
  @Input() disabled = false;

  /** Estado actual de solo lectura para quien consume el componente. */
  get estado(): EstadoConfirmacion { return this._estado; }
  private _estado: EstadoConfirmacion = 'reposo';

  /** Se emite una vez cuando la acción queda confirmada. */
  @Output() confirmado = new EventEmitter<void>();
  /** Se emite una vez si vence el tiempo o se pulsa Escape. */
  @Output() cancelado = new EventEmitter<void>();
  /** Se emite al entrar o salir del estado de confirmación. */
  @Output() estadoCambio = new EventEmitter<EstadoConfirmacion>();

  private temporizador?: ReturnType<typeof setTimeout>;

  /** Inicia la espera o confirma con la segunda pulsación. */
  pulsar(): void {
    if (this.disabled) return;
    if (this.estado === 'reposo') {
      this.cambiarEstado('confirmando');
      this.iniciarTemporizador();
    } else {
      this.confirmar();
    }
  }

  /** Emite la confirmación y vuelve a reposo. */
  confirmar(): void {
    if (this.estado !== 'confirmando') return;
    this.cambiarEstado('reposo');
    this.confirmado.emit();
  }

  /** Emite la cancelación y vuelve a reposo. */
  cancelar(): void {
    if (this.estado !== 'confirmando') return;
    this.cambiarEstado('reposo');
    this.cancelado.emit();
  }

  /** Cancela la espera al pulsar Escape. */
  @HostListener('document:keydown.escape')
  alPulsarEscape(): void {
    if (this.estado === 'confirmando') this.cancelar();
  }

  /** Limpia cualquier temporizador al retirar el componente. */
  ngOnDestroy(): void { this.limpiarTemporizador(); }

  private cambiarEstado(estado: EstadoConfirmacion): void {
    if (this._estado === estado) return;
    this.limpiarTemporizador();
    this._estado = estado;
    this.estadoCambio.emit(estado);
  }

  private iniciarTemporizador(): void {
    this.limpiarTemporizador();
    this.temporizador = setTimeout(() => this.cancelar(), this.tiempoEspera);
  }

  private limpiarTemporizador(): void {
    if (this.temporizador !== undefined) clearTimeout(this.temporizador);
    this.temporizador = undefined;
  }
}
