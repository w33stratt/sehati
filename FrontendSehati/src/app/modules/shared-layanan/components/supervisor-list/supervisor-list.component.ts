import { Component, EventEmitter, Input, OnInit, Output, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { Query } from '@app/core/models/query';
import { SatuanKerjaService } from '@app/core/services/sehati/satuanKerja.service';
import { debounceTime, ReplaySubject, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-supervisor-list',
  templateUrl: './supervisor-list.component.html',
  styleUrls: ['./supervisor-list.component.less']
})
export class SupervisorListComponent implements OnInit, OnDestroy {
    @Input() data: SatuanKerja[] = [];
    @Input() title: string;
    @Input() viewOnly: boolean = false;
    @Output() onChange: EventEmitter<SatuanKerja[]> = new EventEmitter();

  satkerSearch$: ReplaySubject<string> = new ReplaySubject(1);
  destroyed$: Subject<void> = new Subject();


  showModal: boolean = false;
  form: FormGroup;
  list: SatuanKerja[];

  constructor(
    private formBuilder: FormBuilder,
    private service: SatuanKerjaService
  ) { }

  ngOnInit(): void {
    this.setupListSearch()
    this.form = this.formBuilder.group({
      satker: [null, Validators.required]
    })
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  deleteAt(index: number): void {
    const tempData = [...this.data]
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  onSearchList(keywords: string): void {
    this.satkerSearch$.next(keywords);
  }


  toggleModal(show: boolean): void {
    this.form.reset()
    this.showModal = show;
  }

  fetchList(keywords: string = null) {
    let query: Query = {
      isActive: 'true'
    };
    if (keywords)
      query.keywords = keywords;

    this.service
      .getAllAsync(query)
      .subscribe(models => {
        this.list = models;
      });
  }

  setupListSearch(): void {
    this.satkerSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(keywords => {
        if (this.showModal) {
          this.fetchList(keywords)
        }
      });
  }

  handleSaveForm(): void {
    if (this.form.valid) {
      const selectedSatker = this.form.get('satker').value;
      const finalData = [
        ...this.data,
        selectedSatker,
      ];
      this.onChange.emit(finalData);
      this.toggleModal(false)
    }
  }

  handleCancelForm(): void {
    this.toggleModal(false)
  }
}
