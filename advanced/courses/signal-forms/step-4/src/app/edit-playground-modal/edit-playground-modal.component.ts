import { ChangeDetectionStrategy, Component, effect, OnInit, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { apply, form, FormField, validateAsync } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { first, map } from 'rxjs/operators';
import { EditPlaygroundControlComponent, PlaygroundForm, playgroundSchema } from '../edit-playground-control/edit-playground-control.component';
import { Playground } from '../model';
import { PlaygroundService } from '../service';

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  styleUrls: ['./edit-playground-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormField, EditPlaygroundControlComponent],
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
  editControl = form(this.model, p => {
    apply(p, playgroundSchema);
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
    public modal: NgbActiveModal) {
    effect(() => console.log(this.model()));
  }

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
