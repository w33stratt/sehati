import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { DockInfo } from '@app/core/models/gen/dockInfo';
import { DockInfoConfig, getDockInfoDict } from './dock-info-config';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-dock-info-list',
  templateUrl: './dock-info-list.component.html',
  styleUrls: ['./dock-info-list.component.less']
})
export class DockInfoListComponent implements OnInit, OnDestroy {
  @Input() dockInfos: DockInfo[];
  @Output() dockInfosChange: EventEmitter<DockInfo[]> = new EventEmitter();
  @Input() title: string;

  selectedDockInfo: DockInfo;
  selectedDockInfoIndex: number;

  pageIndex: number = 1;
  pageSize: number = 10;
  
  isModalVisible: boolean = false;

  configDict: { [key: string]: DockInfoConfig } = getDockInfoDict();

  constructor(
    private notification: NzNotificationService
  ) { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
  }

  add(): void {
    this.selectedDockInfo = null;
    this.selectedDockInfoIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selectedDockInfo = this.dockInfos[index];
    this.selectedDockInfoIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.dockInfos.splice(index, 1);
    this.dockInfosChange.emit([...this.dockInfos]);
  }

  onDockInfoSave(dockInfo: DockInfo): void {
    if (!dockInfo) {
      this.closeModal();
      return;
    }

    let config = this.configDict[dockInfo.key];    
    if (this.selectedDockInfoIndex > -1) {
      this.dockInfos[this.selectedDockInfoIndex] = dockInfo;
    } else {
      let existingInfo = this.dockInfos.find(di => di.key === dockInfo.key);
      if (!config.multiple && existingInfo) {
        this.notification.error(null, `${config.label} sudah ada.`);
        return;
      }
        
      this.dockInfos.push(dockInfo);
    }

    this.dockInfosChange.emit([...this.dockInfos]);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

  moveUp(index: number): void {
    if (index > 0) {
      [this.dockInfos[index - 1], this.dockInfos[index]] = [this.dockInfos[index], this.dockInfos[index - 1]];
      this.updateSortOrder();
      this.dockInfosChange.emit([...this.dockInfos]);
    }
  }
  
  moveDown(index: number): void {
    if (index < this.dockInfos.length - 1) {
      [this.dockInfos[index + 1], this.dockInfos[index]] = [this.dockInfos[index], this.dockInfos[index + 1]];
      this.updateSortOrder();
      this.dockInfosChange.emit([...this.dockInfos]);
    }
  }
  
  updateSortOrder(): void {
    this.dockInfos.forEach((dockInfo, i) => {
      dockInfo.sortOrder = i + 1; 
    });
  }
  
}