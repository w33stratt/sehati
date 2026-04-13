import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Employee } from '@app/core/models/gen/employee';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-employee-picker-list',
  templateUrl: './employee-picker-list.component.html',
  styleUrls: ['./employee-picker-list.component.less']
})
export class EmployeePickerListComponent implements OnInit, OnDestroy {
  @Input() employees: Employee[] = [];
  @Input() title: string;
  @Output() employeeChange: EventEmitter<Employee[]> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  isModalVisible: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  deleteAt(index: number): void {
    this.employees.splice(index, 1);
    this.employees = [...this.employees];
    this.employeeChange.emit(this.employees);
  }

  onEmployeePick(employee: Employee): void {
    let hasExistingEmployee = (emp: Employee) => this.employees.findIndex(e => e.id === emp.id) !== -1;
    if (!employee || hasExistingEmployee(employee)) {
      this.closeModal();
      return;
    }

    this.employees = [...this.employees, employee];
    this.employeeChange.emit(this.employees);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

}