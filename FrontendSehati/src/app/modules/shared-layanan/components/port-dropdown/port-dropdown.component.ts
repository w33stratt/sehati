import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { Region } from "@app/core/models/gen/region";
import { Query } from "@app/core/models/query";
import { PortService } from "@app/core/services/sehati/port.service";
import { ReplaySubject, Subject, debounceTime, takeUntil } from "rxjs";

@Component({
    selector: 'app-port-dropdown',
    templateUrl: './port-dropdown.component.html',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: PortDropdownComponent,
            multi: true
        }
    ]
})
export class PortDropdownComponent implements OnInit, OnDestroy, ControlValueAccessor {
    @Input() placeholder?: string;

    destroyed$: Subject<void> = new Subject();
    portSearch$: ReplaySubject<string> = new ReplaySubject(1);

    ports: Region[] = [];

    disabled: boolean = false
    data: Region | null = null

    onChange = (_data: Region | null) => { }
    onTouched = () => { }

    constructor(
        private portService: PortService,
    ) {
    }

    writeValue(obj: Region | null): void {
        this.data = obj

        if (obj) {
            this.ports = [obj]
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
        this.setupPortSearch();
    }

    ngOnDestroy(): void {
        this.destroyed$.next();
        this.destroyed$.complete();
    }

    setupPortSearch(): void {
        this.portSearch$
            .pipe(debounceTime(300), takeUntil(this.destroyed$))
            .subscribe(keywords => {
                let query: Query = { complete: true, isActive: true, };
                if (keywords)
                    query.keywords = keywords;

                this.portService
                    .getAllAsync(query)
                    .subscribe(ports => {
                        this.ports = ports;
                    });
            });
    }

    onSearchPort(keywords: string): void {
        this.portSearch$.next(keywords);
    }

    onModelChange(selected: Region | null) {
        this.onChange(selected)
        this.onTouched()
    }
}