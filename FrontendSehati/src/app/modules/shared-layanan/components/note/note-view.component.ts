import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { getFormValidationErrors, validateAllFormFields } from "@app/core/helpers/form";
import { ILayananNote } from "@app/core/models/gen/iLayananNote";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Query } from "@app/core/models/query";
import { NzUploadFile } from "ng-zorro-antd/upload";
import { Observable, Subject } from "rxjs";

@Component({
  selector: "app-note-view",
  templateUrl: "./note-view.component.html",
  styleUrls: ["./note-view.component.less"],
})
export class NoteViewComponent implements OnInit, OnDestroy {
  @Input() id: number;
  @Input() getAllFn: (id: number, query: Query) => Observable<ILayananNote<any, any, any>[]>;
  @Input() createFn: (id: number, model: string) => Observable<ILayananNote<any, any, any>>;
  destroyed$: Subject<void> = new Subject();

  query: Query = {
    page: 1,
    perPage: 50,
    sort: '-createdAt'
  };

  SehatiRole = SehatiRole;
  notes: ILayananNote<any, any, any>[] = [];
  form: FormGroup;

  uploads: NzUploadFile[] = [];
  isLoading: boolean = false;
  isSubmitting: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.form = this.createNoteForm(this.formBuilder);
    this.id && this.fetch(this.id, this.query);
  }

  fetch(id: number, query: Query) {
    this.isLoading = true;
    this.getAllFn(id, query)
      .subscribe((notes) => {
        this.notes = notes;
        this.isLoading = false;
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.form.controls; }

  createNoteForm(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      note: [null, [Validators.required]]
    });
  }

  onSubmit(): void {
    validateAllFormFields(this.form);
    if (this.form.invalid) {
      getFormValidationErrors(this.form);
      return;
    }
    
    this.isSubmitting = true;
    this.createFn(this.id, this.form.value)
      .subscribe((entity) => {
        this.isSubmitting = false;
        this.form.reset();
        this.fetch(this.id, this.query);
      });
  }

  handleKeyDown(event: KeyboardEvent): void {
    if (event.keyCode === 13 && !event.shiftKey) {
      event.preventDefault();
      this.onSubmit();
    } else if (event.keyCode === 13 && event.shiftKey) {
      return;
    }
  }

}