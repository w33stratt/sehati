import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { ICoordinate } from "@app/core/models/gen/iCoordinate";
import { Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-coordinate-form",
  templateUrl: "./coordinate-form.component.html",
  styleUrls: ["./coordinate-form.component.less"],
})
export class CoordinateFormComponent implements OnInit, OnDestroy {
  @Input() coordinate: ICoordinate;
  @Output() coordinateSave: EventEmitter<ICoordinate> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  coordinateForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder
  ) {    
  }

  ngOnInit(): void {
    this.coordinateForm = this.createCoordinateForm(this.formBuilder);
    this.coordinate && this.coordinateForm.patchValue({
      ...this.coordinate,
      latitudeDegreeAbs: Math.abs(this.coordinate.latitudeDegree),
      latitudeType: this.coordinate.latitudeDegree >= 0 ? 'N' : 'S',
    }, { emitEvent: false });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createCoordinateForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      latitudeDegree: [0, [Validators.required, Validators.min(-90), Validators.max(90)]],
      latitudeDegreeAbs: [0, [Validators.required]],
      latitudeMinute: [0, [Validators.required, Validators.min(0), Validators.max(60)]],
      latitudeSecond: [0, [Validators.required, Validators.min(0), Validators.max(59.999999999)]],
      longitudeDegree: [0, [Validators.required, Validators.min(-180), Validators.max(180)]],
      longitudeMinute: [0, [Validators.required, Validators.min(0), Validators.max(60)]],
      longitudeSecond: [0, [Validators.required, Validators.min(0), Validators.max(59.999999999)]],
      order: [0, [Validators.required]],
      latitudeType: ['', [Validators.required]],
    });    

    form.get('latitudeDegreeAbs').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(value => {
        let latitudeType = form.get('latitudeType').value || 'N';
        form.get('latitudeDegree').setValue(latitudeType === 'N' ? value : -value, { emitEvent: false });    
      });

    form.get('latitudeType').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(type => {
        let latitudeDegree = form.get('latitudeDegree').value;
        type === 'N' 
          ? form.get('latitudeDegree').setValue(Math.abs(latitudeDegree)) 
          : form.get('latitudeDegree').setValue(-Math.abs(latitudeDegree));
      });

    return form;
  }

  onSave(): void {
    validateAllFormFields(this.coordinateForm);
    if (this.coordinateForm.invalid) { return; }

    let { latitudeType, ...formValue } = this.coordinateForm.value;
    this.coordinateSave.emit(formValue);
  }

  onCancel(): void {
    this.coordinateSave.emit(null);
  }

  onReset(): void {
    this.coordinate
      ? this.coordinateForm.reset(this.coordinate)
      : this.coordinateForm.reset({
        id: 0,
        latitudeDegree: 0,
        latitudeMinute: 0,
        latitudeSecond: 0,
        longitudeDegree: 0,
        longitudeMinute: 0,
        longitudeSecond: 0,
        latitudeType: '',
        order: 0
      });
  }
}