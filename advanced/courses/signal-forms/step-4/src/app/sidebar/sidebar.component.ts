import { AsyncPipe } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { Playground } from '../model';
import { DefaultDescriptionPipe, DistancePipe, HumanizeDistancePipe } from '../pipe';
import { LocationService } from '../service';

@Component({
  selector: 'loop-sidebar',
  templateUrl: './sidebar.component.html',
  imports: [FaIconComponent, DefaultDescriptionPipe, HumanizeDistancePipe, AsyncPipe, DistancePipe]
})
export class SidebarComponent {

  playgrounds = input<Playground[] | null>([]);
  selected = output<Playground>();
  edit = output<Playground>();

  protected selectedPlayground = signal<Playground | undefined>(undefined);
  protected location$ = inject(LocationService).location$;

  protected selectPlayground(playground: Playground): void {
    this.selectedPlayground.set(playground);
    this.selected.emit(playground);
  }

}
