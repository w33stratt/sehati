import { Pipe, PipeTransform } from "@angular/core";
import { DumpingLocationType } from "@app/core/models/gen/dumpingLocationType";

@Pipe({
    name: 'translateKerjaKerukDumpingLocationType',
    pure: true
})
export class TranslateKerjaKerukDumpingLocationTypePipe implements PipeTransform {
    transform(item: DumpingLocationType): string {
        if (!item) {
            return '-'
        }

        switch (item) {
            case DumpingLocationType.Darat:
                return 'Darat'
            case DumpingLocationType.Laut:
                return 'Laut'
            case DumpingLocationType.LautDanDarat:
                return 'Laut dan Darat'
        }
    }
}
