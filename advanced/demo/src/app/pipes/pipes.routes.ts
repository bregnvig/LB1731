import { Routes } from '@angular/router';
import { AsyncPipeComponent } from './async-pipe/async-pipe.component';
import { JsonComponent } from './json/json.component';
import { KeyValueComponent } from './key-value/key-value.component';
import { MyFirstImpureComponent } from './my-first-impure/my-first-impure.component';
import { MyFirstComponent } from './my-first/my-first.component';
import { PipesComponent } from './pipes/pipes.component';

export const PipesRoutes: Routes = [
  {
    path: '',
    component: PipesComponent,
    children: [
      { path: 'json', component: JsonComponent },
      { path: 'keyvalue', component: KeyValueComponent },
      { path: 'async', component: AsyncPipeComponent },
      { path: 'my-first', component: MyFirstComponent },
      { path: 'my-first-impure', component: MyFirstImpureComponent },
      { path: '**', redirectTo: 'json' },
    ]
  }
];
