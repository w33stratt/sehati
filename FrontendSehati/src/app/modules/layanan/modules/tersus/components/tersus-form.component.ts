import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { Dock } from '@app/core/models/gen/dock';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { Kbli } from '@app/core/models/gen/kbli';
import { LayananType } from '@app/core/models/gen/layananType';
import { Port } from '@app/core/models/gen/port';
import { Region } from '@app/core/models/gen/region';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { Terminal } from '@app/core/models/gen/terminal';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDock } from '@app/core/models/gen/tersusDock';
import { TersusDocument } from '@app/core/models/gen/tersusDocument';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { TersusEnabledProperty } from '@app/core/models/gen/tersusEnabledProperty';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { PortService } from '@app/core/services/sehati/port.service';
import { RegionService } from '@app/core/services/sehati/region.service';
import { SatuanKerjaService } from '@app/core/services/sehati/satuanKerja.service';
import { TerminalService } from '@app/core/services/sehati/terminal.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { documentUpload, documentUploadRemove, } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { ReplaySubject, Subject, debounceTime, filter, takeUntil } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-tersus-form',
  templateUrl: './tersus-form.component.html',
  styleUrls: ['./tersus-form.component.less'],
})
export class TersusFormComponent implements OnInit, OnDestroy, OnChanges {
  @Input() tersusForm: FormGroup;
  @Input() tersusEnabledProperty: number = TersusEnabledProperty.None;
  @Input() layananType: LayananType;
  @Input() documentTypes: TersusDocumentType[];
  @Input() requiredDocumentTypes: TersusDocumentType[] = [];
  @Input() update$: Subject<Tersus>;
  @Output() setupDone: EventEmitter<boolean> = new EventEmitter();

  destroyed$: Subject<void> = new Subject();
  updateDestroyed$: Subject<void> = new Subject();
  portSearch$: ReplaySubject<string> = new ReplaySubject(1);
  terminalSearch$: ReplaySubject<string> = new ReplaySubject(1);
  portAuthoritySearch$: ReplaySubject<string> = new ReplaySubject(1);
  navigationDistrictSearch$: ReplaySubject<string> = new ReplaySubject(1);
  regionSearch$: ReplaySubject<string> = new ReplaySubject(1);
  projectRegionSearch$: ReplaySubject<string> = new ReplaySubject(1);

  ports: Port[] = [];
  terminals: Terminal[] = [];
  portAuthorities: SatuanKerja[] = [];
  navigationDistricts: SatuanKerja[] = [];
  regions: Region[] = [];
  projectRegions: Region[] = [];

  uploadConfigurations: DocumentUploadConfiguration<TersusDocumentType>[];

  TersusEnabledProperty = TersusEnabledProperty;

  constructor(
    private portService: PortService,
    private terminalService: TerminalService,
    private regionService: RegionService,
    private satuanKerjaService: SatuanKerjaService,
    private tersusService: TersusService
  ) { }

