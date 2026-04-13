import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-permit-additional-provisions-form',
  templateUrl: './permit-additional-provisions-form.component.html',
  styleUrls: ['./permit-additional-provisions-form.component.less'],
})
export class PermitAdditionalProvisionsFormComponent implements OnInit {
  @Input() entityId: number;
  @Input() additionalProvisions: string[];
  @Input() additionalProvisionsFn: (id: number, provisions: number) => Observable<any>;
  @Input() closeModalFn: () => void;

  isSubmitting: boolean = false;
  form: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    if (this.additionalProvisions)
      this.form.get('additionalProvisions').patchValue(this.additionalProvisions);    
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      additionalProvisions: [[], []],
    });

    return form;
  }

  onCancel(): void {
    this.closeModalFn();
  }

  onDataChange(provisions: string[]): void {
    this.form.get('additionalProvisions').patchValue(provisions);
  }

  onSave(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) { return; }

    this.isSubmitting = true;

    let formValue = this.form.value;
    this.additionalProvisionsFn(this.entityId, formValue.additionalProvisions)
      .subscribe({
        next: (result) => {
          this.isSubmitting = false;
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.closeModalFn();
        },
        error: (error) => {
          let message = error.error.detail || 'Penyimpanan gagal.';
          this.isSubmitting = false;
          this.notification.error(null, message);
        },
      });
  }
}
