import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";
import { BeritaAcaraPengoperasianTersusService } from "@app/core/services/sehati/beritaAcaraPengoperasianTersus.service";
import { Subject } from "rxjs";

@Component({
  selector: 'app-berita-acara-pengoperasian-tersus-test-vessel-form',
  templateUrl: './berita-acara-pengoperasian-tersus-test-vessel-form.component.html',
  styleUrls: ['./berita-acara-pengoperasian-tersus-test-vessel-form.component.less']
})
export class BeritaAcaraPengoperasianTersusTestVesselFormComponent implements OnInit, OnDestroy {
  @Input() baId: number;
  @Output() updateVesselData: EventEmitter<any> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  vesselForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private baService: BeritaAcaraPengoperasianTersusService
  ) { }

  ngOnInit(): void {
    this.vesselForm = this.formBuilder.group({
      castOffTestVesselName: ['', Validators.required],
      castOffTestVesselWeight: ['', Validators.required],
      castOffTestVesselLength: ['', Validators.required],
      castOffTestVesselDraft: ['', Validators.required],
    });

    if (this.baId) {
      this.fetch(this.baId);
    }
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  fetch(baId: number): void {
    this.baService.getAsync(baId).subscribe(data => {
      this.vesselForm.patchValue({
        castOffTestVesselName: data.castOffTestVesselName,
        castOffTestVesselWeight: data.castOffTestVesselWeight,
        castOffTestVesselLength: data.castOffTestVesselLength,
        castOffTestVesselDraft: data.castOffTestVesselDraft,
      });
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.vesselForm);
    if (this.vesselForm.invalid) return;

    this.updateVesselData.emit(this.vesselForm.value);
  }

  onCancel(): void {
    this.updateVesselData.emit(null);
  }
}
