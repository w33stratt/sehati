import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DjplSeafarer } from '@app/core/models/gen/djplSeafarer';
import { DjplSeafarerService } from '@app/core/services/dwh/djplSeafarer.service';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-djpl-seafarer-search-by-certificate',
  templateUrl: './djpl-seafarer-search-by-certificate.component.html',
  styleUrls: ['./djpl-seafarer-search-by-certificate.component.less'],
})
export class DjplSeafarerSearchByCertificateComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() showLabel: boolean = true;
  @Input() selectedCertificateNumber: string;
  @Output() seafarerSelected: EventEmitter<DjplSeafarer> = new EventEmitter();

  djplSeafarerSearch$: ReplaySubject<string> = new ReplaySubject(1);
  results: DjplSeafarer[] = [];

  seafarerForm: FormGroup;
  selectedData: Record<string, any>;

  isLoading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private service: DjplSeafarerService,
  ) {}

  ngOnInit(): void {
    this.seafarerForm = this.createSeafarerForm(this.formBuilder);
    if (this.selectedCertificateNumber) {
      this.f.certificateNumber.setValue(this.selectedCertificateNumber);
      this.onSearchDjplSeafarer(this.selectedCertificateNumber);
    }
    this.setupSearch();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.seafarerForm.controls;
  }

  createSeafarerForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      certificateNumber: [null, []],
    });

    return form;
  }

  onSearchDjplSeafarer(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.djplSeafarerSearch$.next(keywords);
  }

  setupSearch(): void {
    this.djplSeafarerSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        if (keywords.length !== 16) return;

        this.isLoading = true;
        this.service.getByCertificateCodeAsync(keywords).subscribe((result) => {
          this.results = [result];
          this.isLoading = false;
        });
      });

    this.f.certificateNumber.valueChanges.pipe(takeUntil(this.destroyed$)).subscribe((value) => {
      if (!value || !this.results.length) return;

      const seafarerResult = { ...this.results[0] };

      this.seafarerSelected.emit(seafarerResult);
    });
  }
}
