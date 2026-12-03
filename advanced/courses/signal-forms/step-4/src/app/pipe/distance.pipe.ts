import { Pipe, PipeTransform, inject } from '@angular/core';
import { Coordinate } from '../model';
import { LocationService } from '../service';

@Pipe({
  name: 'distance'
})
export class DistancePipe implements PipeTransform {

  #locationService = inject(LocationService);

  transform(value: Coordinate, location: Coordinate | undefined): number | string {
    return location ? this.#locationService.getDistance(location, value) : 'Ukendt';
  }

}
