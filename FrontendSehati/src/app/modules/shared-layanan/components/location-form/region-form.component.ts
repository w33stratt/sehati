import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { KerjaKerukRegion } from "@app/core/models/gen/kerjaKerukRegion";
import { Subject, takeUntil } from "rxjs";

@Component({
    selector: 'app-location-form-region-form',
    styleUrls: ['./region-form.component.less'],
    templateUrl: './region-form.component.html'
})
export class LocationFormRegionFormComponent implements OnInit, OnDestroy {
    @Input() data: KerjaKerukRegion[];
    @Input() provinceId?: any;
    @Input() viewOnly?: boolean = false;
    @Output() onChange: EventEmitter<KerjaKerukRegion[]> = new EventEmitter();

    destroyed$: Subject<void> = new Subject();

    formCity: FormGroup
    selectedIndex: number | null = null
    showModal: boolean = false

    get f() { return this.formCity.controls; }

    constructor(
        private formBuilder: FormBuilder,
    ) {

    }

    ngOnInit(): void {
        this.formCity = this.formBuilder.group({
            city: [null, Validators.required],
            description: [null, null],
            subdistrict: [null, Validators.required],
            ward: [null, null],
        })

        this.formCity.get('city').valueChanges
            .pipe(takeUntil(this.destroyed$))
            .subscribe(() => {
                this.formCity.patchValue({
                    subdistrict: null,
                    ward: null,
                })
            })

        this.formCity.get('subdistrict').valueChanges
            .pipe(takeUntil(this.destroyed$))
            .subscribe(() => {
                this.formCity.patchValue({
                    ward: null,
                })
            })
    }

    ngOnDestroy(): void {
        this.destroyed$.next();
        this.destroyed$.complete();
    }

    handleSaveForm(): void {
        this.formCity.markAllAsTouched()

        if (this.formCity.valid) {
            const { city, description, subdistrict, ward } = this.formCity.value
            const finalLocation = ward ? { ...ward, parent: { ...subdistrict, parent: city } } : { ...subdistrict, parent: city }

            if (this.selectedIndex !== null) {
                this.onChange.emit([...this.data].map((it, idx) => {
                    if (idx === this.selectedIndex) {
                        return { description, region: finalLocation }
                    }

                    return it
                }));
            } else {
                const finalData = [
                    ...(this.data ?? []), 
                    { description, region: finalLocation },
                ];

                this.onChange.emit(finalData);
            }

            this.toggleModal(false)
        }
    }

    handleCancelForm(): void {
        this.toggleModal(false)
    }

    toggleModal(show: boolean, isReset = true): void {
        if (isReset) {
            this.selectedIndex = null
            this.formCity.reset({
                city: null,
                description: null,
                subdistrict: null,
                ward: null,
            })
        }

        this.showModal = show;
    }

    deleteAt(index: number): void {
        const tempData = [...this.data]
        tempData.splice(index, 1);

        this.onChange.emit(tempData);
    }

    editAt(index: number): void {
        if (this.data[index]?.region) {
            const { description, region } = this.data[index]
            const { parent, type, ...rest } = region

            if (type === 4) {
                const city = parent?.parent
                const subdistrict = parent?.parent

                this.formCity.setValue({
                    city,
                    description,
                    subdistrict,
                    ward: { ...rest, type, parent }
                })
            } else {
                this.formCity.setValue({
                    description,
                    city: parent,
                    subdistrict: { ...rest, type, parent },
                    ward: null,
                })
            }

            this.selectedIndex = index
            this.toggleModal(true, false)
        }
    }
}