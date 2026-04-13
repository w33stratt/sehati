import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, } from '@angular/core';
import { Employee } from '@app/core/models/gen/employee';
import { EmployeeService } from '@app/core/services/sehati/employee.service';
import { ReplaySubject, Subject, debounceTime, takeUntil } from 'rxjs';

@Component({
  selector: 'app-employee-picker-form',
  templateUrl: './employee-picker-form.component.html',
  styleUrls: ['./employee-picker-form.component.less'],
})
export class EmployeePickerFormComponent implements OnInit, OnDestroy {
  @Input() employee: Employee;
  @Output() employeePick: EventEmitter<Employee> = new EventEmitter<Employee>();

  destroyed$: Subject<void> = new Subject();

  selectedEmployee: Employee;
  employees: Employee[] = [];
  employeeSearch$: ReplaySubject<string> = new ReplaySubject<string>(1);

  compareFn = (o1: Employee, o2: Employee): boolean =>
    o1 && o2 ? o1.id === o2.id : o1 === o2;

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    if (this.employee) {
      this.selectedEmployee = this.employee;
      this.employees = [this.selectedEmployee];
    }

    this.setupEmployeeSearch();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setupEmployeeSearch(): void {
    this.employeeSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.employeeService
          .getAllAsync({ keywords: keywords, hasUser: true })
          .subscribe((employees) => {
            this.employees = employees;
          });
      });
  }

  onSearchEmployee(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.employeeSearch$.next(keywords);
  }

  onSave(): void {
    this.selectedEmployee && this.employeePick.emit(this.selectedEmployee);
  }

  onCancel(): void {
    this.employeePick.emit(null);
  }
}
