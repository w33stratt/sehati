import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-permit-expired-months-form',
  templateUrl: './permit-expired-months-form.component.html',
  styleUrls: ['./permit-expired-months-form.component.less'],
})
export class PermitExpiredMonthsFormComponent implements OnInit {
  @Input() entityId: number;
  @Input() permitExpiredMonths: number;
  @Input() permitExpiredMonthsFn: (id: number, months: number) => Observable<any>;
  @Input() closeModalFn: () => void;

  isSubmitting: boolean = false;
  years = Array.from({ length: 6 }, (_, i) => i);
  months = Array.from({ length: 12 }, (_, i) => i);

  form: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private notification: NzNotificationService
  ) {
    this.form = this.createForm(this.formBuilder);
  }

  ngOnInit(): void {
    if (this.permitExpiredMonths) {
      this.form.get('permitExpiredYear').patchValue(Math.floor(this.permitExpiredMonths / 12));
      this.form.get('permitExpiredMonth').patchValue(this.permitExpiredMonths % 12);
    }
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      permitExpiredYear: [null, [Validators.required]],
      permitExpiredMonth: [null, [Validators.required]],
    });

    return form;
  }

  onCancel(): void {
    this.closeModalFn();
  }

  onSave(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) { return; }

    const totalMonths =
      this.form.get('permitExpiredYear').value * 12 +
      this.form.get('permitExpiredMonth').value;

    this.isSubmitting = true;

    this.permitExpiredMonthsFn(this.entityId, totalMonths)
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
