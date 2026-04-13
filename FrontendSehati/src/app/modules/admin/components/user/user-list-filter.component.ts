import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges, OnChanges } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Query } from "@app/core/models/query";
import { Subject } from "rxjs";
import { debounceTime, takeUntil } from "rxjs/operators";

export interface UserListFilter {
  keywords: string;
}

@Component({
  selector: 'app-user-list-filter',
  styleUrls: ['./user-list-filter.component.less'],
  templateUrl: './user-list-filter.component.html'
})
export class UserListFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<UserListFilter> = new EventEmitter();

  filterForm: FormGroup;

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
      if (filter['mapType'] !== undefined)
        filter.mapType = parseInt(filter.mapType);
      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      keywords: [null, []],
    });
    
    return form;
  }

  resetFilter(): void {
    this.filterForm.patchValue({ keywords: null });
  } 
}
