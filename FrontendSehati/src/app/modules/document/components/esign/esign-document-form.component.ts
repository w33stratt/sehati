import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { getFormValidationErrors, validateAllFormFields } from '@app/core/helpers/form';
import { Employee } from '@app/core/models/gen/employee';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Upload } from '@app/core/models/gen/upload';
import { UploadType } from '@app/core/models/gen/uploadType';
import { Query } from '@app/core/models/query';
import { AuthService } from '@app/core/services/auth.service';
import { EmployeeService } from '@app/core/services/sehati/employee.service';
import { EsignDocumentService } from '@app/core/services/sehati/esignDocument.service';
import { SharedService } from '@app/core/services/shared.service';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { debounceTime, filter, map, ReplaySubject, Subject, Subscription, takeUntil } from 'rxjs';

@Component({
  selector: 'app-esign-document-form',
  templateUrl: './esign-document-form.component.html',
  styleUrl: './esign-document-form.component.less',
})
export class EsignDocumentFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  senderSearch$: ReplaySubject<string> = new ReplaySubject(1);
  receiverSearch$: ReplaySubject<string> = new ReplaySubject(1);

  documentForm: FormGroup;
  isSubmitting: boolean = false;

  senders: Employee[] = [];
  receivers: Employee[] = [];

  SehatiRole = SehatiRole;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private notification: NzNotificationService,
    private employeeService: EmployeeService,
    private esignDocumentService: EsignDocumentService,
    private sharedService: SharedService,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Form Tanda Tangan Elektronik');
    this.documentForm = this.createDocumentForm(this.formBuilder);

    let documentId = parseInt(this.route.snapshot.params['documentId']);
    documentId &&
      this.esignDocumentService.getAsync(documentId).subscribe((document) => {
        this.senders = [document.sender];
        this.receivers = [document.receiver];
        this.documentForm.patchValue(document);
      });

    this.setupSenderListener();
    this.setupSenderSearch();
    this.setupReceiverSearch();    
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.documentForm.controls;
  }

  createDocumentForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [0, [Validators.required]],
      name: [null, [Validators.required]],
      description: [null, []],
      fkSenderId: [null, [Validators.required]],
      fkReceiverId: [null, [Validators.required]],
      document: [null, []],
      fkDocumentId: [null, [Validators.required]],
    });

    form.get('document').disable();

    return form;
  }

  onSubmit(): void {
    validateAllFormFields(this.documentForm);
    getFormValidationErrors(this.documentForm);
    if (this.documentForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.esignDocumentService.createOrUpdateAsync(this.documentForm.value).subscribe({
      next: (result) => {
        this.notification.success(null, 'Penyimpanan berhasil.');
        this.documentForm.get('id').patchValue(result);
        this.isSubmitting = false;
        this.router.navigateByUrl('/document/esign');
      },
      error: (error) => {
        let message = error.error?.detail || 'Penyimpanan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  onSearchReceiver(keywords: string): void {
    if (keywords.length < 3) return;
    this.receiverSearch$.next(keywords);
  }

  setupReceiverSearch(): void {
    this.receiverSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.fetchReceivers(keywords);
      });
  }

  fetchReceivers(keywords: string = null) {
    let query: Query = {
      page: 1,
      perPage: 10
    };

    if (keywords) 
      query.keywords = keywords;

    this.employeeService.getAllAsync(query).subscribe((employees) => {
      this.receivers = employees.filter((e) => !!e.nip);
    });
  }

  onSearchSender(keywords: string): void {
    if (keywords.length < 3) return;
    this.senderSearch$.next(keywords);
  }

  setupSenderSearch(): void {
    this.senderSearch$
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.fetchSenders(keywords);
      });
  }

  fetchSenders(keywords: string = null) {
    let query: Query = {
      page: 1,
      perPage: 10
    };

    if (keywords) query.keywords = keywords;

    this.employeeService.getAllAsync(query).subscribe((employees) => {
      this.senders = employees.filter((e) => !!e.nip);
    });
  } 

  uploadDocument = (item: NzUploadXHRArgs): Subscription => {
    let formData = new FormData();
    formData.append('type', UploadType.Document.toString());
    formData.append('file', item.file as any);

    return this.esignDocumentService.uploadFileAsync(formData).subscribe({
      next: (result) => {
        this.documentForm.controls.document.patchValue(result);
        this.documentForm.controls.fkDocumentId.patchValue(result.id);
        this.notification.success(null, 'Unggah dokumen berhasil.');
      },
      error: (error) => {
        let message = error.error?.detail || 'Unggah dokumen gagal.';
        this.notification.error(null, message);
      },
    });
  };

  downloadDocument(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.esignDocumentService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  back(): void {
    this.location.back();
  }

  setupSenderListener(): void {
    this.authService
      .getCurrentUser()
      .pipe(
        map((user) => user.nip),
        filter((nip) => !!nip),
        takeUntil(this.destroyed$),
      )
      .subscribe((nip) => {
        this.documentForm.patchValue({ fkSenderId: nip });
      });
  }
}
