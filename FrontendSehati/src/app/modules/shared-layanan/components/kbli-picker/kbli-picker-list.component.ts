import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Kbli } from '@app/core/models/gen/kbli';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-kbli-picker-list',
  templateUrl: './kbli-picker-list.component.html',
  styleUrls: ['./kbli-picker-list.component.less']
})
export class KbliPickerListComponent implements OnInit, OnDestroy {
  @Input() kblis: Kbli[] = [];
  @Input() title: string;
  @Output() kbliChange: EventEmitter<Kbli[]> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  isModalVisible: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  deleteAt(index: number): void {
    this.kblis.splice(index, 1);
    this.kblis = [...this.kblis];
    this.kbliChange.emit(this.kblis);
  }

  onKbliPick(kbli: Kbli): void {
    let existingKbli = this.kblis.find(e => e.id === kbli.id);
    if (existingKbli || !kbli) {
      this.closeModal();
      return;
    }

    this.kblis = [...this.kblis, kbli];
    this.kbliChange.emit(this.kblis);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

}