import { inject, Pipe, PipeTransform } from '@angular/core';
import { Coordinate } from '../model';
import { LocationService } from '../service';

@Pipe({
  name: 'distance',
})
export class DistancePipe implements PipeTransform {

  #locationService = inject(LocationService);

  transform(value: Coordinate, location: Coordinate | undefined): `${number}m` | 'Unknown location' {
    return location
      ? `${this.#locationService.getDistance(location, value)}m`
      : 'Unknown location';
  }

}
