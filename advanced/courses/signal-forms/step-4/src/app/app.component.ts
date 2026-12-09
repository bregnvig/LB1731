import { Component, computed, inject, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { noop } from 'rxjs';
import { EditPlaygroundModalComponent } from './edit-playground-modal/edit-playground-modal.component';
import { FooterComponent } from './footer/footer.component';
import { LeafletComponent, Marker } from './leaflet';
import { Playground } from './model';
import { LocationService, PlaygroundService } from './service';
import { SidebarComponent } from './sidebar/sidebar.component';

@Component({
  selector: 'loop-root',
  templateUrl: './app.component.html',
  imports: [SidebarComponent, FooterComponent, LeafletComponent]
})
export class AppComponent {

  #service = inject(PlaygroundService);
  #locationService = inject(LocationService);
  #modal = inject(NgbModal);

  protected playground = signal<Playground | undefined>(undefined);
  protected center = this.#locationService.location;
  protected markers = computed<Marker[]>(() => {
    const playground = this.playground();
    return playground ? [this.#locationService.location(), playground.position] : [];
  });
  protected playgrounds = computed(() => {
    const location = this.#locationService.location();
    return location
      ? [...this.#service.playgrounds()].sort((a, b) =>
        this.#locationService.getDistance(a.position, location) - this.#locationService.getDistance(b.position, location))
      : [];
  });

  protected edit(playground: Playground) {
    EditPlaygroundModalComponent.open(this.#modal, playground).then(p => this.#service.update({ ...playground, ...p }), noop);
  }

}
