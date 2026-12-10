import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MyFirstPipe } from '../my-first/my-first.pipe';
import { MyFirstImpurePipe } from './my-first-impure.pipe';

@Component({
  selector: 'loop-my-first-impure',
  templateUrl: './my-first-impure.component.html',
  styleUrl: './my-first-impure.component.scss',
  imports: [FormsModule, MyFirstPipe, MyFirstImpurePipe]
})
export class MyFirstImpureComponent {

  protected myFirst = signal('pipe');

  protected usingAMethod(value: string) {
    console.log('In a method');
    return `Using method ${value}`;
  }

  // An event bound in the template is enough to run change detection
  protected noop() {
  }
}
