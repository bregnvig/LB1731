import { Component, computed, inject, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { noop } from 'rxjs';
import { EditPlaygroundModalComponent } from './edit-playground-modal/edit-playground-modal.component';
import { FooterComponent } from './footer/footer.component';
import { Center, LeafletComponent, Marker } from './leaflet';
import { LocationSwitcherComponent } from './location-switcher/location-switcher.component';
import { Playground } from './model';
import { AuthService, LocationService, PlaygroundService, Role } from './service';
import { SidebarComponent } from './sidebar/sidebar.component';

const DENMARK: Center = { lat: 56.360029, lng: 10.746635 };

@Component({
  selector: 'loop-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [SidebarComponent, FooterComponent, LeafletComponent, LocationSwitcherComponent]
})
export class AppComponent {

  #service = inject(PlaygroundService);
  #locationService = inject(LocationService);
  #modal = inject(NgbModal);
  #auth = inject(AuthService);

  protected playground = signal<Playground | undefined>(undefined);
  protected center = computed<Center>(() => {
    const location = this.#locationService.location();
    return location ? { ...location, zoom: 12 } : DENMARK;
  });
  protected markers = computed<Marker[]>(() => [this.#locationService.location(), this.playground()?.position]);
  protected playgrounds = computed(() => {
    const location = this.#locationService.location();
    return location
      ? [...this.#service.playgrounds()].sort((a, b) =>
        this.#locationService.getDistance(a.position, location) - this.#locationService.getDistance(b.position, location))
      : [];
  });

  protected setRole(role: Role) {
    this.#auth.setRole(role);
  }

  protected edit(playground: Playground) {
    EditPlaygroundModalComponent.open(this.#modal, playground).then(p => this.#service.update({ ...playground, ...p }), noop);
  }

}
