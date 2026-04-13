import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Employee } from '@app/core/models/gen/employee';
import { ILayananEvaluator } from '@app/core/models/gen/iLayananEvaluator';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-assign-evaluator-list',
  templateUrl: './assign-evaluator-list.component.html',
  styleUrls: ['./assign-evaluator-list.component.less']
})
export class AssignEvaluatorListComponent implements OnInit, OnDestroy {
  @Input() evaluators: ILayananEvaluator<any, any> [] = [];
  @Input() hasLeader: boolean = false;
  @Output() evaluatorChange: EventEmitter<ILayananEvaluator<any, any>[]> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  isModalVisible: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setLeaderAt(index: number): void {
    this.evaluators = this.evaluators.map((evaluator, i) => {
      evaluator.isLeader = i === index;
      return evaluator;
    });

    this.evaluators = [...this.evaluators];
    this.evaluatorChange.emit(this.evaluators);
  }

  deleteAt(index: number): void {
    this.evaluators.splice(index, 1);
    this.evaluators = [...this.evaluators];
    this.evaluatorChange.emit(this.evaluators);
  }

  onEmployeePick(employee: Employee): void {
    let existingEvaluator = this.evaluators.find(e => e.fkEvaluatorId === employee.sehatiUser.id);
    if (existingEvaluator || !employee) {
      this.closeModal();
      return;
    }

    employee.sehatiUser.employee = employee;
    this.evaluators = [...this.evaluators, { id: 0, evaluator: employee.sehatiUser, fkEvaluatorId: employee.sehatiUser.id }];
    this.evaluatorChange.emit(this.evaluators);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }
}