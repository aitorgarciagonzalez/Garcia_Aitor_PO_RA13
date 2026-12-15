# Botón de confirmación

## Propósito

`app-boton-confirmacion` añade un segundo paso antes de ejecutar acciones delicadas. En reposo muestra el texto principal; la primera pulsación inicia la confirmación y la siguiente confirma. La espera se cancela automáticamente al vencer el plazo o al pulsar Escape.

## Diagrama de estados

`reposo → confirmando → reposo`

Desde `confirmando`, el regreso a `reposo` emite `confirmado` al aceptar, o `cancelado` al vencer el plazo o pulsar Escape.

## Interfaz pública

| Tipo | Nombre | Tipo | Valor inicial | Descripción |
| --- | --- | --- | --- | --- |
| Entrada | `texto` | `string` | `'Aceptar'` | Texto en reposo. |
| Entrada | `textoConfirmacion` | `string` | `'¿Seguro?'` | Texto durante la confirmación. |
| Entrada | `tiempoEspera` | `number` | `3000` | Tiempo máximo en ms; se ajusta a un mínimo de 500. |
| Entrada | `color` | `string` | `'primary'` | Color Ionic en reposo; durante la espera usa `warning`. |
| Entrada | `disabled` | `boolean` | `false` | Deshabilita la interacción. |
| Propiedad | `estado` | `'reposo' \| 'confirmando'` | `'reposo'` | Estado actual de solo lectura. |
| Salida | `confirmado` | `void` | — | Se emite una vez al confirmar. |
| Salida | `cancelado` | `void` | — | Se emite una vez al cancelar. |
| Salida | `estadoCambio` | `EstadoConfirmacion` | — | Se emite cada vez que cambia el estado. |
| Método | `pulsar()` | `void` | — | Inicia o completa la confirmación. |
| Método | `confirmar()` | `void` | — | Confirma la acción pendiente. |
| Método | `cancelar()` | `void` | — | Cancela la acción pendiente. |

## Ejemplo de uso

```html
<app-boton-confirmacion
  texto="Borrar"
  textoConfirmacion="¿Borrar ahora?"
  (confirmado)="borrarRegistro()"
  (cancelado)="registrarCancelacion()"
/>
```

## Teclado y accesibilidad

El botón se activa con Enter o Espacio como cualquier botón nativo de Ionic. Escape cancela mientras se espera la segunda pulsación. El texto se anuncia con `aria-live="polite"`.
