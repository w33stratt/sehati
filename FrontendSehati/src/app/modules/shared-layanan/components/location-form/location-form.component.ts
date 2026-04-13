import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { ControlValueAccessor, NgControl } from "@angular/forms";
import { Region } from "@app/core/models/gen/region";
import { Subject } from "rxjs";

export interface ILocationFormRegion {
    description?: string;
    fkEntityId?: number;
    region?: Region;
}

export interface ILocationFormData {
    regions: ILocationFormRegion[]
    province: Region | null
}

@Component({
    selector: 'app-location-form',
    styleUrls: ['./location-form.component.less'],
    templateUrl: './location-form.component.html'
})
export class LocationFormComponent implements OnInit, OnDestroy, ControlValueAccessor {
    @Input() viewOnly: boolean = false;

    data: ILocationFormRegion[] = []
    province: Region | null = null

    destroyed$: Subject<void> = new Subject();

    disabled: boolean = false;
    touched: boolean = false;

    onChange = (_data: ILocationFormRegion[]) => { }
    onTouched = () => { }

    constructor(public ngControl: NgControl) {
        ngControl.valueAccessor = this
    }

    writeValue(value: ILocationFormRegion[]): void {
        if (value?.length) {
            this.data = [...value]
            const { region } = value[0]
            
            if (region.type === 4) {
                this.province = {...region.parent?.parent?.parent}
            } else {
                this.province = {...region.parent?.parent}
            }
        } else {
            this.data = []
        }
    }

    registerOnChange(fn: any): void {
        this.onChange = fn
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn
    }

    setDisabledState?(isDisabled: boolean): void {
        this.disabled = isDisabled
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
        this.destroyed$.next();
        this.destroyed$.complete();
    }

    onChangeProvince(selected: Region | null): void {
        this.markAsTouched()
        this.onChange([])
        this.data = []
        this.province = selected
    }

    onChangeCities(data: ILocationFormRegion[]): void {
        this.markAsTouched()

        this.data = [...data]
        this.onChange(this.data)
    }

    markAsTouched() {
        if (!this.touched) {
            this.onTouched();
            this.touched = true;
        }
    }
}