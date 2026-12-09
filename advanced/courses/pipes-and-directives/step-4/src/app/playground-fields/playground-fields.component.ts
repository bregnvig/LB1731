import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { FocusDirective } from '../directive/focus.directive';
import { SelectAllTextDirective } from '../directive/select-all-text.directive';
import { Playground } from '../model';

export type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription'>>;

@Component({
  selector: 'loop-playground-fields',
  template: `
<div>
  <label class="form-label" for="name">Name</label>
  <input loopSelectAllText [formField]="fields().name" id="name" type="text" class="form-control">
</div>
<div>
  <label class="form-label" for="description">Description</label>
  <input [loopFocus]="!fields().description().value()" loopSelectAllText
         [formField]="fields().description" id="description" type="text" class="form-control">
</div>
<div>
  <label class="form-label" for="addressDescription">Address description</label>
  <input loopSelectAllText [formField]="fields().addressDescription" id="addressDescription" type="text" class="form-control">
</div>`,
  imports: [
    FormField,
    SelectAllTextDirective,
    FocusDirective,
  ],
})
export class PlaygroundFieldsComponent {

  fields = input.required<FieldTree<PlaygroundForm>>();
}
