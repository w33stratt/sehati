import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewContainerRef } from "@angular/core";
import { RsoDocument } from "@app/core/models/gen/rsoDocument";
import { RsoDocumentType } from "@app/core/models/gen/rsoDocumentType";
import { RsoExpert } from "@app/core/models/gen/rsoExpert";
import { RsoService } from "@app/core/services/sehati/rso.service";
import { getRsoExpertConfigurations } from "@app/modules/layanan/configs/rso/rso.config";
import { DocumentPreviewComponent } from "@app/shared/components/document-preview/document-preview.component";
import { saveAs } from 'file-saver';
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";

@Component({
  selector: 'app-rso-expert-list',
  templateUrl: './rso-expert-list.component.html',
  styleUrls: ['./rso-expert-list.component.less']
})
export class RsoExpertListComponent implements OnChanges {
  @Input() experts: RsoExpert[];
  @Input() showAction: boolean = true;
  @Input() title: string;
  @Input() readonly: boolean = false;
  @Output() expertChange: EventEmitter<RsoExpert[]> = new EventEmitter();

  documentMap: Map<number, Map<RsoDocumentType, RsoDocument>> = new Map();

  selectedExpert: RsoExpert;
  selectedExpertIndex: number;
  isModalVisible: boolean = false;

  RsoDocumentType = RsoDocumentType;

  constructor(
    private permitService: RsoService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private notification: NzNotificationService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.experts) {
      this.setDocumentMap(this.experts);
    }
  }

  add(): void {
    this.selectedExpert = null;
    this.selectedExpertIndex = -1;
    this.showModal();
  }

  editAt(index: number): void {
    this.selectedExpert = this.experts[index];
    this.selectedExpertIndex = index;
    this.showModal();
  }

  deleteAt(index: number): void {
    this.experts.splice(index, 1);
    this.expertChange.emit([...this.experts]);
  }

  onExpertSave(expert: RsoExpert): void {
    if (!expert) {
      this.closeModal();
      return;
    }

    if (this.selectedExpertIndex > -1) {
      this.experts[this.selectedExpertIndex] = expert;
    } else {
      this.experts.push(expert);
    }

    this.expertChange.emit([...this.experts]);
    this.closeModal();
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  closeModal(): void {
    this.isModalVisible = false;
  }

  setDocumentMap(entities: RsoExpert[]): void {
    let documentTypes = [
      RsoDocumentType.KtpTenagaAhli,
      RsoDocumentType.SuratPernyataanTenagaAhli,
      RsoDocumentType.SertifikatTenagaAhli,
      RsoDocumentType.JaminanSosialTenagaAhli,
    ];

    entities.forEach((entity) => {
      let map = new Map<RsoDocumentType, RsoDocument>();
      let documents = entity.documents;
      documentTypes.forEach((type) => {
        let document = documents
          .filter((e) => e.type === type)
          .sort((a, b) => b.id - a.id)[0];
        document && map.set(type, document);
      });

      this.documentMap.set(entity.id, map);
    });
  }

  downloadFile(document: RsoDocument): void {
    if (!document) return;

    let urlParts = document.upload.url.split('/');
    this.permitService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, document.upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(document: RsoDocument): void {
    const modal = this.modalService.create<DocumentPreviewComponent>({
      nzTitle: 'Lihat Dokumen',
      nzContent: DocumentPreviewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
      nzStyle: { top: '20px' },
    });

    const documentConfig = getRsoExpertConfigurations(this.permitService, [document], [document.type]);
    const upload = document.upload;

    const instance = modal.getContentComponent();
    instance.isLoading = true;
    instance.download$ = documentConfig[0].downloadFn(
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