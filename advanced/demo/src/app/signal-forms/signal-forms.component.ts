import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgbNav, NgbNavItem, NgbNavLink } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'loop-signal-forms',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, NgbNav, NgbNavLink, NgbNavItem],
  template: `
    <ul ngbNav class="nav-tabs mb-3">
      <li ngbNavItem="top-5">
        <a ngbNavLink routerLink="top-5" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">TOP - 5</a>
      </li>
      <li ngbNavItem="form-array">
        <a ngbNavLink routerLink="form-array" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Arrays</a>
      </li>
      <li ngbNavItem="validators">
        <a ngbNavLink routerLink="validators" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Validators</a>
      </li>
      <li ngbNavItem="custom-controls">
        <a ngbNavLink routerLink="custom-controls" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Custom controls</a>
      </li>
      <li ngbNavItem="interop">
        <a ngbNavLink routerLink="interop" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Reactive &amp; template</a>
      </li>
    </ul>
    <router-outlet></router-outlet>
  `
})
export class SignalFormsComponent {
}
