import { Component, input } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'loop-collapse-state',
  templateUrl: './collapse-state.component.html',
  styleUrl: './collapse-state.component.scss',
  imports: [NgbCollapse]
})
export class CollapseStateComponent {

  index = input.required<number>();

}
