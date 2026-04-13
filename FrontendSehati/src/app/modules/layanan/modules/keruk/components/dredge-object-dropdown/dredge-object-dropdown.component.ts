import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { Query } from '@app/core/models/query';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import { ReplaySubject, Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'app-kepelabuhanan-dredge-object-dropdown',
  templateUrl: './dredge-object-dropdown.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: KepelabuhananDredgeObjectDropdownComponent,
      multi: true,
    },
  ],
})
export class KepelabuhananDredgeObjectDropdownComponent
  implements OnInit, OnDestroy, ControlValueAccessor
{
  @Input() placeholder?: string;
  @Input() isDisabled?: boolean;
  @Output() dataChange?: EventEmitter<KerjaKeruk | null> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  dredgeSearch$: ReplaySubject<string> = new ReplaySubject(1);

  dredges: KerjaKeruk[] = [];

  disabled: boolean = false;
  data: KerjaKeruk | null = null;

  onChange = (_data: KerjaKeruk | null) => {};
  onTouched = () => {};

  constructor(private service: PerpanjanganKerjaKerukService) {}

  writeValue(obj: KerjaKeruk | null): void {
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

  onModelChange(selected: KerjaKeruk | null) {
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
