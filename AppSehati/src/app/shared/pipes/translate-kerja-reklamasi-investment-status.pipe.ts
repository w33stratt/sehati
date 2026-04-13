import { Pipe, PipeTransform } from "@angular/core";
import { InvestmentStatus } from "@app/core/models/gen/investmentStatus";

@Pipe({
    name: 'translateKerjaReklamasiInvestmentStatus',
    pure: true
})
export class TranslateKerjaReklamasiInvestmentStatusPipe implements PipeTransform {
    transform(item: InvestmentStatus): string {
        if (item == null)
            return 'Draft';

        switch (item) {
            case InvestmentStatus.Domestic:
                return 'Penanaman Modal Asing'
            case InvestmentStatus.Foreign:
                return 'Penanaman Modal Dalam Negeri'
        }
    }
}
