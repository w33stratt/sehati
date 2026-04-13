import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { DjplSeafarer } from '@app/core/models/gen/djplSeafarer';
import { DjplSeafarerService } from '@app/core/services/dwh/djplSeafarer.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-manage-djpl-seafarer',
  templateUrl: './manage-djpl-seafarer.component.html',
  styleUrls: ['./manage-djpl-seafarer.component.less'],
})
export class ManageDjplSeafarerComponent implements OnInit {
  @Input() seafarers: DjplSeafarer[];
  @Input() showAction: boolean = true;
  @Input() title: string;
  @Output() onChange: EventEmitter<DjplSeafarer[]> = new EventEmitter();

  selected: DjplSeafarer;
  selectedIndex: number;
  isModalVisible: boolean = false;

  constructor(
    private service: DjplSeafarerService,
    private notification: NzNotificationService
  ) {}

  ngOnInit(): void {}

  add(): void {
    this.selected = null;
    this.selectedIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selected = this.seafarers[index];
    this.selectedIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.seafarers.splice(index, 1);
    this.onChange.emit([...this.seafarers]);
  }

  onSave(seafarer: DjplSeafarer): void {
    if (!seafarer) {
      this.closeModal();
      return;
    }

    if (this.selectedIndex > -1) {
      this.seafarers[this.selectedIndex] = seafarer;
    } else {
      this.seafarers.push(seafarer);
    }

    this.onChange.emit([...this.seafarers]);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }
}
