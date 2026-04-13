import { Pipe, PipeTransform } from "@angular/core";
import { DredgingPermitType } from "@app/core/models/gen/dredgingPermitType";

@Pipe({
    name: 'translateKerjaKerukPermitType',
    pure: true
})
export class TranslateKerjaKerukPermitTypePipe implements PipeTransform {
    transform(item: DredgingPermitType): string {
        if (!item) {
            return '-'
        }

        switch (item) {
            case DredgingPermitType.IzinKomersial:
                return 'Izin Komersial'
            case DredgingPermitType.IzinOperasional:
                return 'Izin Operasional'
            case DredgingPermitType.IzinPembangunan:
                return 'Izin Pembangunan'
        }
    }
}
