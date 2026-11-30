import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, Subject, combineLatest, noop } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { EditPlaygroundModalComponent } from './edit-playground-modal/edit-playground-modal.component';
import { FooterComponent } from './footer/footer.component';
import { Center, LeafletModule, Marker } from './leaflet';
import { Coordinate, Playground } from './model';
import { LocationService, PlaygroundService } from './service';
import { SidebarComponent } from './sidebar/sidebar.component';
import { withLength } from './utils/rxjs-utils';

const compareLocations = (a: Coordinate, b: Coordinate) => a?.lat === b?.lat && a?.lng === b?.lng;

@Component({
  selector: 'loop-root',
  templateUrl: './app.component.html',
  imports: [SidebarComponent, FooterComponent, AsyncPipe, LeafletModule]
})
export class AppComponent {

  #service = inject(PlaygroundService);
  #locationService = inject(LocationService);
  #modal = inject(NgbModal);

  protected playground$ = new Subject<Playground>();
  protected center$: Observable<Center> = this.#locationService.location$;
  protected markers$: Observable<Marker[]> = combineLatest([
    this.#locationService.location$,
    this.playground$.pipe(map(p => p.position)),
  ]);
  protected playgrounds$: Observable<Playground[]> = combineLatest([
    this.#service.playgrounds$.pipe(withLength()),
    this.#locationService.location$.pipe(distinctUntilChanged(compareLocations)),
  ]).pipe(
    map(([playgrounds, location]) => playgrounds.sort((a, b) =>
      this.#locationService.getDistance(a.position, location) - this.#locationService.getDistance(b.position, location)))
  );

  protected edit(playground: Playground) {
    EditPlaygroundModalComponent.open(this.#modal, playground).then(p => this.#service.update({ ...playground, ...p }), noop);
  }

}
