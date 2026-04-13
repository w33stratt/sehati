import { Component, EventEmitter, inject, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { getFormValidationErrors, validateAllFormFields } from '@app/core/helpers/form';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { ILayananEvaluator } from '@app/core/models/gen/iLayananEvaluator';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { NZ_MODAL_DATA } from 'ng-zorro-antd/modal';
import { Observable, Subject } from 'rxjs';

@Component({
  selector: 'app-assign-evaluator-form',
  templateUrl: './assign-evaluator-form.component.html',
  styleUrls: ['./assign-evaluator-form.component.less']
})
export class AssignEvaluatorFormComponent implements OnInit, OnDestroy {
  @Input() evaluators: ILayananEvaluator<any, any> [] = [];
  @Input() hasLeader: boolean = false;
  @Output() assignEvaluator: EventEmitter<AssignEvaluatorDto> = new EventEmitter<AssignEvaluatorDto>();

  destroyed$: Subject<void> = new Subject();

  assignEvaluatorForm: FormGroup;

  constructor(private formBuilder: FormBuilder) { 
  }

  ngOnInit(): void {
    this.assignEvaluatorForm = this.createAssignEvaluatorForm(this.formBuilder);
    this.evaluators.length > 0 && this.assignEvaluatorForm.patchValue({
      leaderEmployeeUserId: this.evaluators.find(evaluator => evaluator.isLeader)?.fkEvaluatorId,
      employeeUserIds: this.evaluators.map(e => e.fkEvaluatorId)
    });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.assignEvaluatorForm.controls; }

  createAssignEvaluatorForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      leaderEmployeeUserId: [null, []],
      employeeUserIds: [[], [ArrayValidators.minLength(1)]]
    });

    if (this.hasLeader)
      form.get('leaderEmployeeUserId').addValidators(Validators.required);

    return form;    
  }

  onSubmit(): void {
    validateAllFormFields(this.assignEvaluatorForm);
    if (this.assignEvaluatorForm.invalid) {
      getFormValidationErrors(this.assignEvaluatorForm);
      return;
    }      

    this.assignEvaluator.emit(this.assignEvaluatorForm.value);
  }

  onEvaluatorChange(evaluators: ILayananEvaluator<any, any>[]): void {
    this.assignEvaluatorForm.patchValue({
      leaderEmployeeUserId: evaluators.find(evaluator => evaluator.isLeader)?.fkEvaluatorId,
      employeeUserIds: evaluators.map(e => e.fkEvaluatorId)
    });
  }

  onCancel(): void {
    this.assignEvaluator.emit(null);
  }
}