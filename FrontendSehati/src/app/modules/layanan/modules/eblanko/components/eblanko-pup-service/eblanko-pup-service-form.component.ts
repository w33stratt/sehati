import { Component, Input, OnInit } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective } from "@angular/forms";
import { createEblankoPupServiceForm, EBLANKO_FORM_ATTRIBUTES, hasPupService } from "../../eblanko-form";
import { debounceTime, ReplaySubject, Subject, takeUntil } from "rxjs";
import { EblankoPupService } from '@app/core/services/sehati/eblankoPup.service';
import { EblankoPup } from "@app/core/models/gen/eblankoPup";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";

const DEBOUNCE_TIME = 300;

@Component({
    selector: 'app-eblanko-pup-service-form',
    templateUrl: './eblanko-pup-service-form.component.html',
    styleUrls: ['./eblanko-pup-service-form.component.less'],
    viewProviders: [{
        provide: ControlContainer,
        useExisting: FormGroupDirective
    }],
})
export class EblankoPupServiceFormComponent implements OnInit {
    destroyed$: Subject<void> = new Subject();

    @Input() eblankoForm: FormGroup;
    formGroupName = EBLANKO_FORM_ATTRIBUTES.pupService;
    hasPupService = hasPupService;

    pupServiceSearch$: ReplaySubject<string> = new ReplaySubject(1);
    pupServices: EblankoPup[] = [];

    constructor(
        private formBuilder: FormBuilder,
        private eblankoPupService: EblankoPupService,

    ) {
    }

    ngOnInit(): void {
        this.createForm();

         // subscribe to category changes
         this.f.category.valueChanges.subscribe((category: EblankoCategory) => {
          this.togglePupForm(category);
        });

        this.setupPupServicesSearch();

        //Get for value Edit
        this.f.pupService.valueChanges.subscribe((value) => {

          if(!this.pupServices.length && value.fkPupId != null){
              this.eblankoPupService.getAsync(value.fkPupId).subscribe((pup: EblankoPup) => {
                    this.pupServices = [pup];
              });
          }
        });
      
    }

    get f() {
        return this.eblankoForm.controls;
    }

    createForm(): void {
        this.eblankoForm.setControl(this.formGroupName, createEblankoPupServiceForm(this.formBuilder));
        this.togglePupForm(this.f.category.value);
    }

    
  onSearchPupServices(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.pupServiceSearch$.next(keywords);
  }

  setupPupServicesSearch(): void {
    this.pupServiceSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.eblankoPupService
          .getAllAsync({
            keywords: keywords
          })
          .subscribe((pupServices) => {

            this.pupServices = pupServices;
          });
      });
  }

  
  togglePupForm(category: EblankoCategory): void {

    let toggleControls = (controls: string[], enable: boolean) => {
      controls.forEach((control) => {
        if (enable) {
          this.f[this.formGroupName].get(control).enable({ emitEvent: false });
        } else {
          this.f[this.formGroupName].get(control).disable({ emitEvent: false });
        }
      });
    };

    toggleControls([
      'fkPupId',
    ],
      !!(category & this.hasPupService)
    );

  }
}