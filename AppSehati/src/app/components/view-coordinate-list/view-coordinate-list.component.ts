import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';

@Component({
  selector: 'app-view-coordinate-list',
  templateUrl: './view-coordinate-list.component.html',
  styleUrls: ['./view-coordinate-list.component.scss'],
})
export class ViewCoordinateListComponent  implements OnInit {

  @Input() coordinates: ICoordinate[];
  @Input() isRequired: boolean = true;
  @Input() showAction: boolean = true;
  @Input() title: string;
  @Output() coordinatesChange: EventEmitter<ICoordinate[]> = new EventEmitter();

  isModalVisible: boolean = false;

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }



  constructor() { }

  ngOnInit() {}

}
