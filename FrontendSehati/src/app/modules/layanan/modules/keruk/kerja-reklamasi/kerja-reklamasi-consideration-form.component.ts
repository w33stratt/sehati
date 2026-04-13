import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { KerjaReklamasiDocument } from '@app/core/models/gen/kerjaReklamasiDocument';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';
import { documentValidator } from '@app/core/validators/document.validator';
import {
  getKerjaReklamasiBeritaAcara,
  getKerjaReklamasiDocumentConfigurations,
} from '@app/modules/layanan/configs/keruk/kerja-reklamasi-document.config';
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
  selector: 'app-kerja-reklamasi-consideration-form',
  templateUrl: './kerja-reklamasi-consideration-form.component.html',
  styleUrls: ['./kerja-reklamasi-consideration-form.component.less'],
})
export class KerjaReklamasiConsiderationFormComponent implements OnInit, OnDestroy {
  @Input() evaluatorForm: KerjaReklamasi;
  @Input() isSubmitting: boolean;
  @Output() considerationSave: EventEmitter<KerjaReklamasi> = new EventEmitter<KerjaReklamasi>();

  destroyed$: Subject<void> = new Subject();
  considerationForm: FormGroup;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getKerjaReklamasiBeritaAcara()],
  };
  constructor(
    private formBuilder: FormBuilder,
    private KerjaReklamasiService: KerjaReklamasiService,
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
          documentValidator<KerjaReklamasiDocumentType>(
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
    this.KerjaReklamasiService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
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

    const { consideration, documentsBeritaAcara, otherTechnicalData, personInCharge } =
      this.considerationForm.value;

    let tmpOtherTechnicalData = JSON.stringify(otherTechnicalData);

    const customPayload: KerjaReklamasi = {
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
      documentsBeritaAcara: getKerjaReklamasiDocumentConfigurations(
        this.KerjaReklamasiService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
    };
  }
}
