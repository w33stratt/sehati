import { Pipe, PipeTransform } from "@angular/core";
import { BaseEntity } from "@app/core/models/gen/baseEntity";
import { ILayananBilling } from "@app/core/models/gen/iLayananBilling";
import { SimponiBilling } from "@app/core/models/gen/simponiBilling";

@Pipe({
  name: 'getBilling',
  pure: true
})
export class GetBillingPipe implements PipeTransform {
  transform(item: ILayananBilling<BaseEntity<number>, number>[] = [], type: 'unpaid-automatic-billing' | 'last-billing'): SimponiBilling[] {
    let simponiBillings: SimponiBilling[] = item.map(billing => billing.billing);
    if (type === 'unpaid-automatic-billing') {
      simponiBillings = simponiBillings.filter(billing => billing.isManual === false && billing.paidDate === null && billing.jobCancellationDate === null);
    } else if (type === 'last-billing') {
      let sortedSimponiBillings = [...simponiBillings].sort((a, b) => b.id - a.id);
      simponiBillings = [sortedSimponiBillings[0]];
    }

    return simponiBillings;
  }
}