import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Subject } from "rxjs";
import { Query } from "@app/core/models/query";
import { FormBuilder, FormGroup } from "@angular/forms";
import { debounceTime, takeUntil } from "rxjs/operators";
import { ServiceCategoryService } from '@app/core/services/portal/serviceCategory.service';
import { ServiceCategory } from '@app/core/models/gen/serviceCategory';

export interface ServicesFilter {
  month: number;
  year: number;
  status: string;
}

@Component({
  selector: 'app-services-filter',
  templateUrl: './services-filter.component.html',
  styleUrls: ['./services-filter.component.less']
})
export class ServicesFilterComponent implements OnInit, OnChanges, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<ServicesFilter> = new EventEmitter();

  filterForm: FormGroup;
  serviceCategories: ServiceCategory[] = [];

  constructor(
    private serviceCategoryService: ServiceCategoryService,
    private formBuilder: FormBuilder
  ) {
    this.filterForm = this.createFilterForm(this.formBuilder);
  }

  ngOnInit(): void {
    this.fetchServiceCategories();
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
        ...changes['filter'].currentValue?.serviceCategoryId && { serviceCategoryId: parseInt(changes['filter'].currentValue.serviceCategoryId) },
      };
      this.filterForm.patchValue(filter, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      keywords: [null, []],
      serviceCategoryId: [null, []],
    });

    return form;
  }

  fetchServiceCategories(): void {
    let query: Query = {
      sort: 'name',
    }

    this.serviceCategoryService
      .getAllPublishedAsync(query)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((data) => {
        this.serviceCategories = data;
      });
  }

  resetFilter(): void {
    this.filterForm.patchValue({ keywords: null, serviceCategoryId: null });
  }
}
