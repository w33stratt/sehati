import { Component, Input, OnInit, Query, OnDestroy, OnChanges, SimpleChanges } from "@angular/core";
import { ControlContainer, FormBuilder, FormGroup, FormGroupDirective, Validators } from "@angular/forms";
import { createEblankoPortForm, EBLANKO_FORM_ATTRIBUTES, hasPort } from "../../eblanko-form";
import { EblankoPortType } from "@app/core/models/gen/eblankoPortType";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { DjplPortService } from "@app/core/services/dwh/djplPort";
import { debounceTime, Observable, ReplaySubject, Subject, takeUntil } from "rxjs";
import { DjplPort } from "@app/core/models/gen/djplPort";
import { ActivatedRoute } from "@angular/router";
import { EblankoTask } from "@app/core/models/gen/eblankoTask";
import { EblankoService } from "@app/core/services/sehati/eblanko.service";
import { EblankoPort } from "@app/core/models/gen/eblankoPort";

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-eblanko-port-form',
  templateUrl: './eblanko-port-form.component.html',
  styleUrls: ['./eblanko-port-form.component.less'],
  viewProviders: [{
    provide: ControlContainer,
    useExisting: FormGroupDirective
  }],
})
export class EblankoPortFormComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() eblankoForm: FormGroup;
  EblankoPortType = EblankoPortType;
  formGroupName = EBLANKO_FORM_ATTRIBUTES.port;
  hasPort = hasPort;

  redirectFromTask: EblankoTask;

  portsSearch$: ReplaySubject<string> = new ReplaySubject(1);
  ports: DjplPort[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private permitService: EblankoService,
    private djplPortService: DjplPortService,

  ) {
  }

  ngOnInit(): void {
    this.createForm();

    this.route.queryParams.subscribe((params) => {
      this.redirectFromTask = params.from;
    });

    // listen to eblankoform port changes
    this.eblankoForm.get(this.formGroupName).valueChanges.subscribe((port: EblankoPort) => {
      const { code, name } = this.getPortNameAndCode(port.name);

      // set port name to ports array
      if(port.name){
        this.ports = [{
          name,
          code
        }];
      }
    });

    // // subscribe to category changes
    this.f.category.valueChanges.subscribe((category: EblankoCategory) => {
      this.togglePortForm(category);
    });

    this.setupPortSearch();
  }


  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() {
    return this.eblankoForm.controls;
  }

  createForm(): void {
    this.eblankoForm.setControl(this.formGroupName, createEblankoPortForm(this.formBuilder));
    this.togglePortForm(this.f.category.value);
  }

  togglePortForm(category: EblankoCategory): void {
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
      'type',
      'name',
    ],
      !!(category & this.hasPort)
    );
  }

  onSearchPorts(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portsSearch$.next(keywords);
  }

  setupPortSearch(): void {
    this.portsSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.djplPortService
          .getAllAsync({
            isActive: true,
            name: keywords,
          })
          .subscribe((ports) => {
            this.ports = ports;
          });
      });
  }

  /**
   * e.g: SEGER (GER)
   * return { name: 'SEGER', code: 'GER' }
   */
  getPortNameAndCode(portFullName: string): {
    name: string;
    code: string;
  } {
    if (!portFullName) {
      return {
        name: '',
        code: '',
      };
    }

    // check if contains (, if not return empty
    if (!portFullName.includes('(')) {
      return {
        name: portFullName,
        code: '',
      };
    }
      
    const [name, code] = portFullName.split('(');
    return {
      name: name.trim(),
      code: code.slice(0, -1).trim(),
    };
  }

  constructPortName({ name, code }: DjplPort): string {
    if(!name && !code){
      return '';
    }

    if(!code){
      return name;
    }

    return `${name} (${code})`;
  }
}