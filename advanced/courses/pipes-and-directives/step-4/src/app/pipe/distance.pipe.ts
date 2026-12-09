import { inject, Pipe, PipeTransform } from '@angular/core';
import { Coordinate } from '../model';
import { LocationService } from '../service';

@Pipe({
  name: 'distance',
  pure: false,
})
export class DistancePipe implements PipeTransform {

  #locationService = inject(LocationService);
  #location = this.#locationService.location;

  transform(value: Coordinate): `${number}m` | 'Unknown location' {
    const location = this.#location();
    return location
      ? `${this.#locationService.getDistance(location, value)}m`
      : 'Unknown location';
  }

}
