import { Component, EventEmitter, Input, OnInit, Output, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { Query } from '@app/core/models/query';
import { SatuanKerjaService } from '@app/core/services/sehati/satuanKerja.service';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-supervisor-data-form',
  templateUrl: './supervisor-data-form.component.html',
  styleUrls: ['./supervisor-data-form.component.less'],
})
export class SupervisorDataFormComponent implements OnInit, OnDestroy {
  @Input() data: string;
  @Output() dataSave: EventEmitter<string> = new EventEmitter();

  portAuthoritySearch$: ReplaySubject<string> = new ReplaySubject(1);
  destroyed$: Subject<void> = new Subject();

  supervisorForm: FormGroup;
  portAuthorities: SatuanKerja[];

  constructor(
    private formBuilder: FormBuilder,
    private satuanKerjaService: SatuanKerjaService,
  ) {}

  ngOnInit(): void {
    this.fetchSatuanKerja();
    this.setupSatuanKerjaSearch();

    this.supervisorForm = this.formBuilder.group({
      satkerId: [this.data || null, Validators.required],
    });
  }

  onSave(): void {
    if (this.supervisorForm.valid) {
      const selectedSatkerId = this.supervisorForm.get('satkerId').value;
      this.dataSave.emit(selectedSatkerId);
    }
  }

  onCancel(): void {
    this.dataSave.emit(null);
  }

  fetchSatuanKerja(keywords: string = null) {
    let query: Query = {};
    if (keywords) query.keywords = keywords;

    this.satuanKerjaService.getAllAsync(query).subscribe((models) => {
      this.portAuthorities = models;
    });
  }

  onSearchSatuanKerja(keywords: string): void {
    this.portAuthoritySearch$.next(keywords);
  }

  setupSatuanKerjaSearch(): void {
    this.portAuthoritySearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.fetchSatuanKerja(keywords);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
