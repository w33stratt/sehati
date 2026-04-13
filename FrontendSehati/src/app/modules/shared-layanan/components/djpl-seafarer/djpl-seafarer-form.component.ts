import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { DjplSeafarer } from '@app/core/models/gen/djplSeafarer';
import { DjplSeafarerService } from '@app/core/services/dwh/djplSeafarer.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-djpl-seafarer-form',
  templateUrl: './djpl-seafarer-form.component.html',
  styleUrls: ['./djpl-seafarer-form.component.less'],
})
export class DjplSeafarerFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() seafarer: DjplSeafarer;
  @Output() seafarerSave: EventEmitter<DjplSeafarer> = new EventEmitter();

  djplSeafarerSearch$: ReplaySubject<string> = new ReplaySubject(1);
  results: DjplSeafarer[] = [];

  seafarerForm: FormGroup;
  selectedData: Record<string, any>;

  isLoading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private service: DjplSeafarerService,
  ) {}

  ngOnInit(): void {
    this.seafarerForm = this.createSeafarerForm(this.formBuilder);
    this.seafarer && this.seafarerForm.patchValue(this.seafarer);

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
      code: [null, []],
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
        if (keywords.length !== 10) return;

        this.isLoading = true;
        this.service.getByCertificateCodeAsync(keywords).subscribe((result) => {
          this.results = [result];
          this.isLoading = false;
        });
      });

    this.f.code.valueChanges.pipe(takeUntil(this.destroyed$)).subscribe((value) => {
      if (!value || !this.results.length) return;

      const seafarerResult = { ...this.results[0] };

      // remove code from seafaerer result
      delete seafarerResult.code;
      this.selectedData = seafarerResult;
    });
  }

  onSave(): void {
    validateAllFormFields(this.seafarerForm);
    if (this.seafarerForm.invalid) {
      return;
    }

    this.seafarerSave.emit(this.results[0]);
  }

  onCancel(): void {
    this.seafarerSave.emit(null);
  }

  onSeafarerSelected(seafarer: DjplSeafarer): void {
    this.seafarerForm.patchValue(seafarer);
  }
}
