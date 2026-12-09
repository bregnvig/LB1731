import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval, map } from 'rxjs';

@Component({
  selector: 'loop-ng-switch',
  templateUrl: './ng-switch.component.html',
  styleUrl: './ng-switch.component.scss'
})
export class NgSwitchComponent {

  protected selectedNumber = toSignal(interval(1000).pipe(map(i => (i + 1) % 3)));

}
