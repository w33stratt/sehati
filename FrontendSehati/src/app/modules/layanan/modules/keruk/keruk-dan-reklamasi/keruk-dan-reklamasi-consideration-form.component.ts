import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { KerjaKerukReklamasiDocument } from '@app/core/models/gen/kerjaKerukReklamasiDocument';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { KerjaKerukReklamasiService } from '@app/core/services/sehati/kerjaKerukReklamasi.service';
import { documentValidator } from '@app/core/validators/document.validator';
import {
  getKerukDanReklamasiBeritaAcara,
  getKerukDanReklamasiDocumentConfigurations,
} from '@app/modules/layanan/configs/keruk/keruk-dan-reklamasi.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Subject } from 'rxjs';

interface IDataDocument {
  documentsBeritaAcara: KerjaKerukReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaKerukReklamasiDocumentType[];
}
@Component({
  selector: 'app-keruk-dan-reklamasi-consideration-form',
  templateUrl: './keruk-dan-reklamasi-consideration-form.component.html',
  styleUrls: ['./keruk-dan-reklamasi-consideration-form.component.less'],
})
export class KerukDanReklamasiConsiderationFormComponent implements OnInit, OnDestroy {
  @Input() evaluatorForm: KerjaKerukReklamasi;
  @Input() isSubmitting: boolean;
  @Output() considerationSave: EventEmitter<KerjaKerukReklamasi> =
    new EventEmitter<KerjaKerukReklamasi>();

  destroyed$: Subject<void> = new Subject();
  considerationForm: FormGroup;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getKerukDanReklamasiBeritaAcara()],
  };
  constructor(
    private formBuilder: FormBuilder,
    private kerjaKerukReklamasiService: KerjaKerukReklamasiService,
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

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.considerationForm.controls;
  }

  createForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      consideration: [null, Validators.required],
      documentsBeritaAcara: [
        [],
        [
          documentValidator<KerjaKerukReklamasiDocumentType>(
            this.documentConfigTypes.documentsBeritaAcara,
          ),
        ],
      ],
      otherTechnicalData: [[], []],
      personInCharge: [null, Validators.required],
    });

    return form;
  }

  fetchDetail(id: any): void {
    this.kerjaKerukReklamasiService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
      const { consideration, documents, otherTechnicalData, personInCharge, ...rest } = entity;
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
        consideration: consideration || '',
        otherTechnicalData: getOtherTechnicalData,
        personInCharge: personInCharge || '',
      });

      this.setupdocumentConfigs(dataDocument);
    });
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>,
    key: string,
  ): void {
    const id = this.evaluatorForm?.id;

    documentUpload<KerjaKerukReklamasiDocument, KerjaKerukReklamasiDocumentType>(
      this.considerationForm,
      document,
      config,
      id ?? 0,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<KerjaKerukReklamasiDocument>(this.considerationForm, upload, key);
  }

  onSave(): void {
    validateAllFormFields(this.considerationForm);
    if (this.considerationForm.invalid) {
      return;
    }

    const { consideration, documentsBeritaAcara, otherTechnicalData, personInCharge } =
      this.considerationForm.value;

    let tmpOtherTechnicalData = JSON.stringify(otherTechnicalData);

    const customPayload: KerjaKerukReklamasi = {
      id: this.evaluatorForm?.id,
      consideration,
      documents: [...documentsBeritaAcara],
      otherTechnicalData: tmpOtherTechnicalData,
      personInCharge,
    };

    this.considerationSave.emit(customPayload);
  }

  onCancel(): void {
    this.considerationSave.emit(null);
  }

  setupdocumentConfigs(documentData: IDataDocument): void {
    this.documentConfigs = {
      documentsBeritaAcara: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
    };
  }
}
