import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { PassengerPort } from '@app/core/models/gen/passengerPort';
import { PassengerVesselVoyageTransit } from '@app/core/models/gen/passengerVesselVoyageTransit';
import { Query } from '@app/core/models/query';
import { PassengerPortService } from '@app/core/services/sehati/passengerPort.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-passenger-vessel-voyage-transit-form',
  templateUrl: './passenger-vessel-voyage-transit-form.component.html',
  styleUrls: ['./passenger-vessel-voyage-transit-form.component.less'],
})
export class PassengerVesselVoyageTransitFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() passengerVesselVoyageTransit: PassengerVesselVoyageTransit;
  @Output() transitSave: EventEmitter<PassengerVesselVoyageTransit> = new EventEmitter();

  form: FormGroup;

  portSearch$: ReplaySubject<string> = new ReplaySubject(1);
  ports: PassengerPort[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private passengerPortService: PassengerPortService,
  ) {}

  ngOnInit(): void {
    this.form = this.createPaymentDetailForm(this.formBuilder);

    if (this.passengerVesselVoyageTransit) {
      this.form.patchValue(this.passengerVesselVoyageTransit);

      if (this.passengerVesselVoyageTransit.port) {
        this.form.get('fkPortId').patchValue(this.passengerVesselVoyageTransit.port.id);
        this.form.get('port').patchValue(this.passengerVesselVoyageTransit.port);
        this.ports = [this.passengerVesselVoyageTransit.port];
      }
    }

    this.setupPortSearch();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.form.controls;
  }

  createPaymentDetailForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, []],
      fkVoyageId: [0, []],
      fkPortId: [null, [Validators.required]],
      port: [null, []],
      estimatedArrivalDate: [null, [Validators.required]],
      estimatedDepartureDate: [null, [Validators.required]],
      actualArrivalDate: [null, []],
      actualDepartureDate: [null, []],
      order: [null, []],
    });

    //listen on fkPortId changes
    form
      .get('fkPortId')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((portId) => {
        let port = this.ports.find((p) => p.id == portId);
        if (!port) return;
        this.f.port.patchValue(port);
      });

    return form;
  }

  onSave(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) {
      return;
    }

    this.transitSave.emit(this.form.value);
  }

  onCancel(): void {
    this.transitSave.emit(null);
  }

  setupPortSearch(): void {
    this.portSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = { isActive: true, queryType: 'region' };
        if (keywords) query.keywords = keywords;

        this.passengerPortService.getAllAsync(query).subscribe((ports) => {
          this.ports = ports;
        });
      });
  }

  onSearchPort(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portSearch$.next(keywords);
  }
}
