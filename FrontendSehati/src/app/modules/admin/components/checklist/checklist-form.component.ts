import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { LayananType } from "@app/core/models/gen/layananType";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";
import { LayananChecklistService } from "@app/core/services/sehati/layananChecklist.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { ReplaySubject, Subject } from "rxjs";

@Component({
  selector: 'app-checklist-form',
  styleUrls: ['./checklist-form.component.less'],
  templateUrl: './checklist-form.component.html'
})
export class ChecklistFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  regionSearch$: ReplaySubject<string> = new ReplaySubject(1);

  form: FormGroup;
  isSubmitting: boolean = false;

  layananTypeConfigs = LayananTypeConfigs.filter(x => x.hasChecklist);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private sharedService: SharedService,
    private layananChecklistService: LayananChecklistService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form Chekclist');
    this.form = this.createForm(this.formBuilder);

    let id: string = this.route.snapshot.params['checklistId'];
    id && this.layananChecklistService
      .getAsync(parseInt(id))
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
      id: [0,[]],
      key: [null, [Validators.required]],
      label: [null, [Validators.required]],
      type: [null, [Validators.required]],
      order: [null, [Validators.required]],
    });
  }


  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) { return; }

    this.isSubmitting = true;
    this.layananChecklistService
      .createOrUpdateAsync(this.form.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.form.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/checklist');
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