import { Component, input } from '@angular/core';
import { FieldTree, FormField, required, schema, validate } from '@angular/forms/signals';
import { Playground } from '../model';

export type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription' | 'position'>>;

export const playgroundSchema = schema<PlaygroundForm>(p => {
  required(p.name);
  validate(p, ({ value }) => value().description
    || value().addressDescription
    ? undefined
    : { kind: 'requiredOr' });
});

@Component({
  imports: [FormField],
  selector: 'loop-playground-fields',
  template: `
<div>
  <label class="form-label" for="name">Name</label>
  <input [formField]="fields().name" ngbAutoFocus id="name" type="text" class="form-control">
</div>
<div>
  <label class="form-label" for="description">Description</label>
  <input [formField]="fields().description" id="description" type="text" class="form-control">
</div>
<div>
  <label class="form-label" for="addressDescription">Address description</label>
  <input [formField]="fields().addressDescription" id="addressDescription" type="text" class="form-control">
</div>`,
})
export class PlaygroundFieldsComponent {
  fields = input.required<FieldTree<PlaygroundForm>>();
}
