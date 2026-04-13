import { Component, forwardRef, OnInit, OnDestroy } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DjplVessel } from '@app/core/models/gen/djplVessel';
import { DjplVesselService } from '@app/core/services/dwh/djplVessel.service';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-ship-data-form',
  templateUrl: './ship-data-form.component.html',
  styleUrls: ['./ship-data-form.component.less'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => shipDataFormComponent),
      multi: true,
    },
  ],
})
export class shipDataFormComponent implements OnInit, ControlValueAccessor, OnDestroy {
  vesselSearch$: ReplaySubject<string> = new ReplaySubject(1);
  destroyed$: Subject<void> = new Subject();

  vessels: DjplVessel[];

  disabled: boolean = false;
  data: DjplVessel | null = null;

  onChange = (_data: DjplVessel | null) => {};
  onTouched = () => {};

  constructor(private vesselService: DjplVesselService) {}

  writeValue(value: DjplVessel): void {
    this.data = value;

    if (value) {
      this.vessels = [value];
    } else {
      this.vessels = [];
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  ngOnInit(): void {
    this.setupVesselSearch();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  fetchVessel(keywords: string = null) {
    if (keywords?.length) {
      this.vesselService.getByNameAsync(keywords).subscribe((models) => {
        if (models) {
          this.vessels = [
            {
              ...models,
            },
          ];
        } else {
          this.vessels = [];
        }
      });
    }
  }

  onChangeData(data: any): void {
    this.onChange(data);
    this.onTouched();
  }
  onSearchVessel(keywords: string): void {
    this.vesselSearch$.next(keywords);
  }

  setupVesselSearch(): void {
    this.vesselSearch$.pipe(debounceTime(300), takeUntil(this.destroyed$)).subscribe((keywords) => {
      this.fetchVessel(keywords);
    });
  }

  getShipLabel(vessel: DjplVessel): string {
    return `${vessel.name} (Pemilik: ${vessel.ownerName}, Nomor Registrasi: ${vessel.registrationNumber})`;
  }
}
