import { Component, signal } from '@angular/core';

@Component({
  selector: 'loop-ng-if',
  templateUrl: './ng-if.component.html',
  styleUrl: './ng-if.component.scss'
})
export class NgIfComponent {

  protected blue = signal(false);

}
