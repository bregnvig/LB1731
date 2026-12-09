import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval, map } from 'rxjs';

type LightState = 'red' | 'yellow' | 'green';

const STATES: LightState[] = ['red', 'yellow', 'green', 'yellow'];

@Component({
  selector: 'loop-builtin-attribute',
  templateUrl: './builtin-attribute.component.html',
  styleUrl: './builtin-attribute.component.scss',
  imports: [NgClass, NgStyle]
})
export class BuiltinAttributeComponent {

  protected state = toSignal(interval(5000).pipe(map(i => STATES[(i + 1) % STATES.length])), { initialValue: STATES[0] });

}
