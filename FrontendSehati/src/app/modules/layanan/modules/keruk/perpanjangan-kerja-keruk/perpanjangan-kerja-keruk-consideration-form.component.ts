import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaKerukDocument } from '@app/core/models/gen/kerjaKerukDocument';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import { ArrayValidators } from '@app/core/validators/array.validators';
import { documentValidator } from '@app/core/validators/document.validator';
import {
  getPerpanjanganKerjaKerukDocumentBeritaAcara,
  getPerpanjanganKerjaKerukDocumentConfigurations,
} from '@app/modules/layanan/configs/keruk/perpanjangan-kerja-keruk-document.config';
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
  selector: 'app-perpanjangan-kerja-keruk-consideration-form',
  templateUrl: './perpanjangan-kerja-keruk-consideration-form.component.html',
  styleUrls: ['./perpanjangan-kerja-keruk-consideration-form.component.less'],
})
export class PerpanjanganKerjaKerukConsiderationFormComponent implements OnInit, OnDestroy {
  @Input() evaluatorForm: KerjaKeruk;
  @Input() isSubmitting: boolean;
  @Output() considerationSave: EventEmitter<KerjaKeruk> = new EventEmitter<KerjaKeruk>();

  destroyed$: Subject<void> = new Subject();
  considerationForm: FormGroup;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getPerpanjanganKerjaKerukDocumentBeritaAcara()],
  };

  detailData: KerjaKeruk;

  constructor(
    private formBuilder: FormBuilder,
    private pjKerjaKerukService: PerpanjanganKerjaKerukService,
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
      documentsBeritaAcara: [
        [],
        [documentValidator<KerjaKerukDocumentType>(this.documentConfigTypes.documentsBeritaAcara)],
      ],
      justificationReasons: [[], [ArrayValidators.minLength(1)]],
      otherTechnicalData: [[], []],
    });

    return form;
  }

  fetchDetail(id: any): void {
    this.pjKerjaKerukService.getAsync(id, { queryType: 'full' }).subscribe((entity) => {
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
        justificationReasons: justificationReasons || '',
        otherTechnicalData: getOtherTechnicalData,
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

    const { documentsBeritaAcara, justificationReasons, otherTechnicalData } =
      this.considerationForm.value;

    let tmpOtherTechnicalData = JSON.stringify(otherTechnicalData);

    const customPayload: KerjaKeruk = {
      id: this.evaluatorForm?.id,
      consideration: this.detailData?.consideration,
      documents: [...documentsBeritaAcara],
      justificationReasons,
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
      documentsBeritaAcara: getPerpanjanganKerjaKerukDocumentConfigurations(
        this.pjKerjaKerukService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
    };
  }
}
