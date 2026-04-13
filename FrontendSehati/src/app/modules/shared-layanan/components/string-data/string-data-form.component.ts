import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-string-data-form',
  templateUrl: './string-data-form.component.html',
  styleUrls: ['./string-data-form.component.less']
})
export class StringDataFormComponent implements OnInit, OnDestroy {
  @Input() data: string;
  @Input() rows: number = 0;
  @Output() dataSave: EventEmitter<string> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  internalData: string;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  onSave(): void {
    this.internalData && this.dataSave.emit(this.internalData);
  }

  onCancel(): void {
    this.dataSave.emit(null);
  }

  onDataChange(datum: string): void {
    this.internalData = datum.trim();
  }
}