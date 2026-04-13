import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { LayananType } from "@app/core/models/gen/layananType";
import { Query } from "@app/core/models/query";
import { debounceTime, Subject, takeUntil } from "rxjs";

export interface TaskListFilter {
  keywords: string;
  layananType: string;
}

@Component({
  selector: 'app-task-list-filter',
  templateUrl: './task-list-filter.component.html',
  styleUrls: ['./task-list-filter.component.less']
})
export class TaskListFilterComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<TaskListFilter> = new EventEmitter();

  filterForm: FormGroup;
  LayananType = LayananType;
  layananOptions: { value: number }[];

  constructor(
    private formBuilder: FormBuilder,
  ) {
    this.filterForm = this.createFilterForm(this.formBuilder);
    this.layananOptions = this.getLayananOption();
  }

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(500), takeUntil(this.destroyed$))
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
      let filter = {
        ...changes['filter'].currentValue,
        ...changes['filter'].currentValue?.layananType && { layananType: parseInt(changes['filter'].currentValue.layananType) },
      };

      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      keywords: [null, []],
      layananType: [null, []],
    });
  }

  resetFilter(): void {
    this.filterForm.patchValue({ keywords: null, layananType: null });
  }

  getLayananOption(): { value: number }[] {
    return Object.keys(this.LayananType)
      .filter(key => !isNaN(Number(this.LayananType[key])))
      .map(key => ({
        value: this.LayananType[key]
      }));
  }
}