import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Query } from '@app/core/models/query';
import { NzIconService } from 'ng-zorro-antd/icon';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { alkiIcon, disnavIcon, lifeBuoyIcon, mapIcon, portIcon, tersusIcon, tuksIcon, portSearchIcon, sbnpIcon, uptIcon, vesselFilterIcon, vesselIcon, vesselMenuIcon } from '../../configs/dashboard-icon.config';
import { MapDashboardType } from '../../configs/dashboard.config';
import { disnavTypes } from '../../configs/disnav.config';
import { portConfigs } from '../../configs/port.config';
import { sbnpConfigs } from '../../configs/sbnp.config';
import { tileLayerOptions } from '../../configs/tile-server.config';
import { uptConfigs } from '../../configs/upt.config';
import { vesselConfigs } from '../../configs/vessel.config';
import { tersusConfigs } from '../../configs/tersus.config';
import { tuksConfigs } from '../../configs/tuks.config';

@Component({
  selector: 'app-map-dashboard-filter',
  templateUrl: './map-dashboard-filter.component.html',
  styleUrls: ['./map-dashboard-filter.component.less']
})
export class MapDashboardFilterComponent implements OnInit, OnDestroy, OnChanges {
  @Input() filter: Query;
  @Output() filterChange: EventEmitter<any> = new EventEmitter();
  @Output() resetPosition: EventEmitter<void> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  isCollapsed = true;

  tileLayerOptions = tileLayerOptions;

  djplVesselConfigs = vesselConfigs;
  djplPortConfigs = portConfigs;
  djplUptConfigs = uptConfigs;
  djplSbnpConfigs = sbnpConfigs;
  djplDisnavTypes = disnavTypes;
  djplTersusConfigs = tersusConfigs;
  djplTuksConfigs = tuksConfigs;

  filterForm: FormGroup;
  MapDashboardType = MapDashboardType;

