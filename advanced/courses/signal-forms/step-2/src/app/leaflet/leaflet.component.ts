import { afterNextRender, ChangeDetectionStrategy, Component, effect, input, signal } from '@angular/core';
import { control, latLng, Map as LeafletMap, map as mapContructor, tileLayer } from 'leaflet';
import { Center } from './center';
import { Marker } from './marker';
import { MarkerFactory } from './marker-factory';

const isMarker = (marker: Marker | undefined): marker is NonNullable<Marker> => !!marker;

/* tslint:disable:component-selector-name */
/* tslint:disable:component-selector-prefix */
@Component({
    selector: 'leaflet',
    template: '<div class="vh-100 vw-100 overflow-hidden" [id]="mapId()"></div>',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LeafletComponent {

  mapId = input('leafletMap');
  markers = input<Marker[]>([]);
  center = input<Center>();

  #map = signal<LeafletMap | undefined>(undefined);

  constructor() {
    afterNextRender(() => {
      const _map = mapContructor(this.mapId(), {
        zoomControl: false,
        center: undefined,
        zoom: 7,
        minZoom: 4,
        maxZoom: 19,
        layers: [tileLayer('///{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        })]
      });
      control.zoom({ position: 'topleft' }).addTo(_map);
      control.scale().addTo(_map);
      this.#map.set(_map);
    });

    effect(() => {
      const _map = this.#map();
      const center = this.center();
      if (_map && center) {
        _map.setView(latLng(center.lat, center.lng), center.zoom);
      }
    });

    effect(onCleanup => {
      const _map = this.#map();
      if (!_map) {
        return;
      }
      const markers = this.markers().filter(isMarker).map(m => MarkerFactory.newMarker(latLng(m.lat, m.lng), false, m.message ?? ''));
      markers.forEach(m => m.addTo(_map));
      onCleanup(() => markers.forEach(m => _map.removeLayer(m)));
    });
  }

}
