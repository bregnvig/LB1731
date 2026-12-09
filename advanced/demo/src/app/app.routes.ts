import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'rxjs',
    loadChildren: () => import('./rxjs/rxjs.module').then(m => m.RxJSModule)
  },
  {
    path: 'di',
    loadChildren: () => import('./di/di.module').then(m => m.DIModule)
  },
  {
    path: 'components',
    loadChildren: () => import('./components/components.routes').then(m => m.ComponentsRoutes)
  },
  {
    path: 'reactive-forms',
    loadChildren: () => import('./reactive-forms/reactive-forms.module').then(m => m.ReactiveFormsModule)
  },
  {
    path: 'signal-forms',
    loadChildren: () => import('./signal-forms/signal-forms.routes').then(m => m.SignalFormsRoutes)
  },
  {
    path: 'routing',
    loadChildren: () => import('./routing/routing.module').then(m => m.RoutingModule)
  },
  {
    path: 'signals',
    loadChildren: () => import('./signals/signals-routes').then(m => m.SignalsRoutes)
  },
  {
    path: 'pipes',
    data: {
      preload: false
    },
    loadChildren: () => import('./pipes/pipes.routes').then(m => m.PipesRoutes)
  },
  {
    path: 'directives',
    loadChildren: () => import('./directives/directives.routes').then(m => m.DirectivesRoutes)
  },
  {
    path: 'state-management',
    loadChildren: () => import('./state-management/state-management.routes').then(m => m.StateManagementRoutes)
  },
  {
    path: 'performance',
    loadChildren: () => import('./performance/performance.routes').then(m => m.PerformanceRoutes)
  },
  {
    path: '**',
    redirectTo: 'rxjs'
  }
];
