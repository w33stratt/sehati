import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { Tariff } from "@app/core/models/gen/tariff";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { NzFormatEmitEvent, NzTreeNode, NzTreeNodeOptions } from "ng-zorro-antd/tree";

@Component({
    selector: 'app-browse-tariff',
    templateUrl: './browse-tariff.component.html',
    styleUrls: ['./browse-tariff.component.less'],
})
export class BrowseTariffComponent implements OnInit {
    @Input() path: string = '';

    // emitter on selected
    @Output() tariffSelected: EventEmitter<Tariff> = new EventEmitter();

    value?: string;

    nodes: NzTreeNodeOptions[] = [];
    results: Tariff[] = [];

    constructor(
        private tariffService: TariffService,
    ) {
    }

    ngOnInit() {
        this.fetchTariff();
    }

    fetchTariff(node?: NzTreeNode) {
        this.tariffService.getByPath(this.path).subscribe(data => {
            if (node) {
                node.addChildren(data.map(x => {
                    return {
                        title: this.formatLabel(x),
                        key: x.path.toString(),
                        isLeaf: x.nominal != null && (x.nominal != 0 || x.percentage != 0),
                        selectable: x.nominal != null && (x.nominal != 0 || x.percentage != 0),
                    }
                }));

                // append to result
                this.results = this.results.concat(data);

                return;
            }

            this.nodes = data.map(x => {
                return {
                    title: this.formatLabel(x),
                    key: x.id.toString(),
                    selectable: false
                }
            });

            this.results = data;
        });
    }

    onExpandChange(e: NzFormatEmitEvent): void {
        const node = e.node;

        this.path = node.key.toString();

        if (node && node.getChildren().length === 0 && node.isExpanded) {
            this.fetchTariff(node);
        }
    }

    formatLabel(tariff: Tariff) {
        return `${tariff.description} (${tariff.code})`;
    }

    onChange($event: string): void {
        const selectedData = this.results.find(x => x.path === $event);
        if (selectedData) {
            this.tariffSelected.emit(selectedData);
        }
    }
}