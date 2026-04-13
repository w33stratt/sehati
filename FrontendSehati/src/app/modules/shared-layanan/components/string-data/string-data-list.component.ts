import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-string-data-list',
  templateUrl: './string-data-list.component.html',
  styleUrls: ['./string-data-list.component.less']
})
export class StringDataListComponent implements OnInit, OnDestroy {
  @Input() data: string[] = [];
  @Input() title: string;  
  @Input() rows: number = 0;
  @Input() isRequired: boolean = true;
  @Input() isEditable: boolean = false;
  @Output() dataChange: EventEmitter<string[]> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  isModalVisible: boolean = false;
  selectedIndex: number | null = null;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  deleteAt(index: number): void {
    this.data.splice(index, 1);
    this.data = [...this.data];
    this.dataChange.emit(this.data);
  }

  onDataSave(datum: string): void {    
    if (datum && datum.trim().length > 0) {
      let newDatum = datum.trim();

      if (this.selectedIndex !== null) {
        this.data = [...this.data].map((it: string, index: number) => {
          if (index === this.selectedIndex) {
            return newDatum
          }

          return it
        });
      } else {
        this.data = [...this.data, newDatum];
      }

      this.dataChange.emit(this.data);
    }

    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }
  
  closeModal(): void {
    this.isModalVisible = false;
    this.selectedIndex = null
  }

  editAt(index: number): void {
    if (this.data[index]) {
      this.selectedIndex = index
      this.showModal()
    }
  }
}