import { Pipe, PipeTransform } from "@angular/core";
import { DredgingPortType } from "@app/core/models/gen/dredgingPortType";

@Pipe({
    name: 'translateKerjaKerukPortType',
    pure: true
})
export class TranslateKerjaKerukPortTypePipe implements PipeTransform {
    transform(item: DredgingPortType): string {
        if (!item) {
            return '-'
        }

        switch (item) {
            case DredgingPortType.Tersus:
                return 'TERSUS'
            case DredgingPortType.Tuks:
                return 'TUKS'
            case DredgingPortType.InstansiPemerintah:
                return 'Instansi Pemerintah'
            case DredgingPortType.BadanUsahaPelabuhan:
                return 'Badan Usaha Pelabuhan (BUP)'
            case DredgingPortType.PemegangIzinUsahaPertambangan:
                return 'Pemegang Izin Usaha Pertambangan'
        }
    }
}
