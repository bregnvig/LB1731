import { Component, model, output } from '@angular/core';
import { FormValueControl, transformedValue } from '@angular/forms/signals';
import { Coordinate } from '../model';

const LAT_LNG = /^(-?\d+\.?\d*), *(-?\d+\.?\d*)$/;

function parsePosition(text: string) {
  const m = LAT_LNG.exec(text.trim());
  return m
    ? { value: { lat: +m[1], lng: +m[2] } }
    : { error: { kind: 'position' } };
}

@Component({
  selector: 'loop-position-control',
  template: `
    <input [value]="text()"
      (input)="text.set($any($event.target).value)"
      (blur)="touch.emit()" id="position"
      class="form-control">
  `,
  styles: `
    :host.ng-invalid.ng-touched input {
      border-left: 5px solid #a94442;
    }
  `,
})
export class PositionControlComponent
  implements FormValueControl<Coordinate> {
  value = model.required<Coordinate>();
  touch = output<void>();
  protected text = transformedValue(this.value, {
    parse: parsePosition,
    format: ({ lat, lng }) => `${lat}, ${lng}`,
  });
}
