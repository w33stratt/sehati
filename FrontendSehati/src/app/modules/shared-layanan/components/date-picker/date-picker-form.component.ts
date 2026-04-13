import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-date-picker-form',
  templateUrl: './date-picker-form.component.html',
  styleUrls: ['./date-picker-form.component.less']
})
export class DatePickerFormComponent implements OnInit, OnDestroy {
  @Input() date: Date;
  @Output() dateSave: EventEmitter<Date> = new EventEmitter<Date>();

  destroyed$: Subject<void> = new Subject();
  dateForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    ) { }

  ngOnInit(): void {
    this.dateForm = this.createForm(this.formBuilder);
    this.date && this.dateForm.get('date').patchValue(this.date);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete(); 
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      date: [null, Validators.required]
    });
  }

  onSave(): void {
    validateAllFormFields(this.dateForm);
    if (this.dateForm.invalid) { return; }
    this.dateSave.emit(this.dateForm.get('date').value);
  } 

  onCancel(): void {
    this.dateSave.emit(null);
  }
}