import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaKerukDocument } from '@app/core/models/gen/kerjaKerukDocument';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { documentValidator } from '@app/core/validators/document.validator';
import {
  getKerjaKerukDocumentBeritaAcara,
  getKerjaKerukDocumentConfigurations,
} from '@app/modules/layanan/configs/keruk/kerja-keruk-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import {
  documentUpload,
  documentUploadRemove,
} from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Subject } from 'rxjs';

interface IDataDocument {
  documentsBeritaAcara: KerjaKerukDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaKerukDocumentType[];
}
@Component({
  selector: 'app-kerja-keruk-consideration-form',
  templateUrl: './kerja-keruk-consideration-form.component.html',
  styleUrls: ['./kerja-keruk-consideration-form.component.less'],
})
export class KerjaKerukConsiderationFormComponent implements OnInit, OnDestroy {
  @Input() evaluatorForm: KerjaKeruk;
  @Input() isSubmitting: boolean;
  @Output() considerationSave: EventEmitter<KerjaKeruk> = new EventEmitter<KerjaKeruk>();

  destroyed$: Subject<void> = new Subject();
  considerationForm: FormGroup;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getKerjaKerukDocumentBeritaAcara()],
  };
  constructor(
    private formBuilder: FormBuilder,
    private kerjaKerukService: KerjaKerukService,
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
        [documentValidator<KerjaKerukDocumentType>(this.documentConfigTypes.documentsBeritaAcara)],
      ],
      otherTechnicalData: [[], []],
      personInCharge: [null, Validators.required],
    });

    return form;
  }

  fetchDetail(id: any): void {
    this.kerjaKerukService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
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
    config: DocumentUploadConfiguration<KerjaKerukDocumentType>,
    key: string,
  ): void {
    const id = this.evaluatorForm?.id;

    documentUpload<KerjaKerukDocument, KerjaKerukDocumentType>(
      this.considerationForm,
      document,
      config,
      id ?? 0,
      key,
    );
  }

  onDocumentUploadRemove(upload: Upload, key: string): void {
    documentUploadRemove<KerjaKerukDocument>(this.considerationForm, upload, key);
  }

  onSave(): void {
    validateAllFormFields(this.considerationForm);
    if (this.considerationForm.invalid) {
      return;
    }

    const { consideration, documentsBeritaAcara, otherTechnicalData, personInCharge } =
      this.considerationForm.value;

    let tmpOtherTechnicalData = JSON.stringify(otherTechnicalData);

    const customPayload: KerjaKeruk = {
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
      documentsBeritaAcara: getKerjaKerukDocumentConfigurations(
        this.kerjaKerukService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
    };
  }
}
