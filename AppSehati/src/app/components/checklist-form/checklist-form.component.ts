import {
  Component,
  Input,
  OnDestroy,
  OnInit
} from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators, ReactiveFormsModule  } from '@angular/forms';
import { getFormValidationErrors, validateAllFormFields } from '@app/core/helpers/form';  // Assuming these helpers are reusable in Ionic
import { ILayananChecklist } from '@app/core/models/gen/iLayananChecklist';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { LayananChecklistService } from '@app/core/services/sehati/layananChecklist.service';
import { Observable, Subject, forkJoin } from 'rxjs';
import { ToastController, LoadingController } from '@ionic/angular';  // Replacing NzNotificationService

@Component({
  selector: 'app-checklist-form',
  templateUrl: './checklist-form.component.html',
  styleUrls: ['./checklist-form.component.scss'],  // Ionic uses .scss files for styling by default
})
export class ChecklistFormComponent implements OnInit, OnDestroy {
  @Input() entityId: number;
  @Input() layananType: LayananType;
  @Input() getAllFn: (id: number, query: any) => Observable<ILayananChecklist<any, any>[]>;
  @Input() updateFn: (id: number, model: any) => Observable<any>;
  @Input() backFn: () => void;
  @Input() inert: boolean = false;

  destroyed$: Subject<void> = new Subject();

  checklistsForm: FormGroup;
  isSubmitting: boolean = false;
  isLoading: boolean = false;

  layananChecklists: LayananChecklist[] = [];

  constructor(
    private toastController: ToastController,  // Using Ionic's ToastController for notifications
    private loadingController: LoadingController,  // To manage loading indicators
    private formBuilder: FormBuilder,
    private layananChecklistService: LayananChecklistService
  ) {}

  ngOnInit(): void {
    this.checklistsForm = this.createChecklistsForm(this.formBuilder);
    this.fetchChecklists(this.entityId, this.layananType);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get checklistsFormArray(): FormArray<FormGroup> {
    return this.checklistsForm.get('checklists') as FormArray<FormGroup>;
  }

  createChecklistForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      id: [0, []],
      key: [null, [Validators.required]],
      note: [null, []],
      isValid: [null, []],
    });
  }

  createChecklistsForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      checklists: formBuilder.array([])     
    });
  }

  async fetchChecklists(entityId: number, layananType: LayananType) {
    const loading = await this.loadingController.create({
      message: 'Loading checklists...',
    });
    await loading.present();  // Start the loading spinner

    let layananChecklists$ = this.layananChecklistService.getAllAsync({
      type: layananType,
      sort: 'order',
    });
    let checklists$ = this.getAllFn(entityId, {});

    this.isLoading = true;
    forkJoin([layananChecklists$, checklists$]).subscribe(
      ([layananChecklists, checklists]) => {
        layananChecklists.forEach((layananChecklist) => {
          let checklistForm = this.createChecklistForm(this.formBuilder);
          checklistForm.patchValue({
            key: layananChecklist.key,
            fkEntityId: entityId,
          });

          let checklist = checklists.find((e) => e.key === layananChecklist.key);
          if (checklist)
            checklistForm.patchValue({
              isValid: checklist.isValid,
              note: checklist.note,
            });
          this.checklistsFormArray.push(checklistForm);
        });

        this.layananChecklists = layananChecklists;
        this.isLoading = false;
        loading.dismiss();  // Dismiss the loading spinner
      },
      (error) => {
        this.isLoading = false;
        loading.dismiss();
        this.showToast('Failed to load checklists.');
      }
    );
  }

  async onSubmit() {
    validateAllFormFields(this.checklistsForm);
    if (this.checklistsForm.invalid) return;

    this.isSubmitting = true;
    let checklists = this.checklistsForm.value.checklists;

    const loading = await this.loadingController.create({
      message: 'Submitting...',
    });
    await loading.present();  // Show loading while submitting

    this.updateFn(this.entityId, checklists).subscribe({
      next: async (result) => {
        await this.showToast('Penyimpanan berhasil.', 'success');
        this.isSubmitting = false;
        loading.dismiss();  // Dismiss loading after success
      },
      error: async (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        await this.showToast(message, 'danger');
        this.isSubmitting = false;
        loading.dismiss();  // Dismiss loading on error
      },
    });
  }

  back() {
    this.backFn();
  }

  // Helper method to show Toast notifications
  async showToast(message: string, color: string = 'danger') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
    });
    toast.present();
  }
}
