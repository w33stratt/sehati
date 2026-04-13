import { Component, Input, OnInit, ViewContainerRef, ViewEncapsulation } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { Upload } from '@app/core/models/gen/upload';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import {
  DockInfoConfig,
  getDockInfoDict,
} from '@app/modules/shared-layanan/components/dock/dock-info-config';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { Eblanko } from '@app/core/models/gen/eblanko';
import { EblankoDocumentType } from '@app/core/models/gen/eblankoDocumentType';
import { EblankoStatus } from '@app/core/models/gen/eblankoStatus';
import { EblankoTransaction } from '@app/core/models/gen/eblankoTransaction';
import { EblankoService } from '@app/core/services/sehati/eblanko.service';
import { getEblankoConfigurations } from '@app/modules/layanan/configs/eblanko/eblanko.config';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { createEblankoForm, EBLANKO_FORM_ATTRIBUTES, populateCargoServiceInfos, hasCargoService, populateVesselServiceInfos, hasPort, hasCargoServiceInfo, hasVesselServiceInfo, hasSbnpServiceInfo, populateSbnpServiceInfos, hasVessel, hasEquipmentServiceInfo, populateEquipmentServiceInfos, populatePortOtherServiceInfos, hasPortOtherServiceInfo, hasConcessionServiceInfo, populateConcessionServiceInfos, hasConcessionService, populateVesselTrafficServiceInfos, hasVesselTrafficServiceInfo, hasPupServiceInfo, populatePupServiceInfos, hasBerthingContributionService, hasBerthingContributionServiceInfo, populateBerthingContributionServiceInfos, hasMasterCableService, hasGlobalService, hasGlobalServiceInfo, populateGlobalServiceInfos, hasStevedoringService, hasStevedoringServiceInfo, populateStevedoringServiceInfos, hasWaterwayUsageServiceInfo, populateWaterwayUsageServiceInfos } from '../../eblanko-form';
import { EblankoCompanyType } from '@app/core/models/gen/eblankoCompanyType';

@Component({
  selector: 'app-eblanko-view',
  templateUrl: './eblanko-view.component.html',
  styleUrls: ['./eblanko-view.component.less'],
  encapsulation: ViewEncapsulation.None,
})
export class EblankoViewComponent implements OnInit {
  @Input() permitId: number;

  isLoading: boolean = false;
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();

  permit: Eblanko;
  documents: Partial<DocumentUploadConfiguration<EblankoDocumentType>>[] = [];
  layananOss: ILayananOss;
  commonDocuments: number[] = [
    EblankoDocumentType.DokumenPendukung,
  ];

  EblankoDocumentType = EblankoDocumentType;
  EblankoStatus = EblankoStatus;
  EblankoCompanyType= EblankoCompanyType;

  transactions: EblankoTransaction[] = [];

  eblankoForm: FormGroup;
  hasVessel = hasVessel;
  hasCargoService = hasCargoService;
  hasPort = hasPort;
  hasCargoServiceInfo = hasCargoServiceInfo;
  hasVesselServiceInfo = hasVesselServiceInfo;
  hasSbnpServiceInfo = hasSbnpServiceInfo;
  hasEquipmentServiceInfo = hasEquipmentServiceInfo;
  hasPortOtherServiceInfo = hasPortOtherServiceInfo;
  hasConcessionServiceInfo = hasConcessionServiceInfo;
  hasConcessionService = hasConcessionService;
  hasVesselTrafficServiceInfo = hasVesselTrafficServiceInfo;
  hasPupServiceInfo = hasPupServiceInfo;
  hasBerthingContributionService = hasBerthingContributionService;
  hasBerthingContributionServiceInfo = hasBerthingContributionServiceInfo;
  hasMasterCableService = hasMasterCableService;
  hasGlobalService = hasGlobalService;
  hasGlobalServiceInfo = hasGlobalServiceInfo;
  hasStevedoringService = hasStevedoringService;
  hasStevedoringServiceInfo = hasStevedoringServiceInfo;
  hasWaterwayUsageServiceInfo = hasWaterwayUsageServiceInfo;

  constructor(
    private notification: NzNotificationService,
    private eblankoService: EblankoService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.eblankoForm = createEblankoForm(this.formBuilder);
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.eblankoService.getAsync(id, {
      queryType: 'view',
      category: this.permit?.category,
    });

    this.isLoading = true;
    fetchEntity$.subscribe({
      next: (entity) => {
        this.isLoading = false;
        this.permit = entity;
        this.documents = getEblankoConfigurations(
          this.eblankoService,
          entity.documents,
          this.commonDocuments
        );

        this.eblankoForm.patchValue(entity);

        if (entity.cargoServiceInfos?.length) {
          populateCargoServiceInfos(this.eblankoForm, entity.cargoServiceInfos);
        }

        if (entity.vesselServiceInfos?.length) {
          populateVesselServiceInfos(this.eblankoForm, entity.vesselServiceInfos);
        }

        if (entity.sbnpServiceInfos?.length) {
          populateSbnpServiceInfos(this.eblankoForm, entity.sbnpServiceInfos);
        }

        if (entity.equipmentServiceInfos?.length) {
          populateEquipmentServiceInfos(this.eblankoForm, entity.equipmentServiceInfos);
        }

        if (entity.portOtherServiceInfos?.length) {
          populatePortOtherServiceInfos(this.eblankoForm, entity.portOtherServiceInfos);
        }

        if (entity.concessionServiceInfos?.length) {
          populateConcessionServiceInfos(this.eblankoForm, entity.concessionServiceInfos);
        }

        if (entity.vesselTrafficServiceInfos?.length) {
          populateVesselTrafficServiceInfos(this.eblankoForm, entity.vesselTrafficServiceInfos);
        }

        if (entity.pupServiceInfos?.length) {
          populatePupServiceInfos(this.eblankoForm, entity.pupServiceInfos);
        }

        if (entity.berthingContributionServiceInfos?.length) {
          populateBerthingContributionServiceInfos(this.eblankoForm, entity.berthingContributionServiceInfos);
        }

        if (entity.globalServiceInfos?.length) {
          populateGlobalServiceInfos(this.eblankoForm, entity.globalServiceInfos);
        }

        if (entity.stevedoringServiceInfos?.length) {
          populateStevedoringServiceInfos(this.eblankoForm, entity.stevedoringServiceInfos);
        }

        if (entity.waterwayUsageServiceInfos?.length) {
          populateWaterwayUsageServiceInfos(this.eblankoForm, entity.waterwayUsageServiceInfos);
        }

        // make add eblanko form read only
        this.eblankoForm.disable();
      },
      error: (error) => {
        this.isLoading = false;
        this.notification.error(
          null,
          error.error?.detail || 'Gagal mengambil data.'
        );
      },
    });
  }

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.documents[0].downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload): void {
    let modal = this.modalService.create<DocumentPreviewComponent>({
      nzTitle: 'Lihat Dokumen',
      nzContent: DocumentPreviewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
      nzStyle: { top: '20px' },
    });

    let instance = modal.getContentComponent();
    instance.isLoading = true;
    instance.download$ = this.documents[0].downloadFn(
      upload.url.split('/')[0],
      upload.url.split('/')[1],
      null
    );
    instance.download$.subscribe({
      next: (data) => {
        instance.blob = data;
        instance.isLoading = false;
      },
      error: () => {
        instance.isLoading = false;
      },
    });
  }
}
