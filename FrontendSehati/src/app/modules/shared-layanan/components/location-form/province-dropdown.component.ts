import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from "@angular/core";
import { Region } from "@app/core/models/gen/region";
import { Query } from "@app/core/models/query";
import { RegionService } from "@app/core/services/sehati/region.service";
import { ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
    selector: 'app-location-form-province-dropdown',
    templateUrl: 'province-dropdown.component.html'
})
export class LocationFormProvinceDropdownComponent implements OnInit, OnDestroy, OnChanges {
    @Input() data: Region | null;
    @Input() disabled: boolean = false;
    @Output() onChange: EventEmitter<Region | null> = new EventEmitter();

    destroyed$: Subject<void> = new Subject();
    regionSearch$: ReplaySubject<string> = new ReplaySubject(1);

    regions: Region[] = [];

    constructor(
        private regionService: RegionService,
    ) {

    }

    ngOnChanges(changes: SimpleChanges): void {
        const currentValue = changes.data.currentValue

        if (currentValue?.id) {
            this.regions = [currentValue]
        }
    }

    ngOnInit(): void {
        if (this.data?.name?.length) {
            this.onSearchRegion(this.data.name)
        }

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
                let query: Query = { types: [1], complete: true };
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
        this.onChange.emit(selected)
    }
}