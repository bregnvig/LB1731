import { Component, inject } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Playground } from '../model';

type PlaygroundForm = Required<Pick<Playground, 'name' | 'description' | 'addressDescription'>>;

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  styleUrl: './edit-playground-modal.component.scss',
})
export class EditPlaygroundModalComponent {

  static open(modal: NgbModal, playground: Playground): Promise<PlaygroundForm> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).initialize(playground);
    return ref.result;
  }

  protected modal = inject(NgbActiveModal);
  protected title = '';

  initialize(playground: Playground) {
    this.title = playground.name;
  }

  protected save() {
    // this.modal.close(...);
  }

}
