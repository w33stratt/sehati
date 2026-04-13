import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DredgingLocationType } from '@app/core/models/gen/dredgingLocationType';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';

export interface IDredgeArea {
  description?: string;
  coordinates?: ICoordinate[];
}

@Component({
  selector: 'app-kepelabuhanan-dredge-area-list',
  templateUrl: './dredge-area-list.component.html',
  styleUrls: ['./dredge-area-list.component.less'],
})
export class KepelabuhananDredgeAreaListComponent implements OnInit {
  @Input() data: IDredgeArea[] = [];
  @Input() viewOnly: boolean = false;
  @Output() onChange: EventEmitter<IDredgeArea[]> = new EventEmitter();

  DredgingLocationType = DredgingLocationType;

  showModal: boolean = false;
  formArea: FormGroup;

  selectedIndex: number | null = null;

  constructor(private formBuilder: FormBuilder) {}

  get getFormArea() {
    return this.formArea.controls;
  }

  ngOnInit(): void {
    this.formArea = this.formBuilder.group({
      coordinates: [[], [ArrayValidators.minLength(3)]],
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
      this.formArea.setValue({
        coordinates,
        description,
      });

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.formArea.reset({
        coordinates: [],
        description: null,
      });
    }

    this.showModal = show;
  }

  handleSaveForm(): void {
    this.formArea.markAllAsTouched();

    if (this.formArea.valid) {
      if (this.selectedIndex !== null) {
        this.onChange.emit(
          [...this.data].map((it, idx) => {
            if (idx === this.selectedIndex) {
              return this.formArea.value;
            }

            return it;
          }),
        );
      } else {
        const finalData = [
          ...(this.data ?? []),
          {
            ...this.formArea.value,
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
    this.formArea.patchValue({
      coordinates: data,
    });
    this.formArea.controls.coordinates.markAsTouched({
      onlySelf: true,
    });
  }

  handleEditArea(data: IDredgeArea): void {
    this.formArea.setValue({
      ...data,
    });

    this.toggleModal(true);
  }
}
