import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, FormField, required, validate, validateAsync } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { first, map } from 'rxjs/operators';
import { Playground } from '../model';
import { PlaygroundService } from '../service';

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
  form = form(this.model, p => {
    required(p.name);
    validate(p, ({ value }) => value().description
      || value().addressDescription
      ? undefined
      : { kind: 'requiredOr' });
    validateAsync(p.name, {
      params: ({ value }) => value(),
      factory: name => rxResource({ params: name,
        stream: r => this.isTaken(r.params) }),
      onSuccess: taken =>
        taken ? { kind: 'nonUnique' } : undefined,
      onError: () => undefined,
    });
  });

  playground!: Playground;

  constructor(
    private service: PlaygroundService,
    public modal: NgbActiveModal) { }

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

  private isTaken(name: string) {
    return this.service.playgrounds$.pipe(
      first(),
      map(playgrounds => playgrounds.some(p =>
        p.name === name
        && p.id !== this.playground.id)),
    );
  }

  save() {
    this.modal.close(
      { ...this.playground, ...this.model() });
  }

}
