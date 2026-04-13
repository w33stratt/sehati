import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DredgingLocationType } from '@app/core/models/gen/dredgingLocationType';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { Subject, takeUntil } from 'rxjs';
import {
  IDredgeSpecification,
  IDredgeSpecificationAction,
} from './activity-specification-list.component';

export interface IDredgeActivity {
  dredgingLocationType?: DredgingLocationType;
  specifications?: IDredgeSpecification[];
  description?: string;
}

type IDredgeActivityAction = 'add' | 'delete' | 'edit';

@Component({
  selector: 'app-kepelabuhanan-dredge-activity-list',
  templateUrl: './dredge-activity-list.component.html',
  styleUrls: ['./dredge-activity-list.component.less'],
})
export class KepelabuhananDredgeActivityListComponent implements OnInit, OnDestroy {
  @Input() data: IDredgeActivity[] = [];
  @Input() title: string;
  @Input() isExtension: boolean = false;
  @Input() isApplicant: boolean = false;
  @Input() actions: IDredgeActivityAction[] = ['add', 'delete', 'edit'];
  @Output() onChange: EventEmitter<IDredgeActivity[]> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  DredgingLocationType = DredgingLocationType;

  selectedIndex: number | null = null;

  showModal: boolean = false;
  form: FormGroup;

  get f() {
    return this.form.controls;
  }

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      description: [null, null],
      dredgingLocationType: [null, Validators.required],
      specifications: [[], ArrayValidators.minLength(1)],
    });

    this.form
      .get('dredgingLocationType')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((locationType) => {
        this.form.controls.description.setValidators(
          locationType === DredgingLocationType.AreaLainnya ? [Validators.required] : null,
        );
        this.form.controls.description.updateValueAndValidity();
        if (!(locationType == DredgingLocationType.AreaLainnya || locationType == DredgingLocationType.Kolam)) {
          this.form.controls.description.setValue(null);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  showTableAction(): boolean {
    return this.actions.some((it) => ['delete', 'edit'].some((act) => act === it));
  }

  getSpecificationActions(): IDredgeSpecificationAction[] {
    if (this.isExtension && this.isApplicant) {
      return ['edit'];
    }

    return ['add', 'delete', 'edit'];
  }

  deleteAt(index: number): void {
    const tempData = [...this.data];
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  editAt(index: number): void {
    const specification = this.data[index];

    if (specification) {
      const { description, dredgingLocationType, specifications } = specification;
      this.selectedIndex = index;
      this.form.setValue({
        description,
        dredgingLocationType,
        specifications,
      });

      if (this.isExtension && this.isApplicant) {
        this.form.get('description').disable({
          onlySelf: true,
        });
      }

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.form.reset({
        description: null,
        dredgingLocationType: null,
        specifications: [],
      });
    }

    this.showModal = show;
  }

  handleSaveForm(): void {
    this.form.markAllAsTouched();

    if (this.form.valid) {
      if (this.selectedIndex !== null) {
        this.onChange.emit(
          [...this.data].map((it, idx) => {
            if (idx === this.selectedIndex) {
              return {
                ...this.form.value,
                ...(this.isExtension &&
                  this.isApplicant && {
                    description: this.data[this.selectedIndex].description ?? null,
                  }),
              };
            }

            return it;
          }),
        );
      } else {
        const finalData = [
          ...(this.data ?? []),
          {
            ...this.form.value,
          },
        ];
        this.onChange.emit(finalData);
      }

      this.toggleModal(false);
    }
  }

  handleCancelForm(): void {
    this.toggleModal(false);
  }

  onChangeSpecifications(specifications: IDredgeSpecification[]): void {
    this.form.patchValue({
      specifications,
    });
  }

  getTotalVolume(isRemaining?: boolean): number {
    return [...this.data].reduce((acc: number, current) => {
      const specVolume = [...current.specifications].reduce((accSpec: number, currentSpec) => {
        if (isRemaining) {
          return (accSpec += currentSpec.remainingMaterialVolume ?? 0);
        }

        return (accSpec += currentSpec.materialVolume ?? 0);
      }, 0);

      return (acc += specVolume);
    }, 0);
  }
}