  ngOnInit(): void {
    this.setupUpdate();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
    this.updateDestroyed$.next();
    this.updateDestroyed$.complete();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.tersusEnabledProperty &&
      changes.tersusEnabledProperty.currentValue
    ) {
      this.destroyed$.next();

      let tersusEnabledProperty = changes.tersusEnabledProperty.currentValue;
      tersusEnabledProperty & TersusEnabledProperty.TersusLocation &&
        this.setupRegionSearch();
      tersusEnabledProperty & TersusEnabledProperty.ProjectLocation &&
        this.setupProjectRegionSearch();
      tersusEnabledProperty & TersusEnabledProperty.Port &&
        this.setupPortSearch();
      tersusEnabledProperty & TersusEnabledProperty.Port &&
        this.setupTerminalSearch();
      tersusEnabledProperty & TersusEnabledProperty.PortAuthority &&
        this.setupPortAuthoritySearch();
      tersusEnabledProperty & TersusEnabledProperty.NavigationDistrict &&
        this.fetchNavigationDistricts();
      tersusEnabledProperty & TersusEnabledProperty.Document &&
        this.setupUploadConfigurations([]);
      tersusEnabledProperty & TersusEnabledProperty.Dock &&
        this.setupTersusDock(this.tersusForm);
      tersusEnabledProperty & TersusEnabledProperty.Kbli &&
        this.setupTersusKbli(this.tersusForm);
      tersusEnabledProperty & TersusEnabledProperty.TechnicalData &&
        this.setupNegativeValueProperties(this.tersusForm);

      this.toggleTersusProperty(this.tersusForm, tersusEnabledProperty);

      this.setupDone.emit(true);
    }
  }

  get t() {
    return this.tersusForm.controls;
  }

  updateIsSimiliarCommodityValidators(check: boolean): void {
    const {
      nearestSimilarCommodityTersusCompany,
      nearestSimilarCommodityTersusDistance
    } = this.tersusForm.controls;

    if (check) {
      nearestSimilarCommodityTersusCompany.setValue(null);
      nearestSimilarCommodityTersusDistance.setValue(null);
      nearestSimilarCommodityTersusCompany.setValidators([Validators.required]);
      nearestSimilarCommodityTersusDistance.setValidators([Validators.required]);
    } else {
      nearestSimilarCommodityTersusCompany.setValue('TIDAK ADA');
      nearestSimilarCommodityTersusDistance.setValue(0);
      nearestSimilarCommodityTersusCompany.clearValidators();
      nearestSimilarCommodityTersusDistance.clearValidators();
    }
  }

  updateIsPublicInterestValidators(check: boolean): void {
    const {
      nearestPublicInterestTersusCompany,
      nearestPublicInterestTersusDistance
    } = this.tersusForm.controls;

    if (check) {
      nearestPublicInterestTersusCompany.setValue(null);
      nearestPublicInterestTersusDistance.setValue(null);
      nearestPublicInterestTersusCompany.setValidators([Validators.required]);
      nearestPublicInterestTersusDistance.setValidators([Validators.required]);
    } else {
      nearestPublicInterestTersusCompany.setValue('TIDAK ADA');
      nearestPublicInterestTersusDistance.setValue(0);
      nearestPublicInterestTersusCompany.clearValidators();
      nearestPublicInterestTersusDistance.clearValidators();
    }
  }

  setupTersusDock(form: FormGroup): void {
    // Transform docks to tersus docks
    form
      .get('docks')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((docks: Dock[]) => {
        let tersusDocks: TersusDock[] = docks.map((e) => {
          return {
            dock: e,
            fkDockId: e.id,
            fkTersusId: form.get('id').value,
          };
        });

        form.get('tersusDocks').patchValue(tersusDocks as any);
      });

    // Disable custom properties to prevent sending to server
    form.get('docks').disable();
  }

  setupTersusKbli(form: FormGroup): void {
    // Transform kblis to tersus kblis
    form
      .get('kblis')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((kblis: Kbli[]) => {
        let tersusKblis: TersusKbli[] = kblis.map((e) => {
          return {
            kbli: e,
            fkKbliId: e.id,
            fkTersusId: form.get('id').value,
          };
        });

        form.get('tersusKblis').patchValue(tersusKblis as any);
      });

    // Disable custom properties to prevent sending to server
    form.get('kblis').disable();
  }

  setupNegativeValueProperties(form: FormGroup): void {
    form
      .get('poolDepth')
      .valueChanges.pipe(
        filter((value) => value !== null && value !== undefined),
        takeUntil(this.destroyed$)
      )
      .subscribe((poolDepth) => {
        setTimeout(
          () =>
            form
              .get('poolDepth')
              .patchValue(0 - Math.abs(poolDepth), { emitEvent: false }),
          0
        );
      });

    form
      .get('channelDepth')
      .valueChanges.pipe(
        filter((value) => value !== null && value !== undefined),
        takeUntil(this.destroyed$)
      )
      .subscribe((channelDepth) => {
        setTimeout(
          () =>
            form
              .get('channelDepth')
              .patchValue(0 - Math.abs(channelDepth), { emitEvent: false }),
          0
        );
      });
  }

  serializeTersusDockCustomProperty(tersus: Tersus, form: FormGroup): void {
    tersus.tersusDocks &&
      form.get('docks').setValue(
        tersus.tersusDocks.map((e) => e.dock),
        { emitEvent: false }
      );
  }

  serializeTersusKbliCustomProperty(tersus: Tersus, form: FormGroup): void {
    tersus.tersusKblis &&
      form.get('kblis').setValue(
        tersus.tersusKblis.map((e) => e.kbli),
        { emitEvent: false }
      );
  }

  setupPortSearch(): void {
    this.portSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = { isActive: true, queryType: 'region' };
        if (keywords) query.keywords = keywords;

        this.portService.getAllAsync(query).subscribe((ports) => {
          this.ports = ports;
        });
      });
  }

  setupTerminalSearch(): void {
    this.terminalSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let portId = this.tersusForm.get('fkPortId').value;
        let query: Query = { queryType: 'complete' };

        if (portId && portId !== '000')
          // MAGIC STRING FOR NO PORT
          query.portId = portId;
        if (keywords) query.keywords = keywords;

        this.terminalService.getAllAsync(query).subscribe((terminals) => {
          this.terminals = terminals;
        });
      });
  }

  setupPortAuthoritySearch(): void {
    this.portAuthoritySearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        this.satuanKerjaService
          .getAllAsync({
            category: 'port-authority',
            isActive: true,
            keywords: keywords,
          })
          .subscribe((portAuthorities) => {
            this.portAuthorities = portAuthorities;
          });
      });
  }

  setupRegionSearch(): void {
    this.regionSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = {
          types: [4],
          complete: true,
          queryType: 'complete',
        };
        if (keywords) query.keywords = keywords;

        this.regionService.getAllAsync(query).subscribe((regions) => {
          this.regions = regions;
        });
      });
  }

  setupProjectRegionSearch(): void {
    this.projectRegionSearch$
      .pipe(debounceTime(DEBOUNCE_TIME), takeUntil(this.destroyed$))
      .subscribe((keywords) => {
        let query: Query = {
          types: [4],
          complete: true,
          queryType: 'complete',
        };
        if (keywords) query.keywords = keywords;

        this.regionService.getAllAsync(query).subscribe((regions) => {
          this.projectRegions = regions;
        });
      });
  }

  setupUploadConfigurations(documents: TersusDocument[]): void {
    this.uploadConfigurations = getTersusDocumentConfigurations(
      this.tersusService,
      documents,
      this.documentTypes
    );

    this.requiredDocumentTypes.forEach((documentType) => {
      let config = this.uploadConfigurations.find(
        (e) => e.documentType === documentType
      );

      if (config) {
        config.isRequired = true;
      }
    });
  }

  fetchNavigationDistricts(): void {
    this.satuanKerjaService
      .getAllAsync({ category: 'navigation-district', isActive: true })
      .subscribe((navigationDistricts) => {
        this.navigationDistricts = navigationDistricts;
      });
  }

  onSearchPortAuthority(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portAuthoritySearch$.next(keywords);
  }

  onSearchNavigationDistrict(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.navigationDistrictSearch$.next(keywords);
  }

  onSearchPort(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.portSearch$.next(keywords);
  }

  onSearchTerminal(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.terminalSearch$.next(keywords);
  }

  onSearchRegion(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.regionSearch$.next(keywords);
  }

  onSearchProjectRegion(keywords: string): void {
    if (!keywords || keywords.length < 3) {
      return;
    }

    this.projectRegionSearch$.next(keywords);
  }

  onKblisChange(kblis: Kbli[]): void {
    this.tersusForm.get('kblis').patchValue(kblis);
  }

  onDocksChange(docks: Dock[]): void {
    this.tersusForm.get('docks').patchValue(docks);
  }

  onLandWorkAreasChange(coordinates: ICoordinate[]): void {
    this.tersusForm.get('landWorkAreas').patchValue(coordinates);
  }

  onWaterWorkAreasChange(coordinates: ICoordinate[]): void {
    this.tersusForm.get('waterWorkAreas').patchValue(coordinates);
  }

  onPortInterestAreasChange(coordinates: ICoordinate[]): void {
    this.tersusForm.get('portInterestAreas').patchValue(coordinates);
  }

  onBreakWaterCoordinatesChange(coordinates: ICoordinate[]): void {
    this.tersusForm.get('breakWaterCoordinates').patchValue(coordinates);
  }

  onFacilitiesChange(facilities: string[]): void {
    this.tersusForm.get('facilities').patchValue(facilities);
  }

  onSbnpFacilitiesChange(facilities: string[]): void {
    this.tersusForm.get('sbnpFacilities').patchValue(facilities);
  }

  onOtherTechnicalDataChange(data: string[]): void {
    this.tersusForm.get('otherTechnicalData').patchValue(data);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<TersusDocumentType>
  ): void {
    documentUpload<TersusDocument, TersusDocumentType>(
      this.tersusForm,
      document,
      config
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<TersusDocument>(this.tersusForm, upload);
  }

  onDocumentAdd(config: DocumentUploadConfiguration<TersusDocumentType>): void {
    let lastConfigIndex = this.uploadConfigurations
      .map((e) => e.documentType)
      .lastIndexOf(config.documentType);
    let newConfig = {
      ...config,
      id: uuidv4(),
      data: null,
      canAdd: false,
      canRemove: true,
    };
    this.uploadConfigurations.splice(lastConfigIndex + 1, 0, newConfig);
  }

  onDocumentRemove(
    config: DocumentUploadConfiguration<TersusDocumentType>
  ): void {
    if (config.data) {
      let tersusDocumentControl = this.tersusForm.get('documents');
      let tersusDocuments: TersusDocument[] = tersusDocumentControl.value;
      tersusDocumentControl.patchValue([
        ...tersusDocuments.filter(
          (e) => e.fkUploadId !== config.data.fkUploadId
        ),
      ]);
    }

    let index = this.uploadConfigurations.findIndex((e) => e.id === config.id);
    this.uploadConfigurations.splice(index, 1);
  }

  toggleTersusProperty(form: FormGroup, tersusEnabledProperty: number): void {
    let toggleControls = (controls: string[], enable: boolean) => {
      controls.forEach((control) => {
        if (enable) {
          form.get(control) && form.get(control).enable({ emitEvent: false });
        } else {
          form.get(control) && form.get(control).disable({ emitEvent: false });
        }
      });
    };

    toggleControls(
      [
        'poolSize',
        'poolDepth',
        'channelLength',
        'channelWidth',
        'channelDepth',
        'otherTechnicalData',
        'distanceFromProject',
      ],
      !!(tersusEnabledProperty & TersusEnabledProperty.TechnicalData)
    );

    toggleControls(
      ['sbnpFacilities'],
      !!(tersusEnabledProperty & TersusEnabledProperty.SbnpFacilities)
    );

    toggleControls(
      ['address', 'fkRegionId'],
      !!(tersusEnabledProperty & TersusEnabledProperty.TersusLocation)
    );

    toggleControls(
      ['projectAddress', 'fkProjectRegionId'],
      !!(tersusEnabledProperty & TersusEnabledProperty.ProjectLocation)
    );

    toggleControls(
      [
        'distanceToPort',
        'northBorder',
        'westBorder',
        'southBorder',
        'eastBorder',
      ],
      !!(tersusEnabledProperty & TersusEnabledProperty.TersusPlan)
    );

    toggleControls(
      [
        'nearestSimilarCommodityTersusCompany',
        'nearestSimilarCommodityTersusDistance',
        'nearestPublicInterestTersusCompany',
        'nearestPublicInterestTersusDistance',
      ],
      !!(tersusEnabledProperty & TersusEnabledProperty.NearestTersus)
    );

    toggleControls(
      ['fkPortAuthorityId'],
      !!(tersusEnabledProperty & TersusEnabledProperty.PortAuthority)
    );

    toggleControls(
      ['fkNavigationDistrictId'],
      !!(tersusEnabledProperty & TersusEnabledProperty.NavigationDistrict)
    );

    toggleControls(
      ['fkPortId', 'fkTerminalId'],
      !!(tersusEnabledProperty & TersusEnabledProperty.Port)
    );

    toggleControls(
      ['docks', 'tersusDocks'],
      !!(tersusEnabledProperty & TersusEnabledProperty.Dock)
    );

    toggleControls(
      ['kblis', 'tersusKblis'],
      !!(tersusEnabledProperty & TersusEnabledProperty.Kbli)
    );

    toggleControls(
      ['waterWorkAreas'],
      !!(tersusEnabledProperty & TersusEnabledProperty.WaterWorkArea)
    );

    toggleControls(
      ['documents'],
      !!(tersusEnabledProperty & TersusEnabledProperty.Document)
    );

    toggleControls(
      ['number', 'permitNumber', 'permitDate', 'permitExpiredDate'],
      !!(tersusEnabledProperty & TersusEnabledProperty.Permit)
    );
  }

  setupUpdate(): void {
    this.update$ &&
      this.update$
        .pipe(takeUntil(this.updateDestroyed$))
        .subscribe((tersus) => {
          if (this.tersusEnabledProperty & TersusEnabledProperty.TersusLocation) {
            this.regions = tersus.region ? [tersus.region] : [];
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.ProjectLocation) {
            this.projectRegions = tersus.projectRegion ? [tersus.projectRegion] : [];
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.Port) {
            this.ports = tersus.port ? [tersus.port] : [];
            this.terminals = tersus.terminal ? [tersus.terminal] : [];
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.PortAuthority) {
            this.portAuthorities = tersus.portAuthority ? [tersus.portAuthority] : [];
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.NearestTersus) {
            this.tersusForm.get('nearestSimilarCommodityTersusCompany').setValidators([Validators.required]);
            this.tersusForm.get('nearestSimilarCommodityTersusDistance').setValidators([Validators.required]);
            this.tersusForm.get('nearestPublicInterestTersusCompany').setValidators([Validators.required]);
            this.tersusForm.get('nearestPublicInterestTersusDistance').setValidators([Validators.required]);
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.Document) {
            this.setupUploadConfigurations(tersus.documents);
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.Dock) {
            this.serializeTersusDockCustomProperty(tersus, this.tersusForm);
          }
          if (this.tersusEnabledProperty & TersusEnabledProperty.Kbli) {
            this.serializeTersusKbliCustomProperty(tersus, this.tersusForm);
          }
        });
  }
}
