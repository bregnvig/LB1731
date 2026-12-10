import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { Playground } from '../model';

export type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription'>>;

@Component({
  selector: 'loop-playground-fields',
  template: `
<div>
  <label class="form-label" for="name">Name</label>
  <input [formField]="fields().name" id="name" type="text" class="form-control">
</div>
<div>
  <label class="form-label" for="description">Description</label>
  <input [formField]="fields().description" id="description" type="text" class="form-control">
</div>
<div>
  <label class="form-label" for="addressDescription">Address description</label>
  <input [formField]="fields().addressDescription" id="addressDescription" type="text" class="form-control">
</div>`,
  imports: [
    FormField,
  ],
})
export class PlaygroundFieldsComponent {

  fields = input.required<FieldTree<PlaygroundForm>>();
}
