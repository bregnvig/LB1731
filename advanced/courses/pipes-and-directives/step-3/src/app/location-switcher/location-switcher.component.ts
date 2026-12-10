import { Component, inject } from '@angular/core';
import { Coordinate } from '../model';
import { BLAAGAARDS_PLADS, LocationService } from '../service';

const PLACES: { name: string, position: Coordinate }[] = [
  { name: 'Rådhuspladsen', position: { lat: 55.6761, lng: 12.5683 } },
  { name: 'Østerbro', position: { lat: 55.7215, lng: 12.5786 } },
  { name: 'Blågårds Plads', position: BLAAGAARDS_PLADS },
];

// Shown only when the browser gives no location, so the location can still be changed
@Component({
  selector: 'loop-location-switcher',
  template: `
    @if (unavailable()) {
      <div class="d-flex align-items-center gap-2 mt-2">
        <label for="location">Location</label>
        <select #select id="location" class="form-select form-select-sm" (change)="setLocation(select.selectedIndex)">
          @for (place of places; track place.name) {
            <option [selected]="place.position === location()">{{place.name}}</option>
          }
        </select>
      </div>
    }
  `,
})
export class LocationSwitcherComponent {

  #locationService = inject(LocationService);

  protected places = PLACES;
  protected location = this.#locationService.location;
  protected unavailable = this.#locationService.unavailable;

  protected setLocation(index: number) {
    this.#locationService.setLocation(PLACES[index].position);
  }

}
