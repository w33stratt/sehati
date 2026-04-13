import { Component, Input, OnInit } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { NzDirectionVHType } from 'ng-zorro-antd/core/types';

@Component({
  selector: 'app-progress-tracker-status',
  templateUrl: './progress-tracker-status.component.html',
  styleUrls: ['./progress-tracker-status.component.less'],
})
export class ProgressTrackerStatusComponent implements OnInit {
  @Input() currentStep: number = 1;
  @Input() listStatus: any = {}; 
  @Input() layananType: LayananType;

  steps: { label: string; value: number }[] = [];

  isKSOPDISNAV: boolean = false;
  directionType: NzDirectionVHType = "vertical";

  directoryLabel: { [key: string]: string } = {
    Submitted: 'Mulai',
    AuditDateAssigned: 'Tanggal Audit Ditentukan',
    PresentationUpload: 'Presentasi Terunggah',
    VerifiedByEvaluator: 'Diverifikasi Auditor',
    VerifiedByPortAuthority: 'Diverifikasi KSOP',
    VerifiedByNavigationDistrict: 'Diverifikasi DISNAV',
    VerifiedByKSOPDISNAV: 'Diverifikasi KSOP/DISNAV',
    ApprovedByEvaluator: 'Diverifikasi Evaluator',
    ApprovedByCoordinator: 'Diverifikasi Koordinator',
    ApprovedByKasubdit: 'Diverifikasi Kepala Sub Direktorat',
    ApprovedByDirektur: 'Diverifikasi Direktur',
    ApprovedByKabagHukum: 'Diverifikasi Kabag Hukum',
    ApprovedBySesdit: 'Diverifikasi Sekretaris Direktorat',
    ApprovedByDirjen: 'Disetujui Dirjen',
    BillingGenerated: 'Kode Billing Terbuat',
    InvoiceGenerated: 'Menunggu Pembayaran',
    ReceiptGenerated: 'Lunas',
    EvaluationBillingGenerated: 'Kode Billing Audit Terbuat',
    EvaluationInvoiceGenerated: 'Menunggu Pembayaran Audit',
    EvaluationReceiptGenerated: 'PNBP Pemeriksaan LUNAS',
    ApprovedByPtsa: 'Diverifikasi PTSA',
    EvaluatorAssigned: 'Auditor Ditugaskan',
    ApprovedByKasi: 'Diverifikasi Kasi',
    PermitNumberAssigned: 'Nomor Izin Ditentukan',
    SignedByDirjen: 'Ditandatangani Dirjen',
    RequiringNCToBeUploaded: 'Menunggu NC Diunggah',
    NCUploaded: 'NC Telah Diunggah',
    Rejected: 'Ditolak',
    Revised: 'Direvisi',
    Finished: 'Disetujui'
  };

  excludedLabels = [
    'Ditolak',
    'Direvisi',
    'ReturnedByEvaluator',
    'ReturnedByCoordinator',
    'ReturnedByKasubdit',
    'ReturnedByDirektur',
    'ReturnedByKabagHukum',
    'ReturnedBySesdit',
    'ReturnedByDirjen',
    'ReturnedByKasi',
   ];


  ngOnInit(): void {
    this.initializeKSOPDISNAVStatus();
    this.receiptGeneratedLabel(this.layananType);
    this.populateSteps();
  }

  private receiptGeneratedLabel(layananType: LayananType): void {
    let label = 'Lunas';

    switch (layananType) {
      case LayananType.Siukak:
        label = 'PNBP Lunas';
        break;
    }
    this.directoryLabel.ReceiptGenerated = label;
  }

  private initializeKSOPDISNAVStatus(): void {
   
    const portAuthorityKey = Object.keys(this.listStatus).find(key => this.listStatus[key] === "VerifiedByPortAuthority");
    const navigationDistrictKey = Object.keys(this.listStatus).find(key => this.listStatus[key] === "VerifiedByNavigationDistrict");

    // Check if both statuses exist
    if (portAuthorityKey && navigationDistrictKey) {

      delete this.listStatus[portAuthorityKey]; // Remove VerifiedByPortAuthority
      delete this.listStatus[navigationDistrictKey]; // Remove VerifiedByNavigationDistrict
  
      // Add new entry for VerifiedByKSOPDISNAV with the value of VerifiedByNavigationDistrict
      this.listStatus[navigationDistrictKey] = "VerifiedByKSOPDISNAV";

      this.isKSOPDISNAV = true;
    }else {
      // If VerifiedByKSOPDISNAV already exists, ensure isKSOPDISNAV is true
      this.isKSOPDISNAV = Object.values(this.listStatus).includes("VerifiedByKSOPDISNAV");
    }

  }

  private populateSteps(): void{
    this.steps = Object.entries(this.listStatus)
      .filter(([key]) => !isNaN(Number(key))) 
      .map(([key, value]) => {

        const customLabel = value == "Finished" && (this.isKSOPDISNAV || this.listStatus['VerifiedByPortAuthority']) ? "Disetujui KSOP" : this.directoryLabel[value as string] || (value as string);

        return {
          label: customLabel,
          value: Number(key),
        };
      })
      .filter(step => step !== null && !this.excludedLabels.includes(step.label)) // Exclude steps based on list
      .sort((a, b) => a.value - b.value);

    this.handleCustomSteps();
  }

  private handleCustomSteps():void {

      //Add new label for progress steps 'Selesai' = 1000
      this.steps.push({ label: 'Selesai', value: 1000 });  

      //Check if any 'Menunggu Pembayaran'
      if (this.steps.some(step => step.label === 'Menunggu Pembayaran')) {
        this.steps = this.steps.filter(step => step.label !== 'Disetujui');
      }

      //Check if not exist 'Disetujui Dirjen'
      if (!this.steps.some(step => step.label === 'Disetujui Dirjen')) {
        this.steps = this.steps.filter(step => step.label !== 'Disetujui');

        // Replace "Verifikasi Direktur" with "Disetujui Direktur"
        this.steps = this.steps.map(step => 
            step.label === 'Diverifikasi Direktur' ? { ...step, label: 'Disetujui Direktur' } : step
        );
      }

      //Check if any 'Presentasi Terunggah' - [RSO]
      if (this.steps.some(step => step.label === 'Presentasi Terunggah')) {
        this.steps = this.steps.map(step => 
            step.label === 'Tanggal Audit Ditentukan' ? { ...step, label: 'Tanggal Presentasi Ditentukan' } : step
        );
      }

      //Check if any 'Disetujui KSOP' & 'Disetujui Dirjen' - [Garis Pantai]
      if (this.steps.some(step => step.label === 'Disetujui KSOP') && this.steps.some(step => step.label === 'Disetujui Dirjen')) {
        this.steps = this.steps.filter(step => step.label !== 'Disetujui KSOP');
      }

      //Check if finised to Selesai = 1000
      this.currentStep = this.currentStep === 999 ? 1000 : this.currentStep;
  }

  getStepStatus(stepLabel: string, stepValue: number): string {
      if (stepLabel == 'Diverifikasi KSOP/DISNAV' && (this.currentStep == 30 || this.currentStep == 40)) return 'finish';
      if (this.currentStep == 888) return 'wait';
      if (this.currentStep == 777) return 'error';
      return stepValue === this.currentStep ? 'finish' : stepValue < this.currentStep ? 'finish' : 'wait';
  }

}
