import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CollapseStateComponent } from './collapse-state/collapse-state.component';

const createCards = () => Array.from({ length: 2500 }, (_, index) => ({ orderNo: index, timestamp: new Date() }));

@Component({
  selector: 'loop-ng-for',
  templateUrl: './ng-for.component.html',
  styleUrl: './ng-for.component.scss',
  imports: [DatePipe, CollapseStateComponent]
})
export class NgForComponent {

  protected cards = signal(createCards());
  protected trackById = signal(true);

  protected simulate() {
    this.cards.set(createCards());
  }

}
