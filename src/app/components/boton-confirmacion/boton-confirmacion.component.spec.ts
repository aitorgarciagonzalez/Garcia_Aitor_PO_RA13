import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BotonConfirmacionComponent } from './boton-confirmacion.component';

describe('BotonConfirmacionComponent', () => {
  let fixture: ComponentFixture<BotonConfirmacionComponent>;
  let component: BotonConfirmacionComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [BotonConfirmacionComponent] }).compileComponents();
    fixture = TestBed.createComponent(BotonConfirmacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('muestra el texto predeterminado en reposo', () => {
    expect(fixture.nativeElement.textContent).toContain('Aceptar');
    expect(component.estado).toBe('reposo');
  });

  it('el clic del DOM muestra la confirmación y emite el cambio de estado', () => {
    const cambios = jasmine.createSpy('estadoCambio');
    component.estadoCambio.subscribe(cambios);
    fixture.nativeElement.querySelector('ion-button').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('¿Seguro?');
    expect(cambios).toHaveBeenCalledOnceWith('confirmando');
  });

  it('dos clics del DOM confirman una sola vez', () => {
    const confirmado = jasmine.createSpy('confirmado');
    component.confirmado.subscribe(confirmado);
    const boton: HTMLElement = fixture.nativeElement.querySelector('ion-button');
    boton.click();
    fixture.detectChanges();
    boton.click();
    expect(confirmado).toHaveBeenCalledTimes(1);
    expect(component.estado).toBe('reposo');
  });

  it('cancela al vencer el tiempo y vuelve a reposo', fakeAsync(() => {
    component.tiempoEspera = 800;
    const cancelado = jasmine.createSpy('cancelado');
    component.cancelado.subscribe(cancelado);
    fixture.nativeElement.querySelector('ion-button').click();
    tick(800);
    expect(cancelado).toHaveBeenCalledTimes(1);
    expect(component.estado).toBe('reposo');
  }));

  it('no cambia de estado cuando está deshabilitado', () => {
    component.disabled = true;
    fixture.detectChanges();
    fixture.nativeElement.querySelector('ion-button').click();
    expect(component.estado).toBe('reposo');
  });

  it('ajusta el tiempo de espera al mínimo de 500 ms', () => {
    component.tiempoEspera = 100;
    expect(component.tiempoEspera).toBe(500);
  });

  it('Escape cancela la espera', () => {
    const cancelado = jasmine.createSpy('cancelado');
    component.cancelado.subscribe(cancelado);
    component.pulsar();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(cancelado).toHaveBeenCalledTimes(1);
    expect(component.estado).toBe('reposo');
  });
});
