import { Routes } from '@angular/router';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { NG_STATUS_CLASSES } from '@angular/forms/signals/compat';
import { CustomControlsComponent } from './custom-controls/custom-controls.component';
import { InteropComponent } from './interop/interop.component';
import { FormArrayComponent } from './form-array/form-array.component';
import { SignalFormsComponent } from './signal-forms.component';
import { TopFiveComponent } from './top-five/top-five.component';
import { ValidatorsComponent } from './validators/validators.component';

export const SignalFormsRoutes: Routes = [
  {
    path: '',
    component: SignalFormsComponent,
    // Signal forms add no ng-* classes by default. This puts ng-valid, ng-invalid, ng-touched... back
    providers: [provideSignalFormsConfig({ classes: NG_STATUS_CLASSES })],
    children: [
      { path: 'top-5', component: TopFiveComponent },
      { path: 'form-array', component: FormArrayComponent },
      { path: 'validators', component: ValidatorsComponent },
      { path: 'custom-controls', component: CustomControlsComponent },
      { path: 'interop', component: InteropComponent },
      { path: '**', redirectTo: 'top-5' },
    ]
  }
];
