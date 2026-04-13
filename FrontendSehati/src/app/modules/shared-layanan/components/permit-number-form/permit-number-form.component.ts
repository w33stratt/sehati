import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { UpdatePermitNumberDto } from '@app/core/models/gen/updatePermitNumberDto';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-permit-number-form',
  templateUrl: './permit-number-form.component.html',
  styleUrls: ['./permit-number-form.component.less']
})
export class PermitNumberFormComponent implements OnInit, OnDestroy {
  @Input() permitNumber: string;
  @Output() permitNumberSave: EventEmitter<UpdatePermitNumberDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  form: FormGroup;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.form = this.createForm(this.formBuilder);
    this.form.patchValue({ permitNumber: this.permitNumber });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      permitNumber: [null, [Validators.required]],
    });

    return form;
  }

  onCancel(): void {
    this.permitNumberSave.emit(null);
  }

  onSave(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid)
      return;

    this.permitNumberSave.emit(this.form.value);
  }
}