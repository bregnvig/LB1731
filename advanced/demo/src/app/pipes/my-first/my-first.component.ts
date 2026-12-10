import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MyFirstPipe } from './my-first.pipe';

@Component({
  selector: 'loop-my-first',
  imports: [FormsModule, MyFirstPipe],
  templateUrl: './my-first.component.html',
  styleUrl: './my-first.component.scss'
})
export class MyFirstComponent {

  protected myInput = signal('pipe');

}
