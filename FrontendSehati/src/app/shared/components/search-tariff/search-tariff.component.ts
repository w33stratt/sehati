import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Tariff } from "@app/core/models/gen/tariff";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { debounceTime, ReplaySubject, Subject, takeUntil } from "rxjs";

@Component({
    selector: 'app-search-tariff',
    templateUrl: './search-tariff.component.html',
    styleUrls: ['./search-tariff.component.less'],
})
export class SearchTariffComponent implements OnInit {
    destroyed$: Subject<void> = new Subject();
    isLoading: boolean = false;

    // emitter on selected
    @Output() tariffSelected: EventEmitter<Tariff> = new EventEmitter();

    value?: string;

    tariffSearch$: ReplaySubject<string> = new ReplaySubject(1);
    results: Tariff[] = [];

    form: FormGroup;
    selectedData: Record<string, any>;

    constructor(
        private tariffService: TariffService,
        private formBuilder: FormBuilder,
    ) {
    }

    ngOnInit() {
        this.form = this.createForm(this.formBuilder);
        this.setupSearch();
    }

    onSearchTariff(keywords: string): void {
        if (!keywords || keywords.length < 3) {
            return;
        }

        this.tariffSearch$.next(keywords);
    }

    get f() {
        return this.form.controls;
    }

    createForm(formBuilder: FormBuilder): FormGroup {
        let form = formBuilder.group({
            selectedTariffId: [null, []],
        });

        return form;
    }

    formatLabel(tariff: Tariff) {
        return `${tariff.description} (${tariff.code})`;
    }

    setupSearch(): void {
        this.tariffSearch$
            .pipe(debounceTime(300), takeUntil(this.destroyed$))
            .subscribe((keywords) => {
                if (keywords.length < 3) return;

                this.isLoading = true;
                this.tariffService.getChild({
                    keywords: keywords
                }).subscribe((result) => {
                    this.results = result;
                    this.isLoading = false;
                });
            });

        this.f.selectedTariffId.valueChanges.subscribe((value) => {
            if (!value || !this.results.length) return;

            const selectedTarif = this.results.find(x => x.id == value);

            this.tariffSelected.emit(selectedTarif);
        });
    }
}