import { DestroyRef, inject, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myFirstImpure',
  pure: false
})
export class MyFirstImpurePipe implements PipeTransform {

  constructor() {
    inject(DestroyRef).onDestroy(() => console.log('Impure pipe destroyed'));
  }

  transform(value: string): string {
    console.log(`Impure ${value}`);
    return `My first impure ${value}`;
  }

}
