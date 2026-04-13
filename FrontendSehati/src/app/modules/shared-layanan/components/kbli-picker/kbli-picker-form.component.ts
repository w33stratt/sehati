import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, } from '@angular/core';
import { Kbli } from '@app/core/models/gen/kbli';
import { KbliService } from '@app/core/services/sehati/kbli.service';
import { ReplaySubject, Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'app-kbli-picker-form',
  templateUrl: './kbli-picker-form.component.html',
  styleUrls: ['./kbli-picker-form.component.less'],
})
export class KbliPickerFormComponent implements OnInit, OnDestroy {
  @Input() kbli: Kbli;
  @Output() kbliPick: EventEmitter<Kbli> = new EventEmitter<Kbli>();

  destroyed$: Subject<void> = new Subject();

  selectedKbli: Kbli;
  kblis: Kbli[] = [];
  kbliSearch$: ReplaySubject<string> = new ReplaySubject<string>(1);

  compareFn = (o1: Kbli, o2: Kbli): boolean =>
    o1 && o2 ? o1.id === o2.id : o1 === o2;

  constructor(private kbliService: KbliService) { }

  ngOnInit(): void {
    if (this.kbli) {
      this.selectedKbli = this.kbli;
      this.kblis = [this.selectedKbli];
    }

    this.setupKbliSearch();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setupKbliSearch(): void {
    this.kbliSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.kbliService
          .getAllAsync({ keywords: keywords, isLeaf: true })
          .subscribe((kblis) => {
            this.kblis = kblis;
          });
      });
  }

  onSearchKbli(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.kbliSearch$.next(keywords);
  }

  onSave(): void {
    this.selectedKbli && this.kbliPick.emit(this.selectedKbli);
  }

  onCancel(): void {
    this.kbliPick.emit(null);
  }
}
