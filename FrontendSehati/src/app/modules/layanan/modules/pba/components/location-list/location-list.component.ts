import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';

export interface ILocation {
  description?: string;
  coordinates?: ICoordinate[];
}

@Component({
  selector: 'app-location-list',
  templateUrl: './location-list.component.html',
  styleUrls: ['./location-list.component.less'],
})
export class LocationListComponent implements OnInit {
  @Input() data: ILocation[] = [];
  @Output() onChange: EventEmitter<ILocation[]> = new EventEmitter();

  showModal: boolean = false;
  formLocation: FormGroup;

  selectedIndex: number | null = null;

  constructor(private formBuilder: FormBuilder) {}

  get getFormArea() {
    return this.formLocation.controls;
  }

  ngOnInit(): void {
    this.formLocation = this.formBuilder.group({
      coordinates: [[], [ArrayValidators.minLength(1)]],
      description: [null, Validators.required],
    });
  }

  deleteAt(index: number): void {
    const tempData = [...this.data];
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  editAt(index: number): void {
    const area = this.data[index];

    if (area) {
      const { coordinates, description } = area;
      this.selectedIndex = index;
      this.formLocation.setValue({
        coordinates,
        description,
      });

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.formLocation.reset({
        coordinates: [],
        description: null,
      });
    }

    this.showModal = show;
  }

  handleSaveForm(): void {
    if (this.formLocation.valid) {
      if (this.selectedIndex !== null) {
        this.onChange.emit(
          [...this.data].map((it, idx) => {
            if (idx === this.selectedIndex) {
              return this.formLocation.value;
            }

            return it;
          }),
        );
      } else {
        const finalData = [
          ...(this.data ?? []),
          {
            ...this.formLocation.value,
          },
        ];
        this.onChange.emit(finalData);
      }

      this.toggleModal(false);
    }
  }

  handleCancelForm(): void {
    this.toggleModal(false);
  }

  onChangeCoordinate(data: ICoordinate[]): void {
    this.formLocation.patchValue({
      coordinates: data,
    });
  }

  handleEditArea(data: ILocation): void {
    this.formLocation.setValue({
      ...data,
    });

    this.toggleModal(true);
  }
}
