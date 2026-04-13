import {
  Component,
  Input,
  OnDestroy,
  OnInit
} from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { getFormValidationErrors, validateAllFormFields } from '@app/core/helpers/form';
import { ILayananChecklist } from '@app/core/models/gen/iLayananChecklist';
import { LayananChecklist } from '@app/core/models/gen/layananChecklist';
import { LayananType } from '@app/core/models/gen/layananType';
import { LayananChecklistService } from '@app/core/services/sehati/layananChecklist.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Observable, Subject, forkJoin } from 'rxjs';

@Component({
  selector: 'app-checklist-form',
  templateUrl: './checklist-form.component.html',
  styleUrls: ['./checklist-form.component.less'],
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
    private notification: NzNotificationService,
    private formBuilder: FormBuilder,
    private layananChecklistService: LayananChecklistService
  ) { }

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

  fetchChecklists(entityId: number, layananType: LayananType): void {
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

          let checklist = checklists.find((e) => e.key == layananChecklist.key);
          if (checklist)
            checklistForm.patchValue({
              isValid: checklist.isValid,
              note: checklist.note,
            });
          this.checklistsFormArray.push(checklistForm);
        });

        this.layananChecklists = layananChecklists;
        this.isLoading = false;
      }
    );
  }

  onSubmit() {
    validateAllFormFields(this.checklistsForm);
    if (this.checklistsForm.invalid) return;

    this.isSubmitting = true;
    let checklists = this.checklistsForm.value.checklists;    
    this.updateFn(this.entityId, checklists).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.isSubmitting = false;
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  back() {
    this.backFn();
  }
}
