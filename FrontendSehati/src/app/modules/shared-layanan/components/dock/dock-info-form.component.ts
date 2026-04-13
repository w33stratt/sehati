import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { DockInfo } from "@app/core/models/gen/dockInfo";
import { requiredIfValidator } from "@app/core/validators/required-if.validator";
import { filter, pipe, Subject, takeUntil } from "rxjs";
import { DockInfoConfig, getDockInfoConfigs } from "./dock-info-config";

@Component({
  selector: "app-dock-info-form",
  templateUrl: "./dock-info-form.component.html",
  styleUrls: ["./dock-info-form.component.less"],
})
export class DockInfoFormComponent implements OnInit, OnDestroy {
  @Input() dockInfo: DockInfo;
  @Output() dockInfoSave: EventEmitter<DockInfo> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  dockInfoForm: FormGroup;
  configs: DockInfoConfig[] = getDockInfoConfigs();
  selectedConfig: DockInfoConfig;

  constructor(
    private formBuilder: FormBuilder
  ) {
  }

  ngOnInit(): void {
    this.dockInfoForm = this.createDockInfoForm(this.formBuilder);
    this.dockInfoForm && this.dockInfoForm.patchValue(this.dockInfo);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createDockInfoForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      key: [null, [Validators.required]],
      stringValue: [null, [requiredIfValidator(() => form.get('isString').value)]],
      numberValue: [null, [requiredIfValidator(() => !form.get('isString').value)]],
      isString: [true, []],
      fkDockId: [0, [Validators.required]],
    });

    form.get('key').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe((key: string) => {
        if (!key) {
          this.selectedConfig = null;
          return;
        }

        let config = this.configs.find(c => c.key === key);
        this.selectedConfig = config;
        form.get('isString').patchValue(config.isString);
      });

    form.get('numberValue').valueChanges
      .pipe(filter(value => value !== null && value !== undefined), takeUntil(this.destroyed$))
      .subscribe(value => {
        if (!this.selectedConfig)
          return;
        
        let isNegative = this.selectedConfig?.isNegative;
        if (isNegative) {
          setTimeout(() => form.get('numberValue').patchValue(0 - Math.abs(value), { emitEvent: false }), 0);
        }
      });

    return form;
  }

  onSave(): void {
    validateAllFormFields(this.dockInfoForm);
    if (this.dockInfoForm.invalid) { return; }
    this.dockInfoSave.emit(this.dockInfoForm.value);
  }

  onCancel(): void {
    this.dockInfoSave.emit(null);
  }

  onReset(): void {
    this.dockInfo
      ? this.dockInfoForm.reset(this.dockInfo)
      : this.dockInfoForm.reset({
        id: 0,
        key: null,
        stringValue: null,
        numberValue: null,
        isString: true,
        fkDockId: 0,
      });
  }
}