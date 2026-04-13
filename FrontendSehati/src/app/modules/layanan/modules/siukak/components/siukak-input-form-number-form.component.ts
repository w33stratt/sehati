import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { SiukakInputFormNumberDto } from '@app/core/models/gen/siukakInputFormNumberDto';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-siukak-input-form-number-form',
  templateUrl: './siukak-input-form-number-form.component.html',
  styleUrls: ['./siukak-input-form-number-form.component.less']
})
export class SiukakInputFormNumberFormComponent implements OnInit, OnDestroy {
  @Input() permitId: number;
  @Output() formNumberSubmitted: EventEmitter<SiukakInputFormNumberDto> = new EventEmitter<SiukakInputFormNumberDto>();

  destroyed$: Subject<void> = new Subject();

  inputFormNumberForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private permitService: SiukakService,
  ) { }

  ngOnInit(): void {
    this.inputFormNumberForm = this.createInputFormNumberForm(this.formBuilder);
    this.permitId && this.fetch(this.permitId);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.inputFormNumberForm.controls; }

  createInputFormNumberForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      formNumber: [null, [Validators.required]]
    });
  }

  fetch(permitId: number): void {
    this.permitService
      .getAsync(permitId, { queryType: 'task' })
      .subscribe(entity => {
        this.inputFormNumberForm.patchValue({
          formNumber: entity.formNumber
        });        
      });
  }

  onSubmit(): void {
    validateAllFormFields(this.inputFormNumberForm);
    if (this.inputFormNumberForm.invalid)
      return;

    this.formNumberSubmitted.emit(this.inputFormNumberForm.value);
  }

  onCancel(): void {
    this.formNumberSubmitted.emit(null);
  }
}