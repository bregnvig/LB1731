import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'humanizeDistance'
})
export class HumanizeDistancePipe implements PipeTransform {

  transform(value: number | 'Unknown location'): string {
    if (value === 'Unknown location') {
      return value;
    }
    return value > 2000 ? 'Go get a cab' : `${value} m`;
  }

}
