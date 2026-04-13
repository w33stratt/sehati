import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { Region } from "@app/core/models/gen/region";
import { Query } from "@app/core/models/query";
import { RegionService } from "@app/core/services/sehati/region.service";
import { ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
    selector: 'app-location-form-ward-dropdown',
    templateUrl: './ward-dropdown.component.html',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: LocationFormWardDropdownComponent,
            multi: true
        }
    ]
})
export class LocationFormWardDropdownComponent implements OnInit, OnDestroy, ControlValueAccessor {
    @Input() subdistrictId?: any;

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
                let query: Query = { types: [4], complete: true, ...(this.subdistrictId && { parentId: this.subdistrictId }) };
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