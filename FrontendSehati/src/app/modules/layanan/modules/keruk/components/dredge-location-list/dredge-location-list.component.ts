import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DredgingLocationType } from '@app/core/models/gen/dredgingLocationType';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { IDredgeArea } from './dredge-area-list.component';

export interface IDredgeLocation {
  description?: string;
  areas?: IDredgeArea[];
}

@Component({
  selector: 'app-kepelabuhanan-dredge-location-list',
  templateUrl: './dredge-location-list.component.html',
  styleUrls: ['./dredge-location-list.component.less'],
})
export class KepelabuhananDredgeLocationListComponent implements OnInit {
  @Input() data: IDredgeLocation[] = [];
  @Input() title: string;
  @Input() viewOnly: boolean = false;
  @Output() onChange: EventEmitter<IDredgeLocation[]> = new EventEmitter();

  DredgingLocationType = DredgingLocationType;

  selectedIndex: number | null = null;

  showModal: boolean = false;
  formLocation: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  get getFormLocation() {
    return this.formLocation.controls;
  }

  ngOnInit(): void {
    this.formLocation = this.formBuilder.group({
      areas: [[], [ArrayValidators.minLength(1)]],
      description: [null, Validators.required],
    });
  }

  deleteAt(index: number): void {
    const tempData = [...this.data];
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  editAt(index: number): void {
    const location = this.data[index];

    if (location) {
      const { areas, description } = location;
      this.selectedIndex = index;
      this.formLocation.setValue({
        areas,
        description,
      });

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.formLocation.reset({
        areas: [],
        description: null,
      });
    }

    this.showModal = show;
  }

  handleSaveForm(): void {
    this.formLocation.markAllAsTouched();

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

  onChangeArea(data: any[]): void {
    this.formLocation.patchValue({
      areas: data,
    });
    this.formLocation.controls.areas.markAsTouched({
      onlySelf: true,
    });
  }

  getRowLocationSpan(location: IDredgeLocation): number {
    return [...location.areas].reduce(
      (acc: number, curr: IDredgeArea) => (acc += curr.coordinates.length),
      0,
    );
  }
}
