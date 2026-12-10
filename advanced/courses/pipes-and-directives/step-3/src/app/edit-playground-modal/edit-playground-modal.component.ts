import { Component, inject, signal } from '@angular/core';
import { form, required, validate } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Playground } from '../model';
import { PlaygroundFieldsComponent, PlaygroundForm } from '../playground-fields/playground-fields.component';

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  imports: [PlaygroundFieldsComponent],
})
export class EditPlaygroundModalComponent {

  static open(modal: NgbModal, playground: Playground): Promise<PlaygroundForm> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).#initialize(playground);
    return ref.result;
  }

  protected modal = inject(NgbActiveModal);
  protected title = signal('');

  #model = signal<PlaygroundForm>({ name: '', description: '', addressDescription: '' });
  protected form = form(this.#model, p => {
    required(p.name);
    validate(p, ({ value }) => value().description
      || value().addressDescription
      ? undefined
      : { kind: 'requiredOr' });
  });

  #initialize({ name, description, addressDescription }: Playground) {
    this.title.set(name);
    // copenhagen.json has null descriptions, and a text input wants ''
    this.#model.set({ name, description: description ?? '', addressDescription: addressDescription ?? '' });
  }

  protected save() {
    this.modal.close(this.#model());
  }

}
