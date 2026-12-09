import { provideHttpClient, withXhr } from '@angular/common/http';
import { inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { NG_STATUS_CLASSES } from '@angular/forms/signals/compat';
import { bootstrapApplication } from '@angular/platform-browser';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection(),
    provideHttpClient(withXhr()),
    provideSignalFormsConfig({ classes: NG_STATUS_CLASSES }),
    provideAppInitializer(() => inject(FaIconLibrary).addIconPacks(fas)),
  ]
}).catch(err => console.error(err));
