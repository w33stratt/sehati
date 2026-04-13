import { Location } from "@angular/common";
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { validateAllFormFields } from "@app/core/helpers/form";
import { FaqService } from "@app/core/services/portal/faq.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { Subject } from "rxjs";

@Component({
  selector: 'app-faq-form',
  templateUrl: './faq-form.component.html',
  styleUrl: './faq-form.component.less'
})
export class FaqFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  faqForm: FormGroup;
  isSubmitting: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private faqService: FaqService,
    private sharedService: SharedService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Form FAQ');
    this.faqForm = this.createFaqForm(this.formBuilder);

    let faqId = parseInt(this.route.snapshot.params['faqId']);
    faqId && this.faqService
      .getAsync(faqId)
      .subscribe(faq => {
        this.faqForm.patchValue(faq);
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.faqForm.controls; }

  createFaqForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [0, [Validators.required]],
      question: [null, [Validators.required]],
      answer: [null, [Validators.required]],
      order: [null, [Validators.required]],
      isPublished: [null, [Validators.required]],
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.faqForm);
    if (this.faqForm.invalid) { return; }

    this.isSubmitting = true;
    this.faqService.createOrUpdateAsync(this.faqForm.value)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.faqForm.get('id').patchValue(result);
          this.isSubmitting = false;
          this.router.navigateByUrl('/admin/faq');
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
