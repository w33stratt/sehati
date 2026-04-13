import { Component, EventEmitter, Input, OnInit, Output, OnDestroy } from '@angular/core';
import { Dock } from '@app/core/models/gen/dock';

@Component({
  selector: 'app-dock-list',
  templateUrl: './dock-list.component.html',
  styleUrls: ['./dock-list.component.less']
})
export class DockListComponent implements OnInit, OnDestroy {
  @Input() docks: Dock[];
  @Input() title: string;
  @Output() dockChange: EventEmitter<Dock[]> = new EventEmitter();

  selectedDock: Dock;
  selectedDockIndex: number;

  pageIndex: number = 1;
  pageSize: number = 10;
  
  isModalVisible: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
  }

  add(): void {
    this.selectedDock = null;
    this.selectedDockIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selectedDock = this.docks[index];
    this.selectedDockIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.docks.splice(index, 1);
    this.dockChange.emit( [...this.docks]);
  }

  onDockSave(dock: Dock): void {
    if (!dock) {
      this.closeModal();
      return;
    }

    if (this.selectedDockIndex > -1) {
      this.docks[this.selectedDockIndex] = dock;
    } else {
      this.docks.push(dock);
    }

    this.dockChange.emit([...this.docks]);        
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }  
}