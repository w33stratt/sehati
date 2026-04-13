import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { Region } from "@app/core/models/gen/region";
import { Query } from "@app/core/models/query";
import { RegionService } from "@app/core/services/sehati/region.service";
import { ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
    selector: 'app-location-form-city-dropdown',
    templateUrl: './city-dropdown.component.html',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: LocationFormCityDropdownComponent,
            multi: true
        }
    ]
})
export class LocationFormCityDropdownComponent implements OnInit, OnDestroy, ControlValueAccessor {
    @Input() provinceId?: any;

    destroyed$: Subject<void> = new Subject();
    regionSearch$: ReplaySubject<string> = new ReplaySubject(1);

    regions: Region[] = [];

    disabled: boolean = false
    data: Region | null = null

    onChange = (_data: Region | null) => { }
    onTouched = () => { }

    constructor(
        private regionService: RegionService,
    ) {
    }

    writeValue(obj: Region | null): void {
        this.data = obj

        if (obj) {
            this.regions = [obj]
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
        this.setupRegionSearch();
    }

    ngOnDestroy(): void {
        this.destroyed$.next();
        this.destroyed$.complete();
    }

    setupRegionSearch(): void {
        this.regionSearch$
            .pipe(debounceTime(300), takeUntil(this.destroyed$))
            .subscribe(keywords => {
                let query: Query = { types: [2], complete: true, ...(this.provinceId && { parentId: this.provinceId }) };
                if (keywords)
                    query.keywords = keywords;

                this.regionService
                    .getAllAsync(query)
                    .subscribe(regions => {
                        this.regions = regions;
                    });
            });
    }

    onSearchRegion(keywords: string): void {
        this.regionSearch$.next(keywords);
    }

    onModelChange(selected: Region | null) {
        this.onChange(selected)
        this.onTouched()
    }
}