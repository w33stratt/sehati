import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { KerjaReklamasiDocument } from '@app/core/models/gen/kerjaReklamasiDocument';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { documentValidator } from '@app/core/validators/document.validator';
import {
  getPerpanjanganKerjaReklamasiBeritaAcara,
  getPerpanjanganKerjaReklamasiDocumentConfigurations,
} from '@app/modules/layanan/configs/keruk/perpanjangan-kerja-reklamasi-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Subject } from 'rxjs';

interface IDataDocument {
  documentsBeritaAcara: KerjaReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaReklamasiDocumentType[];
}
@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-consideration-form',
  templateUrl: './perpanjangan-kerja-reklamasi-consideration-form.component.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi-consideration-form.component.less'],
})
export class PerpanjanganKerjaReklamasiConsiderationFormComponent implements OnInit, OnDestroy {
  @Input() evaluatorForm: KerjaReklamasi;
  @Input() isSubmitting: boolean;
  @Output() considerationSave: EventEmitter<KerjaReklamasi> = new EventEmitter<KerjaReklamasi>();

  destroyed$: Subject<void> = new Subject();
  considerationForm: FormGroup;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getPerpanjanganKerjaReklamasiBeritaAcara()],
  };

  detailData: KerjaReklamasi;

  constructor(
    private formBuilder: FormBuilder,
    private permitService: PerpanjanganKerjaReklamasiService,
  ) {}

  ngOnInit(): void {
    this.considerationForm = this.createForm(this.formBuilder);

    this.considerationForm.patchValue({
      id: this.evaluatorForm?.id,
    });

    let id = this.evaluatorForm?.id;

    if (id) {
      this.fetchDetail(id);
    } else {
      this.setupdocumentConfigs({
        documentsBeritaAcara: [],
      });
    }
  }

  get f() {
    return this.considerationForm.controls;
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      documentsBeritaAcara: [
        [],
        [
          documentValidator<KerjaReklamasiDocumentType>(
            this.documentConfigTypes.documentsBeritaAcara,
          ),
        ],
      ],
      justificationReasons: [[], [ArrayValidators.minLength(1)]],
      otherTechnicalData: [[], []],
    });

    return form;
  }

  fetchDetail(id: any): void {
    this.permitService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      this.detailData = { ...entity };
      const { documents, justificationReasons, otherTechnicalData, ...rest } = entity;
      const dataDocument = {
        documentsBeritaAcara: [...documents].filter((it) =>
          this.documentConfigTypes.documentsBeritaAcara.includes(it.type),
        ),
      };

      const getOtherTechnicalData = (() => {
        try {
          if (otherTechnicalData) {
            const parsed = JSON.parse(otherTechnicalData);

            if (parsed) {
              return parsed;
            }
          }

          return [];
        } catch (error) {
          return [];
        }
      })();

      this.considerationForm.patchValue({
        ...rest,
        ...dataDocument,
        justificationReasons: justificationReasons || [],
        otherTechnicalData: getOtherTechnicalData,
      });

      this.setupdocumentConfigs(dataDocument);
    });
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<KerjaReklamasiDocumentType>,
    key: string,
  ): void {
    const id = this.evaluatorForm?.id;

    documentUpload<KerjaReklamasiDocument, KerjaReklamasiDocumentType>(
      this.considerationForm,
      document,
      config,
      id ?? 0,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<KerjaReklamasiDocument>(this.considerationForm, upload, key);
  }

  onSave(): void {
    validateAllFormFields(this.considerationForm);
    if (this.considerationForm.invalid) {
      return;
    }

    const { documentsBeritaAcara, justificationReasons, otherTechnicalData } =
      this.considerationForm.value;

    let tmpOtherTechnicalData = JSON.stringify(otherTechnicalData);

    const customPayload: KerjaReklamasi = {
      id: this.evaluatorForm?.id,
      consideration: this.detailData?.consideration,
      documents: [...documentsBeritaAcara],
      justificationReasons: justificationReasons || [],
      otherTechnicalData: tmpOtherTechnicalData,
      personInCharge: this.detailData?.personInCharge,
    };

    this.considerationSave.emit(customPayload);
  }

  onCancel(): void {
    this.considerationSave.emit(null);
  }

  onJustificationReasonsChange(data: string[]): void {
    this.considerationForm.patchValue({ justificationReasons: data });
  }

  setupdocumentConfigs(documentData: IDataDocument): void {
    this.documentConfigs = {
      documentsBeritaAcara: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
    };
  }
}
