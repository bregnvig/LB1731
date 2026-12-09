import { Routes } from '@angular/router';
import { BuiltinAttributeClassDotComponent } from './attribute/builtin-attribute/builtin-attribute-class-dot.component';
import { BuiltinAttributeComponent } from './attribute/builtin-attribute/builtin-attribute.component';
import { FocusEmptyComponent } from './attribute/focus-empty/focus-empty.component';
import { SelectAllComponent } from './attribute/select-all/select-all.component';
import { DirectivesComponent } from './directives.component';
import { IsInRoleComponent } from './structural/is-in-role/is-in-role.component';
import { NgForComponent } from './structural/ng-for/ng-for.component';
import { NgIfComponent } from './structural/ng-if/ng-if.component';
import { NgSwitchComponent } from './structural/ng-switch/ng-switch.component';

export const DirectivesRoutes: Routes = [
  {
    path: '',
    component: DirectivesComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'attribute' },
      {
        path: 'attribute',
        children: [
          { path: 'built-in', component: BuiltinAttributeComponent },
          { path: 'built-in-class-dot', component: BuiltinAttributeClassDotComponent },
          { path: 'select-all', component: SelectAllComponent },
          { path: 'focus-empty', component: FocusEmptyComponent },
          { path: '**', redirectTo: 'built-in' },
        ]
      },
      {
        path: 'structural',
        children: [
          { path: 'ng-if', component: NgIfComponent },
          { path: 'ng-for', component: NgForComponent },
          { path: 'ng-switch', component: NgSwitchComponent },
          { path: 'is-in-role', component: IsInRoleComponent },
          { path: '**', redirectTo: 'ng-if' },
        ]
      },
    ]
  }
];
