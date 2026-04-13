import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface IDregeEquipment {
  name?: string;
  type?: string;
  capacity?: string;
  amount?: string;
  flag?: string;
}

type IDregeEquipmentAction = 'add' | 'delete' | 'edit';

@Component({
  selector: 'app-kepelabuhanan-dredge-tool-list',
  templateUrl: './dredge-tool-list.component.html',
  styleUrls: ['./dredge-tool-list.component.less'],
})
export class KepelabuhananDredgeToolListComponent implements OnInit {
  @Input() data: IDregeEquipment[] = [];
  @Input() title: string;
  @Input() actions: IDregeEquipmentAction[] = [];
  @Input() isReclamation?: boolean = false;
  @Output() onChange: EventEmitter<IDregeEquipment[]> = new EventEmitter();

  showModal: boolean = false;
  form: FormGroup;

  selectedIndex: number | null = null;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      amount: [null, Validators.required],
      capacity: [null, Validators.required],
      flag: [null, this.isReclamation ? null : Validators.required],
      name: [null, Validators.required],
      type: [null, Validators.required],
    });
  }

  deleteAt(index: number): void {
    const tempData = [...this.data];
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.form.reset();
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

  editAt(index: number): void {
    const tool = this.data[index];

    if (tool) {
      const { amount, capacity, flag, name, type } = tool;
      this.selectedIndex = index;
      this.form.setValue({
        amount,
        capacity,
        name,
        type,
        flag: !this.isReclamation ? flag : null,
      });

      this.toggleModal(true, false);
    }
  }

  showTableAction(): boolean {
    return this.actions.some((it) => ['delete', 'edit'].some((act) => act === it));
  }
}
