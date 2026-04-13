import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SiukakExpert } from '@app/core/models/gen/siukakExpert';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { saveAs } from "file-saver";
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-siukak-expert-list',
  templateUrl: './siukak-expert-list.component.html',
  styleUrls: ['./siukak-expert-list.component.less']
})
export class SiukakExpertListComponent implements OnInit {
  @Input() experts: SiukakExpert[];
  @Input() showAction: boolean = true;
  @Input() title: string;
  @Output() expertChange: EventEmitter<SiukakExpert[]> = new EventEmitter();

  selectedExpert: SiukakExpert;
  selectedExpertIndex: number;
  isModalVisible: boolean = false;

  constructor(
    private permitService: SiukakService,
    private notification: NzNotificationService
  ) { }

  ngOnInit(): void {
  }

  add(): void {
    this.selectedExpert = null;
    this.selectedExpertIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selectedExpert = this.experts[index];
    this.selectedExpertIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.experts.splice(index, 1);
    this.expertChange.emit([...this.experts]);
  }

  onExpertSave(expert: SiukakExpert): void {
    if (!expert) {
      this.closeModal();
      return;
    }

    if (this.selectedExpertIndex > -1) {
      this.experts[this.selectedExpertIndex] = expert;
    } else {
      this.experts.push(expert);
    }

    this.expertChange.emit([...this.experts]);
    this.closeModal();
  }

  downloadDocument(expert: SiukakExpert): void {
    if (!expert.document)
      return;

    let urlParts = expert.document.url.split('/');
    this.permitService
      .downloadAsync(urlParts[0], urlParts[1], null)
      .subscribe({
        next: (res) => {
          saveAs(res, expert.document.name);
        },
        error: (error) => {
          let message = error.error?.detail || 'Unduh gagal.';
          this.notification.error(null, message);
        }
      });
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }
}