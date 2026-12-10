import { afterNextRender, Component, effect, input, signal } from '@angular/core';
import { control, latLng, Map as LeafletMap, map as createMap, tileLayer } from 'leaflet';
import { Center } from './center';
import { Marker } from './marker';
import { MarkerFactory } from './marker-factory';

const isMarker = (marker: Marker): marker is NonNullable<Marker> => !!marker;

@Component({
  selector: 'loop-leaflet',
  template: '<div class="vh-100 vw-100 overflow-hidden" [id]="mapId()"></div>',
})
export class LeafletComponent {

  mapId = input('leafletMap');
  markers = input<Marker[]>([]);
  center = input<Center>();

  #map = signal<LeafletMap | undefined>(undefined);

  constructor() {
    afterNextRender(() => {
      const map = createMap(this.mapId(), {
        zoomControl: false,
        center: undefined,
        zoom: 7,
        minZoom: 4,
        maxZoom: 19,
        layers: [tileLayer('///{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        })]
      });
      control.zoom({ position: 'topleft' }).addTo(map);
      control.scale().addTo(map);
      this.#map.set(map);
    });

    effect(() => {
      const map = this.#map();
      const center = this.center();
      if (map && center) {
        map.setView(latLng(center.lat, center.lng), center.zoom);
      }
    });

    effect(onCleanup => {
      const map = this.#map();
      if (!map) {
        return;
      }
      const markers = this.markers().filter(isMarker).map(m => MarkerFactory.newMarker(latLng(m.lat, m.lng), false, m.message ?? ''));
      markers.forEach(m => m.addTo(map));
      onCleanup(() => markers.forEach(m => map.removeLayer(m)));
    });
  }

}
