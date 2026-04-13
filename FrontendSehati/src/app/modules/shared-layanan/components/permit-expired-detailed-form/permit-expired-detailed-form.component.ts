import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { PermitExpiredDurationDto } from '@app/core/models/gen/permitExpiredDurationDto';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-permit-expired-detailed-form',
  templateUrl: './permit-expired-detailed-form.component.html',
  styleUrls: ['./permit-expired-detailed-form.component.less'],
})
export class PermitExpiredDetailedFormComponent implements OnInit {
  @Input() entityId: number;
  @Input() permitExpiredMonths: number;
  @Input() permitExpiredWeeks: number;
  @Input() permitExpiredDays: number;
  @Input() permitExpiredFn: (id: number, data: PermitExpiredDurationDto) => Observable<any>;
  @Input() closeModalFn: (isSubmit?: boolean) => void;

  isSubmitting: boolean = false;
  years = Array.from({ length: 6 }, (_, i) => i);
  months = Array.from({ length: 12 }, (_, i) => i);
  weeks = Array.from({ length: 5 }, (_, i) => i);
  days = Array.from({ length: 31 }, (_, i) => i);

  form: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    if (typeof this.permitExpiredMonths !== 'undefined' && this.permitExpiredMonths !== null) {
      this.form.get('permitExpiredYear').patchValue(Math.floor(this.permitExpiredMonths / 12));
      this.form.get('permitExpiredMonth').patchValue(this.permitExpiredMonths % 12);
    }

    if (typeof this.permitExpiredWeeks !== 'undefined' && this.permitExpiredWeeks !== null) {
      this.form.get('permitExpiredWeek').patchValue(this.permitExpiredWeeks);
    }

    if (typeof this.permitExpiredDays !== 'undefined' && this.permitExpiredDays !== null) {
      this.form.get('permitExpiredDay').patchValue(this.permitExpiredDays);
    }
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      permitExpiredYear: [null, [Validators.required]],
      permitExpiredMonth: [null, [Validators.required]],
      permitExpiredWeek: [null, [Validators.required]],
      permitExpiredDay: [null, [Validators.required]],
    });

    return form;
  }

  onCancel(): void {
    this.closeModalFn();
  }

  onSave(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) {
      return;
    }

    const totalMonths =
      this.form.get('permitExpiredYear').value * 12 + this.form.get('permitExpiredMonth').value;

    this.isSubmitting = true;

    this.permitExpiredFn(this.entityId, {
      days: this.form.get('permitExpiredDay').value,
      months: totalMonths,
      weeks: this.form.get('permitExpiredWeek').value,
    }).subscribe({
      next: (result) => {
        this.isSubmitting = false;
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.closeModalFn(true);
      },
      error: (error) => {
        let message = error.error.detail || 'Penyimpanan gagal.';
        this.isSubmitting = false;
        this.notification.error(null, message);
      },
    });
  }
}
