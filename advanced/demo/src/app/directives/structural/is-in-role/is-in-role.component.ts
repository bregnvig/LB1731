import { Component, inject } from '@angular/core';
import { IsInRoleDirective } from '../is-in-role.directive';
import { ROLES, UserService } from '../user.service';

@Component({
  selector: 'loop-is-in-role',
  templateUrl: './is-in-role.component.html',
  styleUrl: './is-in-role.component.scss',
  imports: [IsInRoleDirective]
})
export class IsInRoleComponent {

  protected userService = inject(UserService);
  protected roles = ROLES;

}
