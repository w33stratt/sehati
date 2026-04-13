import { Component, EventEmitter, Input, OnInit, Output, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { Dock } from '@app/core/models/gen/dock';
import { DockInfo } from '@app/core/models/gen/dockInfo';
import { DockType } from '@app/core/models/gen/dockType';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';
import { DockTypeService } from '@app/core/services/sehati/dockType.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { dockInfoValidator } from '@app/core/validators/dock-info.validator';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-dock-form',
  templateUrl: './dock-form.component.html',
  styleUrls: ['./dock-form.component.less']
})
export class DockFormComponent implements OnInit, OnDestroy {
  @Input() dock: Dock;
  @Output() dockSave: EventEmitter<Dock> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  dockForm: FormGroup;
  dockTypes: DockType[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private dockTypeService: DockTypeService
  ) { }

  ngOnInit(): void {
    this.dockForm = this.createDockForm(this.formBuilder);
    this.dock && this.dockForm.patchValue(this.dock);
    this.fetchDockTypes();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.dockForm.controls; }

  createDockForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      name: [null, [Validators.required]],
      type: [null, []],
      fkTypeId: [null, [Validators.required]],
      infos: [[], [dockInfoValidator()]],
      dockCoordinates: [[], [ArrayValidators.minLength(4)]],
    });

    // Fill type if fKTypeId change
    form.get('fkTypeId')
      .valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(fkTypeId => {
        let dockType = this.dockTypes.find(e => e.id === fkTypeId);
        form.get('type').patchValue(dockType as any);
      });

    return form;
  }

  fetchDockTypes(): void {
    this.dockTypeService
      .getAllAsync()
      .subscribe(dockTypes => {
        this.dockTypes = dockTypes;
      });
  }

  onCoordinatesChange(coordinates: ICoordinate[]): void {
    this.dockForm.get('dockCoordinates').patchValue(coordinates);
  }

  onDockInfosChange(dockInfos: DockInfo[]): void {
    this.dockForm.get('infos').patchValue(dockInfos);
  }

  onSave(): void {
    validateAllFormFields(this.dockForm);
    if (this.dockForm.invalid) { return; }

    this.dockSave.emit(this.dockForm.value);
  }

  onCancel(): void {
    this.dockSave.emit(null);
  }

  onReset(): void {
    this.dockForm.reset({
      id: 0,
      type: null,
      fkTypeId: null,
      infos: [],
      dockCoordinates: []
    });
  }
}