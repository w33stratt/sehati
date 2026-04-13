import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { SignerService } from "@app/core/services/sehati/signer.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";

@Component({
  selector: 'app-signer-form',
  templateUrl: './signer-form.component.html',
  styleUrl: './signer-form.component.less'
})
export class SignerFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  signerForm: FormGroup;
  isSubmitting: boolean = false;
  sehatiRoles: string[] = Object.values(SehatiRole);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private signerService: SignerService,
    private sharedService: SharedService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Penandatangan');
    this.signerForm = this.createSignerForm(this.formBuilder);

    let signerId = parseInt(this.route.snapshot.params['signerId']);
    signerId && this.signerService
      .getAsync(signerId)
      .subscribe(signer => {
        this.signerForm.patchValue(signer);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.signerForm.controls; }

  createSignerForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [0, [Validators.required]],
      nik: [null, [Validators.required]],
      name: [null, [Validators.required]],
      isPlt: [false, []],
      isPlh: [false, []],
      role: [null, []],
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.signerForm);
    if (this.signerForm.invalid) { return; }

    this.isSubmitting = true;
    this.signerService.createOrUpdateAsync(this.signerForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.signerForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/signer');
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }

  back(): void {
    this.location.back();
  }
}
