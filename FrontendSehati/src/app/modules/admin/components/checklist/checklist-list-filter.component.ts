import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges, OnChanges } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { LayananType } from "@app/core/models/gen/layananType";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";
import { Query } from "@app/core/models/query";
import { Subject } from "rxjs";
import { debounceTime, takeUntil } from "rxjs/operators";

export interface ChecklistListFilter {
  type: LayananType;
}

@Component({
  selector: 'app-checklist-list-filter',
  styleUrls: ['./checklist-list-filter.component.less'],
  templateUrl: './checklist-list-filter.component.html'
})
export class ChecklistListFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<ChecklistListFilter> = new EventEmitter();

  filterForm: FormGroup;
  layananTypeConfigs = LayananTypeConfigs.filter(x => x.hasChecklist);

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
      if (filter.type) {
        filter.type = parseInt(filter.type);
      }
      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      type: [null, []],
    });
  }

  resetFilter(): void {
    this.filterForm.patchValue({ type: null });
  }
}
