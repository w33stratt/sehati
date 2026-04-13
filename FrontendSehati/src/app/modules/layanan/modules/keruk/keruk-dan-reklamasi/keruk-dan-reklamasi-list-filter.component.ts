import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  OnInit,
  OnDestroy,
  OnChanges,
} from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Query } from '@app/core/models/query';
import { Subject, debounceTime, takeUntil } from 'rxjs';

export interface IzinKegiatanKerjaKerukListFilter {
  keywords: string;
}

@Component({
  selector: 'app-keruk-dan-reklamasi-list-filter',
  templateUrl: './keruk-dan-reklamasi-list-filter.component.html',
  styleUrl: './keruk-dan-reklamasi-list-filter.component.less',
})
export class KerukDanReklamasiListFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<IzinKegiatanKerjaKerukListFilter> = new EventEmitter();

  filterForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.filterForm = this.createFilterForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((filter) => {
        this.filterChange.emit(filter);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filter'] && changes['filter'].currentValue) {
      let filter = { ...changes['filter'].currentValue };

      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      keywords: [null, []],
    });
  }

  resetFilter(): void {
    this.filterForm.patchValue({ keywords: null });
  }
}
