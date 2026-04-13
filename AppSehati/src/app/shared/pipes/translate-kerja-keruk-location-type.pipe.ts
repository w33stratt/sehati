import { Pipe, PipeTransform } from "@angular/core";
import { DredgingLocationType } from "@app/core/models/gen/dredgingLocationType";

@Pipe({
    name: 'translateKerjaKerukLocationType',
    pure: true
})
export class TranslateKerjaKerukLocationTypePipe implements PipeTransform {
    transform(item: DredgingLocationType): string {
        if (!item) {
            return '-'
        }

        switch (item) {
            case DredgingLocationType.AlurPelabuhan:
                return 'Alur Masuk Pelabuhan'
            case DredgingLocationType.AlurPelayaran:
                return 'Alur Pelayaran'
            case DredgingLocationType.AreaLainnya:
                return 'Area Lainnya'
            case DredgingLocationType.AreaPertambangan:
                return 'Area Pertambangan'
            case DredgingLocationType.Kolam:
                return 'Kolam Pelabuhan'
        }
    }
}