  constructor(
    private formBuilder: FormBuilder,
    private iconService: NzIconService,
  ) {
    this.filterForm = this.createFilterForm(this.formBuilder);
    this.initVesselConfigsForm();
    this.initPortConfigsForm();
    this.initTersusConfigsForm();
    this.initTuksConfigsForm();
    this.initUptConfigsForm();
    this.initSbnpConfigsForm();    
    // this.initDisnavTypesForm();

    this.iconService.addIconLiteral('ng-zorro:map', mapIcon);
    this.iconService.addIconLiteral('ng-zorro:vessel', vesselIcon);
    this.iconService.addIconLiteral('ng-zorro:vesselFilter', vesselFilterIcon);
    this.iconService.addIconLiteral('ng-zorro:vesselMenu', vesselMenuIcon);
    this.iconService.addIconLiteral('ng-zorro:port', portIcon);
    this.iconService.addIconLiteral('ng-zorro:tersus', tersusIcon);
    this.iconService.addIconLiteral('ng-zorro:tuks', tuksIcon);
    this.iconService.addIconLiteral('ng-zorro:lifeBuoy', lifeBuoyIcon);
    this.iconService.addIconLiteral('ng-zorro:sbnp', sbnpIcon);
    this.iconService.addIconLiteral('ng-zorro:upt', uptIcon);
    this.iconService.addIconLiteral('ng-zorro:disnav', disnavIcon);
    this.iconService.addIconLiteral('ng-zorro:alki', alkiIcon);
    this.iconService.addIconLiteral('ng-zorro:portSearch', portSearchIcon);
    this.iconService.addIconLiteral('ng-zorro:tersusSearch', tersusIcon);
    this.iconService.addIconLiteral('ng-zorro:tuksSearch', tuksIcon);
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get f() { return this.filterForm.controls; }
  get vesselConfigFormArray() { return this.filterForm.controls['vesselConfigs'] as FormArray<FormGroup>; }
  get portConfigFormArray() { return this.filterForm.controls['portConfigs'] as FormArray<FormGroup>; }
  get tersusConfigFormArray() { return this.filterForm.controls['tersusConfigs'] as FormArray<FormGroup>; }
  get tuksConfigFormArray() { return this.filterForm.controls['tuksConfigs'] as FormArray<FormGroup>; }
  get uptConfigFormArray() { return this.filterForm.controls['uptConfigs'] as FormArray<FormGroup>; }
  get sbnpConfigFormArray() { return this.filterForm.controls['sbnpConfigs'] as FormArray<FormGroup>; }   
  // get disnavTypeFormArray() { return this.filterForm.controls['disnavTypes'] as FormArray<FormGroup>; }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filter'] && changes['filter'].currentValue) {
      let filter = { ...changes['filter'].currentValue };

      let filterFormValue = this.filterForm.value;

      let showAll = filter.showAll;

      if (showAll !== undefined) {
        filterFormValue.showAll = showAll;
      }

      if (filter.mapType !== undefined)
        filterFormValue.mapType = parseInt(filter.mapType);

      if (filter.subtypeNames !== undefined) {
        filterFormValue.vesselConfigs.forEach((vesselConfig, index) => {
          if (filter.subtypeNames.includes(vesselConfig.name)) {
            vesselConfig.checked = true;
          }
        });
      }

      if (filter.uptCategories !== undefined) {
        filterFormValue.uptConfigs.forEach((uptConfig, index) => {
          if (filter.uptCategories.includes(uptConfig.category)) {
            uptConfig.checked = true;
          }
        });
      }

      if (filter.sbnpTypes !== undefined) {
        filterFormValue.sbnpConfigs.forEach((sbnpConfig, index) => {
          if (filter.sbnpTypes.includes(sbnpConfig.type)) {
            sbnpConfig.checked = true;
          }
        });
      }

      this.filterForm.patchValue(filterFormValue, { emitEvent: false });
    }
  }

  createFilterForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      mapType: [1, []],
      showAll: [(MapDashboardType.Port | MapDashboardType.Vessel), []],
      vesselConfigs: formBuilder.array([]),
      portConfigs: formBuilder.array([]),
      tersusConfigs: formBuilder.array([]),
      tuksConfigs: formBuilder.array([]),
      uptConfigs: formBuilder.array([]),
      sbnpConfigs: formBuilder.array([]),      
      // disnavTypes: formBuilder.array([]),
    });

    form.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroyed$))
      .subscribe(filter => {
        let showAllVessels = (filter.showAll & MapDashboardType.Vessel) !== 0;
        let showAllPorts = (filter.showAll & MapDashboardType.Port) !== 0;
        let showAllTersuses = (filter.showAll & MapDashboardType.Tersus) !== 0;
        let showAllTukses = (filter.showAll & MapDashboardType.Tuks) !== 0;
        let showAllUpts = (filter.showAll & MapDashboardType.Upt) !== 0;
        let showAllSbnps = (filter.showAll & MapDashboardType.Sbnp) !== 0;

        if (showAllVessels) {
          filter.vesselConfigs.forEach(vesselConfig => vesselConfig['checked'] = false);
        }

        if (showAllPorts) {
          filter.portConfigs.forEach(portConfig => portConfig['checked'] = false);
        }

        if (showAllTersuses) {
          filter.tersusConfigs.forEach(tersusConfig => tersusConfig['checked'] = false);
        }

        if (showAllTukses) {
          filter.tuksConfigs.forEach(tuksConfig => tuksConfig['checked'] = false);
        }

        if (showAllUpts) {
          filter.uptConfigs.forEach(uptConfig => uptConfig['checked'] = false);
        }

        if (showAllSbnps) {
          filter.sbnpConfigs.forEach(sbnpConfig => sbnpConfig['checked'] = false);
        }

        // if (filter.showAllDisnavs) {
        //   filter.disnavTypes.forEach(disnavType => disnavType['checked'] = false);
        // }

        this.filterChange.emit(filter);
        form.patchValue(filter, { emitEvent: false });
      });

    return form;
  }

  createVesselConfigForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      name: [null, []],
      categoryName: [null, []],
      categoryCode: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        let showAll = this.f.showAll.value;
        checked && this.f.showAll.setValue((showAll & ~MapDashboardType.Vessel), { emitEvent: false });
      })

    return form;
  }

  createPortConfigForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      type: [null, []],
      label: [null, []],
      color: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        let showAll = this.f.showAll.value;
        checked && this.f.showAll.setValue((showAll & ~MapDashboardType.Port), { emitEvent: false });
      })

    return form;
  }

  createTersusConfigForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      type: [null, []],
      label: [null, []],
      color: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        let showAll = this.f.showAll.value;
        checked && this.f.showAll.setValue((showAll & ~MapDashboardType.Tersus), { emitEvent: false });
      })

    return form;
  }

  createTuksConfigForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      type: [null, []],
      label: [null, []],
      color: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        let showAll = this.f.showAll.value;
        checked && this.f.showAll.setValue((showAll & ~MapDashboardType.Tuks), { emitEvent: false });
      })

    return form;
  }

  createUptConfigForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      category: [null, []],
      label: [null, []],
      color: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        let showAll = this.f.showAll.value;
        checked && this.f.showAll.setValue((showAll & ~MapDashboardType.Upt), { emitEvent: false });
      })

    return form;
  }

  createSbnpConfigForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      type: [null, []],
      label: [null, []],
      color: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        let showAll = this.f.showAll.value;
        checked && this.f.showAll.setValue((showAll & ~MapDashboardType.Sbnp), { emitEvent: false });
      })

    return form;
  }

  createDisnavTypeForm(formBuilder: FormBuilder): FormGroup {
    let form = formBuilder.group({
      id: [null, []],
      type: [null, []],
      label: [null, []],
      color: [null, []],
      checked: [false, []]
    });

    form.get('checked').valueChanges
      .pipe(takeUntil(this.destroyed$))
      .subscribe(checked => {
        checked && this.f.showDisnav.setValue(false, { emitEvent: false });
      })

    return form;
  } 

  initVesselConfigsForm(): void {
    this.djplVesselConfigs.forEach((_, index) => {
      let vesselTypeForm = this.createVesselConfigForm(this.formBuilder);
      vesselTypeForm.patchValue(this.djplVesselConfigs[index], { emitEvent: false });
      this.vesselConfigFormArray.push(vesselTypeForm, { emitEvent: false });
    });
  }

  initPortConfigsForm(): void {
    this.djplPortConfigs.forEach((_, index) => {
      let portTypeForm = this.createPortConfigForm(this.formBuilder);
      portTypeForm.patchValue(this.djplPortConfigs[index], { emitEvent: false });
      this.portConfigFormArray.push(portTypeForm, { emitEvent: false });
    });
  }

  initTersusConfigsForm(): void {
    this.djplTersusConfigs.forEach((_, index) => {
      let tersusTypeForm = this.createTersusConfigForm(this.formBuilder);
      tersusTypeForm.patchValue(this.djplTersusConfigs[index], { emitEvent: false });
      this.tersusConfigFormArray.push(tersusTypeForm, { emitEvent: false });
    });
  }

  initTuksConfigsForm(): void {
    this.djplTuksConfigs.forEach((_, index) => {
      let tuksTypeForm = this.createTuksConfigForm(this.formBuilder);
      tuksTypeForm.patchValue(this.djplTuksConfigs[index], { emitEvent: false });
      this.tuksConfigFormArray.push(tuksTypeForm, { emitEvent: false });
    });
  }

  initUptConfigsForm(): void {
    this.djplUptConfigs.forEach((_, index) => {
      let formArray = this.createUptConfigForm(this.formBuilder);
      formArray.patchValue(this.djplUptConfigs[index], { emitEvent: false });
      this.uptConfigFormArray.push(formArray, { emitEvent: false });
    });
  }

  initSbnpConfigsForm(): void {
    this.djplSbnpConfigs.forEach((_, index) => {
      let sbnpConfigForm = this.createSbnpConfigForm(this.formBuilder);
      sbnpConfigForm.patchValue(this.djplSbnpConfigs[index], { emitEvent: false });
      this.sbnpConfigFormArray.push(sbnpConfigForm, { emitEvent: false });
    });
  } 

  // initDisnavTypesForm(): void {
  //   this.djplDisnavTypes.forEach((_, index) => {
  //     let disnavTypeFormArray = this.createDisnavTypeForm(this.formBuilder);
  //     disnavTypeFormArray.patchValue(this.djplDisnavTypes[index], { emitEvent: false });
  //     this.disnavTypeFormArray.push(disnavTypeFormArray, { emitEvent: false });
  //   });
  // }

  onShowAllChecked(checked: boolean, type: MapDashboardType): void {
    let showAll = this.f.showAll.value;
    checked && this.f.showAll.setValue((showAll | type));
    !checked && this.f.showAll.setValue((showAll & ~type));
  }

  resetMapPosition(): void {
    this.resetPosition.emit();
  }
}
