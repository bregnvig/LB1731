import { Component, model, output } from '@angular/core';
import { FormValueControl, transformedValue } from '@angular/forms/signals';
import { Coordinate } from '../model';

const LAT_LNG =
  /^(-?\d+\.?\d*), *(-?\d+\.?\d*)$/;
const parsePosition = (text: string) => {
  if (!text.trim()) return { value: null };
  const m = LAT_LNG.exec(text.trim());
  return m
    ? { value: { lat: +m[1], lng: +m[2] } }
    : { error: { kind: 'position' } };
}

@Component({
  selector: 'loop-position-control',
  template: `
<input #input id="position"
  [value]="text()"
  class="form-control" type="text"
  (input)="text.set(input.value)"
  (blur)="touch.emit()"/>`,
  styles: `:host.ng-invalid.ng-touched input {
  border-left: 5px solid #a94442; }`,
})
export class PositionControlComponent
  implements FormValueControl<Coordinate | null> {
  value = model.required<Coordinate | null>();
  touch = output<void>();
  protected text = transformedValue(
    this.value, {
    parse: parsePosition,
    format: position => position ? `${position.lat}, ${position.lng}` : '',
  });
}
