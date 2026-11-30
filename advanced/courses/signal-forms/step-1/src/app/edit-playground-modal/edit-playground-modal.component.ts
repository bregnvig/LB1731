import { ChangeDetectionStrategy, Component } from '@angular/core';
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
})
export class EditPlaygroundModalComponent {

  static open(modal: NgbModal, playground: Playground): Promise<Playground> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).initialize(playground);
    return ref.result;
  }

  playground!: Playground;

  constructor(public modal: NgbActiveModal) { }

  initialize(playground: Playground) {
    this.playground = playground;
  }

  save() {
    // this.modal.close(...);
  }

}
