import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface IInnerDescription {
  description?: string;
}

@Component({
  selector: 'app-pba-inner-description-list',
  templateUrl: './inner-description-list.component.html',
  styleUrls: ['./inner-description-list.component.less'],
})
export class PBAInnerDescriptionListComponent implements OnInit {
  @Input() data: IInnerDescription[] = [];
  @Output() onChange: EventEmitter<IInnerDescription[]> = new EventEmitter();

  selectedIndex: number | null = null;

  showModal: boolean = false;
  form: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  get getForm() {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      description: [null, Validators.required],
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
      const { description } = selected;
      this.selectedIndex = index;
      this.form.setValue({
        description,
      });

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.form.reset({
        description: null,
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
}
