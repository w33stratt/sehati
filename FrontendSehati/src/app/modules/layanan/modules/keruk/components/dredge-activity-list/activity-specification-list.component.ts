import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DredgingLocationType } from '@app/core/models/gen/dredgingLocationType';
import { filter, Subject, takeUntil } from 'rxjs';

export interface IDredgeSpecification {
  poolDepth?: number;
  channelDepth?: number;
  slope?: number;
  materialVolume?: number;
  remainingMaterialVolume?: number;
}

export type IDredgeSpecificationAction = 'add' | 'delete' | 'edit';

@Component({
  selector: 'app-kepelabuhanan-activity-specification-list',
  templateUrl: './activity-specification-list.component.html',
  styleUrls: ['./activity-specification-list.component.less'],
})
export class KepelabuhananDredgeActivitySpecificationListComponent implements OnInit, OnDestroy {
  @Input() data: IDredgeSpecification[] = [];
  @Input() title: string;
  @Input() isExtension: boolean = false;
  @Input() isApplicant: boolean = false;
  @Input() actions: IDredgeSpecificationAction[] = ['add', 'delete', 'edit'];
  @Output() onChange: EventEmitter<IDredgeSpecification[]> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  DredgingLocationType = DredgingLocationType;

  showModal: boolean = false;
  form: FormGroup;

  selectedIndex: number | null = null;

  get f() {
    return this.form.controls;
  }

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      channelDepth: [null, Validators.required],
      poolDepth: [null, Validators.required],
      slope: [null, Validators.required],
      materialVolume: [0, Validators.required],
      remainingMaterialVolume: [0, this.isExtension ? Validators.required : null],
    });

    this.setupNegativeValueProperties();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  showTableAction(): boolean {
    return this.actions.some((it) => ['delete', 'edit'].some((act) => act === it));
  }

  setupNegativeValueProperties(): void {
    this.form
      .get('poolDepth')
      .valueChanges.pipe(
        filter((value) => value !== null && value !== undefined),
        takeUntil(this.destroyed$),
      )
      .subscribe((poolDepth) => {
        setTimeout(
          () =>
            this.form.get('poolDepth').patchValue(0 - Math.abs(poolDepth), { emitEvent: false }),
          0,
        );
      });

    this.form
      .get('channelDepth')
      .valueChanges.pipe(
        filter((value) => value !== null && value !== undefined),
        takeUntil(this.destroyed$),
      )
      .subscribe((channelDepth) => {
        setTimeout(
          () =>
            this.form
              .get('channelDepth')
              .patchValue(0 - Math.abs(channelDepth), { emitEvent: false }),
          0,
        );
      });
  }

  deleteAt(index: number): void {
    const tempData = [...this.data];
    tempData.splice(index, 1);

    this.onChange.emit(tempData);
  }

  editAt(index: number): void {
    const specification = this.data[index];

    if (specification) {
      const { channelDepth, poolDepth, slope, materialVolume, remainingMaterialVolume } =
        specification;
      this.selectedIndex = index;
      this.form.setValue({
        channelDepth,
        poolDepth,
        slope,
        materialVolume: materialVolume ?? 0,
        remainingMaterialVolume: remainingMaterialVolume ?? 0,
      });

      this.toggleModal(true, false);
    }
  }

  toggleModal(show: boolean, isReset = true): void {
    if (isReset) {
      this.selectedIndex = null;
      this.form.reset({
        channelDepth: null,
        poolDepth: null,
        slope: null,
        materialVolume: null,
        remainingMaterialVolume: null,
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
              return this.form.value;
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
}
