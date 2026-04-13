import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges, OnChanges} from "@angular/core";
import {FormBuilder, FormGroup} from "@angular/forms";
import {Query} from "@app/core/models/query";
import {Subject} from "rxjs";
import {debounceTime, takeUntil} from "rxjs/operators";
import {LayananType} from "@app/core/models/gen/layananType";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";

export interface LayananCodeListFilter {
  keywords: string;
  type: string;
}

@Component({
  selector: 'app-layanan-code-list-filter',
  styleUrls: ['./layanan-code-list-filter.component.less'],
  templateUrl: './layanan-code-list-filter.component.html'
})
export class LayananCodeListFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<LayananCodeListFilter> = new EventEmitter();

  filterForm: FormGroup;
  layananTypeConfigs = LayananTypeConfigs;

  constructor(
    private formBuilder: FormBuilder
  ) {
    this.filterForm = this.createFilterForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(filter => {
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
      if ('type' in filter)
        filter['type'] = parseInt(filter['type']);

      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      keywords: [null, []],
      type: [null, []],
    });
  }

  resetFilter(): void {
    this.filterForm.patchValue({ keywords: null });
  }

  protected readonly LayananType = LayananType;
}
