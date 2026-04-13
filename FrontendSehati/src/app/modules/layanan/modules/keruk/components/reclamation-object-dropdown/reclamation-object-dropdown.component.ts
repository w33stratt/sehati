import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { Query } from '@app/core/models/query';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { ReplaySubject, Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'app-kepelabuhanan-reclamation-object-dropdown',
  templateUrl: './reclamation-object-dropdown.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: KepelabuhananReclamationObjectDropdownComponent,
      multi: true,
    },
  ],
})
export class KepelabuhananReclamationObjectDropdownComponent
  implements OnInit, OnDestroy, ControlValueAccessor
{
  @Input() placeholder?: string;
  @Input() isDisabled?: boolean;
  @Output() dataChange: EventEmitter<KerjaReklamasi | null> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  dredgeSearch$: ReplaySubject<string> = new ReplaySubject(1);

  dredges: KerjaReklamasi[] = [];

  disabled: boolean = false;
  data: KerjaReklamasi | null = null;

  onChange = (_data: KerjaReklamasi | null) => {};
  onTouched = () => {};

  constructor(private service: PerpanjanganKerjaReklamasiService) {}

  writeValue(obj: KerjaReklamasi | null): void {
    this.data = obj;

    if (obj) {
      this.dredges = [obj];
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
    this.setupDredgeSearch();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setupDredgeSearch(): void {
    this.dredgeSearch$.pipe(debounceTime(300), takeUntil(this.destroyed$)).subscribe((keywords) => {
      let query: Query = { complete: true, isActive: true };
      if (keywords) query.keywords = keywords;

      this.service.getAllFeasibleForPermitAsync(query).subscribe((data) => {
        this.dredges = data;
      });
    });
  }

  onSearch(keywords: string): void {
    this.dredgeSearch$.next(keywords);
  }

  onModelChange(selected: KerjaReklamasi | null) {
    this.onChange(selected);
    this.onTouched();

    if (this.dataChange) {
      this.dataChange.emit(selected);
    }
  }

  onOpen(open: boolean): void {
    if (open) {
      this.dredgeSearch$.next('');
    }
  }
}
