import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';

@Component({
  selector: 'app-supervisor-data-list',
  templateUrl: './supervisor-data-list.component.html',
  styleUrls: ['./supervisor-data-list.component.less'],
})
export class SupervisorDataListComponent implements OnInit {
  @Input() data: { auditor: SatuanKerja }[] = [];
  @Input() title: string;
  @Output() dataChange: EventEmitter<{ auditor: SatuanKerja }[]> = new EventEmitter();

  isModalVisible: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  deleteAt(index: number): void {
    this.data.splice(index, 1);
    this.data = [...this.data];
    this.dataChange.emit(this.data);
  }

  onDataSave(datum: any): void {
    if (datum) {
      this.data = [
        ...this.data,
        {
          auditor: datum,
        },
      ];
      this.dataChange.emit(this.data);
    }

    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }
}
