import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { Coordinate } from '../model';

// Used when the student blocks location (or none is available): Blågårds Plads, Copenhagen
export const BLAAGAARDS_PLADS: Coordinate = { lat: 55.6866, lng: 12.5586 };

const sameLocation = (a?: Coordinate, b?: Coordinate) => a?.lat === b?.lat && a?.lng === b?.lng;

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  readonly #location = signal<Coordinate | undefined>(undefined, { equal: sameLocation });
  readonly location = this.#location.asReadonly();
  // True when the browser gives no location: the app then shows the location switcher
  readonly #unavailable = signal(false);
  readonly unavailable = this.#unavailable.asReadonly();

  constructor() {
    const watchId = window.navigator.geolocation.watchPosition(position => {
      this.#location.set({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      });
    }, () => {
      if (!this.#location()) {
        console.warn('No geolocation, using Blågårds Plads as location');
        this.#location.set(BLAAGAARDS_PLADS);
        this.#unavailable.set(true);
      }
    });
    inject(DestroyRef).onDestroy(() => window.navigator.geolocation.clearWatch(watchId));
  }

  setLocation(location: Coordinate) {
    this.#location.set(location);
  }

  getDistance(p1: Coordinate, p2: Coordinate) {

    const c = Math.cos;
    const p = 0.017453292519943295;    // Math.PI / 180

    const a = 0.5 - c((p2.lat - p1.lat) * p) / 2 + c(p1.lat * p) * c(p2.lat * p) * (1 - c((p2.lng - p1.lng) * p)) / 2;

    return Math.floor(12742000 * Math.asin(Math.sqrt(a))); // 2 * R; R = 6371 km
  }
}
