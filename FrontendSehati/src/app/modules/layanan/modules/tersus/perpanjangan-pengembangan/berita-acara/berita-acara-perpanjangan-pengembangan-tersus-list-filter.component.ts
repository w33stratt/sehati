import { Component, EventEmitter, Input, Output, SimpleChanges, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup } from "@angular/forms";
import { Query } from "@app/core/models/query";
import { Subject, debounceTime, takeUntil } from "rxjs";

export interface BeritaAcaraPerpanjanganPengembanganTersusListFilter {
  keywords: string;
}

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tersus-list-filter',
  templateUrl: './berita-acara-perpanjangan-pengembangan-tersus-list-filter.component.html',
  styleUrl: './berita-acara-perpanjangan-pengembangan-tersus-list-filter.component.less'
})
export class BeritaAcaraPerpanjanganPengembanganTersusListFilterComponent implements OnInit, OnDestroy, OnChanges {
  destroyed$: Subject<void> = new Subject();

  @Input() filter: Query;
  @Output() filterChange: EventEmitter<BeritaAcaraPerpanjanganPengembanganTersusListFilter> = new EventEmitter();

  filterForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
  ) {
    this.filterForm = this.createFilterForm(this.formBuilder);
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
