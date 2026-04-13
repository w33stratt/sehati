import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { validateAllFormFields } from "@app/core/helpers/form";

@Component({
  selector: "app-submit-button",
  templateUrl: "./submit-button.component.html",
})
export class SubmitButtonComponent {
  @Input() isSubmitting = false;
  @Output() backClicked = new EventEmitter<void>();
  @Output() submitClicked = new EventEmitter<void>();

  form = new FormGroup({
    diclaimerCheck: new FormControl(false, Validators.requiredTrue)
  })

  constructor() {
  }

  back() {
    this.backClicked.emit();
  }

  submit() {
    validateAllFormFields(this.form);
    if (this.form.invalid) {
      return;
    }

    this.submitClicked.emit();
  }
}