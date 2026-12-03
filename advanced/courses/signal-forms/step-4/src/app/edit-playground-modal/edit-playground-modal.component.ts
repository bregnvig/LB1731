import { Component, effect, inject, signal } from '@angular/core';
import { form, FormField, required, validate, validateHttp } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Playground } from '../model';
import { PositionControlComponent } from '../position-control/position-control.component';

type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription' | 'position'>>;

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  styleUrl: './edit-playground-modal.component.scss',
  imports: [FormField, PositionControlComponent],
})
export class EditPlaygroundModalComponent {

  static open(modal: NgbModal, playground: Playground): Promise<PlaygroundForm> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).initialize(playground);
    return ref.result;
  }

  protected modal = inject(NgbActiveModal);
  protected title = '';

  #model = signal<PlaygroundForm>({ name: '', description: '', addressDescription: '', position: { lat: 0, lng: 0 } });
  protected form = form(this.#model, p => {
    required(p.name);
    required(p.position);
    validate(p, ({ value }) => value().description
      || value().addressDescription
      ? undefined
      : { kind: 'requiredOr' });
    validateHttp(p.name, {
      request: () => 'assets/copenhagen.json',
      onSuccess: (playgrounds: Playground[], { value }) =>
        playgrounds.some(({ name }) =>
          name === value() && name !== this.title)
          ? { kind: 'nonUnique' } : undefined,
      onError: () => undefined,
    });
  });

  constructor() {
    effect(() => console.log(this.form.position().value()));
  }

  initialize({ name, description = '', addressDescription = '', position }: Playground) {
    this.title = name;
    this.#model.set({ name, description, addressDescription, position });
  }

  protected save() {
    this.modal.close(this.#model());
  }

}
