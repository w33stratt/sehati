import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { IInnerDescription } from './inner-description-list.component';

export interface IDescription {
  description?: string;
  otherDescriptions?: IInnerDescription[];
}

@Component({
  selector: 'app-pba-description-list',
  templateUrl: './description-list.component.html',
  styleUrls: ['./description-list.component.less'],
})
export class PBADescriptionListComponent implements OnInit {
  @Input() data: IDescription[] = [];
  @Input() title: string = '';
  @Output() onChange: EventEmitter<IDescription[]> = new EventEmitter();

  showModal: boolean = false;
  form: FormGroup;

  selectedIndex: number | null = null;

  constructor(private formBuilder: FormBuilder) {}

  get getForm() {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      description: [null, Validators.required],
      otherDescriptions: [[], [ArrayValidators.minLength(1)]],
    });
  }

  deleteAt(index: number): void {
    const tempData = [...this.data];
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  editAt(index: number): void {
    const selected = this.data[index];

    if (selected) {
      const { description, otherDescriptions } = selected;
      this.selectedIndex = index;
      this.form.setValue({
        description,
        otherDescriptions,
      });

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.form.reset({
        description: null,
        otherDescriptions: [],
      });
    }

    this.showModal = show;
  }

  handleSaveForm(): void {
    if (this.form.valid) {
      if (this.selectedIndex !== null) {
        this.onChange.emit(
          [...this.data].map((it, idx) => {
            if (idx === this.selectedIndex) {
              return this.form.value;
            }

            return it;
          }),
        );
      } else {
        const finalData = [
          ...(this.data ?? []),
          {
            ...this.form.value,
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

  onChangeInner(data: IInnerDescription[]): void {
    this.form.patchValue({
      otherDescriptions: [...data],
    });
  }
}
