import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { LayananType } from "@app/core/models/gen/layananType";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";
import { LayananCodeService } from "@app/core/services/sehati/layananCode.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { ReplaySubject, Subject } from "rxjs";

@Component({
  selector: 'app-layanan-code-form',
  styleUrls: ['./layanan-code-form.component.less'],
  templateUrl: 'layanan-code-form.component.html'
})
export class LayananCodeFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  regionSearch$: ReplaySubject<string> = new ReplaySubject(1);

  form: FormGroup;
  isSubmitting: boolean = false;

  layananTypeConfigs = LayananTypeConfigs;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private layananCodeService: LayananCodeService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Kode Layanan');
    this.form = this.createForm(this.formBuilder);

    let id: number = this.route.snapshot.params['layananCodeId'];
    id && this.layananCodeService
      .getAsync(id)
      .subscribe(entity => {
        this.form.patchValue(entity);
      });
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.form.controls; }

  createForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [0, []],
      ossCode: [null, [Validators.required]],
      type: [null, [Validators.required]],
    });
  }


  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) { return; }

    this.isSubmitting = true;
    this.layananCodeService
      .createOrUpdateAsync(this.form.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.form.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/code');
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