import { Component, input, model, output } from '@angular/core';
import { FormValueControl, transformedValue } from '@angular/forms/signals';

// ddMMyy-xxxx, the dash may be left out
const CPR = /^(\d{2})(\d{2})(\d{2})-?(\d{4})$/;

// Leap year 2000, so 29 February is always a date
function isDate(day: number, month: number) {
  const date = new Date(2000, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day;
}

// The control knows what a CPR number looks like: every parent gets this error
function parseCpr(text: string) {
  const match = CPR.exec(text.trim());
  if (!text.trim()) {
    return { value: '' };
  }
  return match && isDate(+match[1], +match[2])
    ? { value: match.slice(1).join('') }
    : { error: { kind: 'cpr' } };
}

@Component({
  selector: 'loop-cpr-control',
  template: `
    <input [value]="cpr()" (input)="cpr.set($any($event.target).value)"
      (blur)="touch.emit()" [disabled]="disabled()"
      id="cpr" type="text" class="form-control" placeholder="ddMMyy-xxxx">
  `,
  // The ng-* classes land on the host, not on the input
  styles: `
    @import "src/scss/variables";

    :host.ng-invalid.ng-touched input {
      border-color: $danger;
      box-shadow: inset 3px 0 0 $danger;
    }
  `,
})
export class CprControlComponent implements FormValueControl<string> {

  value = model('');         // writeValue + registerOnChange
  disabled = input(false);   // setDisabledState
  touch = output<void>();    // registerOnTouched

  // The model holds ten digits, the input shows ddMMyy-xxxx
  protected cpr = transformedValue(this.value, {
    parse: parseCpr,
    // ngModel writes null first
    format: (cpr: string | null) => cpr ? `${cpr.slice(0, 6)}-${cpr.slice(6)}` : '',
  });

}
