import { DestroyRef, inject, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myFirst'
})
export class MyFirstPipe implements PipeTransform {

  constructor() {
    inject(DestroyRef).onDestroy(() => console.log('Pure pipe destroyed'));
  }

  transform(value: string): `My first ${string}` {
    console.log(`Pure ${value}`);
    return `My first ${value}`;
  }

}
