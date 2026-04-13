import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { validateAllFormFields } from '@app/core/helpers/form';
import { SignDocumentDto } from '@app/core/models/gen/signDocumentDto';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-esign-passphrase',
  templateUrl: './esign-passphrase.component.html',
  styleUrls: ['./esign-passphrase.component.less']
})
export class EsignPassphraseComponent implements OnInit, OnDestroy {
  @Input() id: number;
  @Output() sign: EventEmitter<SignDocumentDto> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  isSubmitting: boolean = false;

  signForm: FormGroup;
  showPassphrase: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.signForm = this.createSignForm(this.formBuilder);
    this.signForm.patchValue({ id: this.id });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  createSignForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, [Validators.required]],
      passphrase: [null, [Validators.required]]
    });

    return form;
  } 

  onSign(): void {
    validateAllFormFields(this.signForm);
    if (this.signForm.invalid)
      return;

    let model: SignDocumentDto = this.signForm.value;
    this.isSubmitting = true;
    this.sign.emit(model);    
  }
  
  onCancel(): void {
    this.sign.emit(null);
  }
}