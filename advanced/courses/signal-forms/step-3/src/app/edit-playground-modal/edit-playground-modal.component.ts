import { Component, inject, signal } from '@angular/core';
import { form, FormField, required, validate, validateHttp } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Playground } from '../model';

type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription'>>;

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  styleUrl: './edit-playground-modal.component.scss',
  imports: [FormField],
})
export class EditPlaygroundModalComponent {

  static open(modal: NgbModal, playground: Playground): Promise<PlaygroundForm> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).initialize(playground);
    return ref.result;
  }

  protected modal = inject(NgbActiveModal);
  protected title = '';

  #model = signal<PlaygroundForm>({ name: '', description: '', addressDescription: '' });
  protected form = form(this.#model, p => {
    required(p.name);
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

  initialize({ name, description = '', addressDescription = '' }: Playground) {
    this.title = name;
    this.#model.set({ name, description, addressDescription });
  }

  protected save() {
    this.modal.close(this.#model());
  }

}
