import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Playground } from '../model';

interface PlaygroundForm {
  name: string;
  description: string;
  addressDescription: string;
}

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  styleUrls: ['./edit-playground-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormField],
})
export class EditPlaygroundModalComponent implements OnInit {

  static open(modal: NgbModal, playground: Playground): Promise<Playground> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).initialize(playground);
    return ref.result;
  }

  model = signal<PlaygroundForm>({
    name: '',
    description: '',
    addressDescription: ''
  });
  form = form(this.model);

  playground!: Playground;

  constructor(public modal: NgbActiveModal) { }

  ngOnInit(): void {
    const { name, description = '',
      addressDescription = '' } =
      this.playground;
    this.model.set(
      { name, description, addressDescription });
  }

  initialize(playground: Playground) {
    this.playground = playground;
  }

  save() {
    this.modal.close(
      { ...this.playground, ...this.model() });
  }

}
