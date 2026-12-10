import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgbNav, NgbNavItem, NgbNavLink } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'loop-pipes',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, NgbNav, NgbNavLink, NgbNavItem],
  template: `
    <ul ngbNav class="nav-tabs mb-3">
      <li ngbNavItem="json">
        <a ngbNavLink routerLink="json" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">JSON</a>
      </li>
      <li ngbNavItem="keyvalue">
        <a ngbNavLink routerLink="keyvalue" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">KeyValue</a>
      </li>
      <li ngbNavItem="async">
        <a ngbNavLink routerLink="async" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Async</a>
      </li>
      <li ngbNavItem="my-first">
        <a ngbNavLink routerLink="my-first" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">My first</a>
      </li>
      <li ngbNavItem="my-first-impure">
        <a ngbNavLink routerLink="my-first-impure" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">My first impure</a>
      </li>
    </ul>
    <router-outlet />
  `
})
export class PipesComponent {
}
