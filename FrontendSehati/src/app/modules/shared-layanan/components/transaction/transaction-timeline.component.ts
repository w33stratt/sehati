import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { ILayananTransaction } from "@app/core/models/gen/iLayananTransaction";
import { LayananType } from "@app/core/models/gen/layananType";
import { getLayananTransactionTimelineConfigs, LayananTransactionTimeline } from "./transaction-timeline.config";
import { BaseEntity } from "@app/core/models/gen/baseEntity";

@Component({
  selector: 'app-transaction-timeline',
  styleUrls: ['./transaction-timeline.component.less'],
  templateUrl: './transaction-timeline.component.html'
})
export class TransactionTimelineComponent implements OnInit, OnDestroy {
  @Input() layananType: LayananType;
  @Input() lastTransaction: ILayananTransaction<BaseEntity<number>, number, number>;

  steps: LayananTransactionTimeline[] = [];
  currentStep: number = 0;

  constructor() {    
  }

  ngOnInit(): void {
    this.steps = this.getSteps(this.layananType, this.lastTransaction.status);
    this.currentStep = this.getCurrentStep(this.steps, this.lastTransaction.status);
  }  

  ngOnDestroy(): void {
  }   

  getSteps(layananType: LayananType, lastStatus: number): LayananTransactionTimeline[] {
    let configs = getLayananTransactionTimelineConfigs(layananType);

    switch (lastStatus) {
      case 777:
        configs.push({ statuses: [777], title: 'Ditolak' });
        break;
      case 888:
        configs.push({ statuses: [888], title: 'Revisi' });
        break;
      case 999:
        configs.push({ statuses: [999], title: 'Selesai' });
        break;     
      default:
        configs.push({ statuses: [999], title: 'Selesai' });
        break;
    }

    return configs;
  }

  getCurrentStep(steps: LayananTransactionTimeline[], lastStatus: number): number {
    return (steps.findIndex(e => e.statuses.findIndex(s => s == lastStatus) !== -1) || 0);
  }

  getStepStatus(step: LayananTransactionTimeline, index: number, currentStepIndex: number): string {  
    if (this.lastTransaction.status === 777)
      return 'error';
    else if (this.lastTransaction.status === 888)
      return 'wait';    
    else if (index <= currentStepIndex)
      return 'finish';
    else 
      return 'wait';
  }
}