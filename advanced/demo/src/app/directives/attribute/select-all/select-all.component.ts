import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpandDirective } from '../../../shared/directive/expand.directive';
import { SelectAllDirective } from '../../../shared/directive/select-all.directive';

@Component({
  selector: 'loop-select-all',
  templateUrl: './select-all.component.html',
  styleUrl: './select-all.component.scss',
  imports: [FormsModule, SelectAllDirective, ExpandDirective]
})
export class SelectAllComponent {

  protected text = signal('lorem ipsum dolor');
  protected hasFocus = signal(false);

}
