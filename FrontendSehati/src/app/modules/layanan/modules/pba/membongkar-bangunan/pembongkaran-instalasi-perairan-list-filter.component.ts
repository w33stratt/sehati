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

export interface PembongkaranInstalasiPerairanListFilter {
  keywords: string;
}

@Component({
  selector: 'app-pembongkaran-instalasi-perairan-list-filter',
  templateUrl: './pembongkaran-instalasi-perairan-list-filter.component.html',
  styleUrl: './pembongkaran-instalasi-perairan-list-filter.component.less',
})
export class PembongkaranInstalasiPerairanListFilterComponent
  implements OnInit, OnDestroy, OnChanges
{
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<PembongkaranInstalasiPerairanListFilter> =
    new EventEmitter();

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
