import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges, OnChanges} from '@angular/core';
import {debounceTime, Subject, takeUntil} from "rxjs";
import {Query} from "@app/core/models/query";
import {FormBuilder, FormGroup} from "@angular/forms";

export interface ServiceDocumentListFilter {
  keywords: string;
}

@Component({
  selector: 'app-service-document-list-filter',
  templateUrl: './service-document-list-filter.component.html',
  styleUrl: './service-document-list-filter.component.less'
})
export class ServiceDocumentListFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<ServiceDocumentListFilter> = new EventEmitter();

  filterForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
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

      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      keywords: [null, []],
    });
  }

  resetFilter(): void {
    this.filterForm.patchValue({ name: null, description: null });
  }
}
