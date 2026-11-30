import { Component, model, output } from '@angular/core';
import { form, FormField, FormValueControl, required, schema, validate } from '@angular/forms/signals';
import { Playground } from '../model';

export type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription'>>;

export const playgroundSchema =
  schema<PlaygroundForm>(p => {
    required(p.name);
    validate(p, ({ value }) => value().description
      || value().addressDescription
      ? undefined
      : { kind: 'requiredOr' });
  });

@Component({
  selector: 'loop-edit-playground-control',
  template: `
    <div>
      <label class="form-label" for="name">Name</label>
      <input [formField]="form.name" (blur)="touch.emit()" ngbAutoFocus id="name" type="text" class="form-control">
    </div>
    <div>
      <label class="form-label" for="description">Description</label>
      <input [formField]="form.description" (blur)="touch.emit()" id="description" type="text" class="form-control">
    </div>
    <div>
      <label class="form-label" for="addressDescription">Address description</label>
      <input [formField]="form.addressDescription" (blur)="touch.emit()" id="addressDescription" type="text" class="form-control">
    </div>
  `,
  imports: [FormField],
})
export class EditPlaygroundControlComponent
  implements FormValueControl<PlaygroundForm> {
  value = model.required<PlaygroundForm>();
  touch = output<void>();

  protected form = form(this.value, playgroundSchema);
}
