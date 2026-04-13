import { Component, EventEmitter, Input, NgZone, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { ApprovalStatus } from '@app/core/models/gen/approvalStatus';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { ReplaySubject, Subject } from 'rxjs';
import { ApprovalAction } from './approve-task-configuration';
import { NzModalService } from 'ng-zorro-antd/modal';
import { is } from 'date-fns/locale';

const FALLBACK_TIMEOUT_SECONDS: number = 5;

export interface CustomButtonLabel {
  approve?: string;
  reject?: string;
  revise?: string;
  return?: string;
}

@Component({
  selector: 'app-approve-task',
  templateUrl: './approve-task.component.html',
  styleUrls: ['./approve-task.component.less']
})
export class ApproveTaskComponent implements OnInit, OnDestroy {
  @Input() taskId: string;
  @Input() approvalAction: number;
  @Input() isRejectOnly: boolean = false;
  @Input() customButtonLabel: CustomButtonLabel;
  @Output() approvalSave: EventEmitter<ApproveTaskDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();

  isSubmitting: boolean = false;
  
  approvalForm: FormGroup;
  ApprovalStatus = ApprovalStatus;
  ApprovalAction = ApprovalAction;
  showPassphrase: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private modalService: NzModalService,
    private zone: NgZone
  ) { }

  ngOnInit(): void {
    this.approvalForm = this.createApprovalForm(this.formBuilder);
    this.approvalForm.patchValue({ taskId: this.taskId });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createApprovalForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      taskId: [
        null,
        this.isRejectOnly ? [] : [Validators.required]
      ],
      status: [null, []],
      note: [null, []],
      passphrase: [null, []]
    });

    (this.approvalAction & ApprovalAction.Passphrase) && form.get('passphrase').setValidators([Validators.required]);
    return form;
  }

  onCancel(): void {
    this.approvalSave.emit(null);
  }

  confirmAction(status: ApprovalStatus): void {
    let action: string = '';
    let btnText: string = '';
    switch (status) {
      case ApprovalStatus.Reject:
        action = this.isRejectOnly ? 'membatalkan' : 'menolak';
        btnText = this.isRejectOnly ? 'Batalkan' :'Tolak';
        break;
      case ApprovalStatus.Revise:
        action = 'merevisi ke pemohon';
        btnText = 'Revisi';
        break;
      case ApprovalStatus.Return:
        action = 'mengembalikan ke bagian sebelumnya';
        btnText = 'Kembalikan';
        break;
    }

    this.modalService.confirm({
      nzTitle: 'Konfirmasi Aksi',
      nzContent: `Apakah anda yakin ingin ${action}?`,
      nzOkText: `${btnText}`,
      nzOkDanger: true,
      nzCancelText: this.isRejectOnly ? 'Kembali' : 'Batal',
      nzOnOk: () => this.onSave(status)
    });
  }

  onSave(status: ApprovalStatus): void {
    this.setNegativeValidators(status);

    validateAllFormFields(this.approvalForm);
    if (this.approvalForm.invalid)
      return;

    let model: ApproveTaskDto = this.approvalForm.value;
    model.status = status;

    this.isSubmitting = true;
    this.approvalSave.emit(model);    
  } 

  setNegativeValidators(status: ApprovalStatus): void {
    const noteControl = this.approvalForm.get('note');
    const passphraseControl = this.approvalForm.get('passphrase');
    if (status === ApprovalStatus.Revise || status === ApprovalStatus.Reject || status === ApprovalStatus.Return) {
      noteControl.setValidators([Validators.required]);           
      passphraseControl.clearValidators(); 
    } else {
      noteControl.clearValidators();
    }    
  }
}