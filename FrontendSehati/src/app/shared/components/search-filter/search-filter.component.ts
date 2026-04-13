import { Component, EventEmitter, Input, Output, SimpleChanges, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup } from "@angular/forms";
import { Query } from "@app/core/models/query";
import { Subject, debounceTime, takeUntil } from "rxjs";

export interface GenericFilter {
  [key: string]: any;
}

@Component({
  selector: 'app-search-filter',
  template: `
    <form nz-form [formGroup]="filterForm">
      <div nz-row [nzGutter]="{ xs: 24, sm: 24, md: 24, lg: 12 }" nzAlign="bottom">
        <div nz-col class="gutter-row" nzXs="24" nzSm="24" nzMd="12" nzLg="10" nzXl="10">
          <nz-form-item>
            <nz-input-group [nzSuffix]="suffixIconSearch">
              <input type="text" nz-input placeholder="Cari..." formControlName="keywords" />
            </nz-input-group>
            <ng-template #suffixIconSearch>
              <span nz-icon nzType="search"></span>
            </ng-template>
          </nz-form-item>
        </div>
      </div>
    </form>
  `,
  styleUrl: './search-filter.component.less',
})
export class SearchFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<GenericFilter> = new EventEmitter();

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
    this.filterForm.patchValue({ keywords: null });
  }
}
