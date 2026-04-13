import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, SimpleChanges, ViewChild, OnChanges } from '@angular/core';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';
import { has, sortBy } from 'lodash-es';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { from, of, take } from 'rxjs';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-coordinate-list',
  templateUrl: './coordinate-list.component.html',
  styleUrls: ['./coordinate-list.component.less'],
})
export class CoordinateListComponent implements OnInit, OnDestroy, OnChanges {
  @Input() coordinates: ICoordinate[];
  @Input() isRequired: boolean = true;
  @Input() showAction: boolean = true;
  @Input() title: string;
  @Output() coordinatesChange: EventEmitter<ICoordinate[]> = new EventEmitter();

  selectedCoordinate: ICoordinate;
  selectedCoordinateIndex: number;

  pageIndex: number = 1;
  pageSize: number = 10;

  isModalVisible: boolean = false;

  @ViewChild('importFileInput') importFileInput: ElementRef;

  constructor(private notification: NzNotificationService) { }

  ngOnInit(): void { }

  ngOnDestroy(): void { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.coordinates && changes.coordinates.currentValue) {
      let coordinates = sortBy(changes.coordinates.currentValue, ['order']);
      this.coordinates = [...coordinates];
    }
  }

  add(): void {
    this.selectedCoordinate = null;
    this.selectedCoordinateIndex = -1;
    this.showModal();
  }

  downloadExcel() {
    const fileUrl = 'assets/excel/coordinate_template.xlsx';
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'coordinate_template.xlsx';
    link.click();
  }

  editAt(index: number): void {
    this.selectedCoordinate = this.coordinates[index];
    this.selectedCoordinateIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.coordinates.splice(index, 1);
    this.reorderCoordinates(this.coordinates);
    this.coordinatesChange.emit([...this.coordinates]);
  }

  onCoordinateSave(coordinate: ICoordinate): void {
    if (!coordinate) {
      this.closeModal();
      return;
    }

    if (this.selectedCoordinateIndex > -1) {
      this.coordinates[this.selectedCoordinateIndex] = coordinate;
    } else {
      this.coordinates.push(coordinate);
    }

    this.reorderCoordinates(this.coordinates);
    this.coordinatesChange.emit([...this.coordinates]);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

  reorderCoordinates(coordinates: ICoordinate[]): void {
    coordinates.forEach((coordinate, index) => {
      coordinate.order = index + 1;
    });
  }

  importFromExcel(): void {
    this.importFileInput.nativeElement.click();
  }

  validateCoordinate(coordinate: ICoordinate): boolean {
    if (coordinate.latitudeDegree < -90 || coordinate.latitudeDegree > 90) {
      return false;
    } else if (
      coordinate.latitudeMinute < 0 ||
      coordinate.latitudeMinute > 60
    ) {
      return false;
    } else if (
      coordinate.latitudeSecond < 0 ||
      coordinate.latitudeSecond >= 60
    ) {
      return false;
    } else if (
      coordinate.longitudeDegree < -180 ||
      coordinate.longitudeDegree > 180
    ) {
      return false;
    } else if (
      coordinate.longitudeMinute < 0 ||
      coordinate.longitudeMinute > 60
    ) {
      return false;
    } else if (
      coordinate.longitudeSecond < 0 ||
      coordinate.longitudeSecond >= 60
    ) {
      return false;
    }

    return true;
  }

  onImportFileSelected(event: any) {
    let file: File = event.target.files[0];
    let arrayBuffer$ = from(file.arrayBuffer());
    arrayBuffer$.pipe(take(1)).subscribe((arrayBuffer) => {
      let workbook = XLSX.read(arrayBuffer);
      let worksheet = workbook.Sheets['Book1'];

      let data = XLSX.utils.sheet_to_json(worksheet);
      let coordinates: ICoordinate[] = [];
      let hasError: boolean = false;

      for (let i = 0; i < data.length; i++) {
        let row = data[i];
        let coordinate: ICoordinate = {
          latitudeDegree: row['lintang_derajat'],
          latitudeMinute: row['lintang_menit'],
          latitudeSecond: row['lintang_detik'],
          longitudeDegree: row['bujur_derajat'],
          longitudeMinute: row['bujur_menit'],
          longitudeSecond: row['bujur_detik'],
          order: i + 1,
        };

        if (this.validateCoordinate(coordinate)) {
          coordinates.push(coordinate);
        } else {
          this.notification.error(
            null,
            'Data koordinat tidak valid. Silahkan periksa kembali file excel yang diunggah.'
          );
          hasError = true;
          break;
        }
      }

      if (!hasError) {
        this.coordinatesChange.emit([...coordinates]);      
      }
      
      event.target.value = '';
    });
  }
}
