import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { Dock } from '@app/core/models/gen/dock';
import { ICoordinate } from '@app/core/models/gen/iCoordinate';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { Kbli } from '@app/core/models/gen/kbli';
import { LayananType } from '@app/core/models/gen/layananType';
import { Port } from '@app/core/models/gen/port';
import { Region } from '@app/core/models/gen/region';
import { SatuanKerja } from '@app/core/models/gen/satuanKerja';
import { Terminal } from '@app/core/models/gen/terminal';
import { Tuks } from '@app/core/models/gen/tuks';
import { TuksDock } from '@app/core/models/gen/tuksDock';
import { TuksDocument } from '@app/core/models/gen/tuksDocument';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { TuksEnabledProperty } from '@app/core/models/gen/tuksEnabledProperty';
import { TuksKbli } from '@app/core/models/gen/tuksKbli';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { PortService } from '@app/core/services/sehati/port.service';
import { RegionService } from '@app/core/services/sehati/region.service';
import { SatuanKerjaService } from '@app/core/services/sehati/satuanKerja.service';
import { TerminalService } from '@app/core/services/sehati/terminal.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { documentUpload, documentUploadRemove } from '@app/modules/shared-layanan/components/document-upload/document-upload.helper';
import { Observable, ReplaySubject, Subject, debounceTime, filter, takeUntil, } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

const DEBOUNCE_TIME = 300;

@Component({
  selector: 'app-tuks-form',
  templateUrl: './tuks-form.component.html',
  styleUrls: ['./tuks-form.component.less'],
})
export class TuksFormComponent implements OnInit, OnDestroy, OnChanges {
  @Input() tuksForm: FormGroup;
  @Input() tuksEnabledProperty: number = TuksEnabledProperty.None;
  @Input() layananType: LayananType;
  @Input() documentTypes: TuksDocumentType[];
  @Input() requiredDocumentTypes: TuksDocumentType[] = [];
  @Input() update$: Subject<Tuks>;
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

  uploadConfigurations: DocumentUploadConfiguration<TuksDocumentType>[];

  TuksEnabledProperty = TuksEnabledProperty;

  constructor(
    private portService: PortService,
    private terminalService: TerminalService,
    private regionService: RegionService,
    private satuanKerjaService: SatuanKerjaService,
    private tuksService: TuksService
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
      changes.tuksEnabledProperty &&
      changes.tuksEnabledProperty.currentValue
    ) {
      this.destroyed$.next();

      let tuksEnabledProperty = changes.tuksEnabledProperty.currentValue;
      tuksEnabledProperty & TuksEnabledProperty.TuksLocation &&
        this.setupRegionSearch();
      tuksEnabledProperty & TuksEnabledProperty.ProjectLocation &&
        this.setupProjectRegionSearch();
      tuksEnabledProperty & TuksEnabledProperty.Port && this.setupPortSearch();
      tuksEnabledProperty & TuksEnabledProperty.Port &&
        this.setupTerminalSearch();
      tuksEnabledProperty & TuksEnabledProperty.PortAuthority &&
        this.setupPortAuthoritySearch();
      tuksEnabledProperty & TuksEnabledProperty.NavigationDistrict &&
        this.fetchNavigationDistricts();
      tuksEnabledProperty & TuksEnabledProperty.Document &&
        this.setupUploadConfigurations([]);
      tuksEnabledProperty & TuksEnabledProperty.Dock &&
        this.setupTuksDock(this.tuksForm);
      tuksEnabledProperty & TuksEnabledProperty.Kbli &&
        this.setupTuksKbli(this.tuksForm);
      tuksEnabledProperty & TuksEnabledProperty.TechnicalData &&
        this.setupNegativeValueProperties(this.tuksForm);
      this.toggleTuksProperty(this.tuksForm, tuksEnabledProperty);
      this.setupDone.emit(true);
    }
  }

  get t() {
    return this.tuksForm.controls;
  }

  updateIsSimiliarCommodityValidators(check: boolean): void {
    const {
      nearestSimilarCommodityTuksCompany,
      nearestSimilarCommodityTuksDistance
    } = this.tuksForm.controls;

    if (check) {
      nearestSimilarCommodityTuksCompany.setValue(null);
      nearestSimilarCommodityTuksDistance.setValue(null);
      nearestSimilarCommodityTuksCompany.setValidators([Validators.required]);
      nearestSimilarCommodityTuksDistance.setValidators([Validators.required]);
    } else {
      nearestSimilarCommodityTuksCompany.setValue('TIDAK ADA');
      nearestSimilarCommodityTuksDistance.setValue(0);
      nearestSimilarCommodityTuksCompany.clearValidators();
      nearestSimilarCommodityTuksDistance.clearValidators();
    }
  }

  updateIsPublicInterestValidators(check: boolean): void {
    const {
      nearestPublicInterestTuksCompany,
      nearestPublicInterestTuksDistance
    } = this.tuksForm.controls;

    if (check) {
      nearestPublicInterestTuksCompany.setValue(null);
      nearestPublicInterestTuksDistance.setValue(null);
      nearestPublicInterestTuksCompany.setValidators([Validators.required]);
      nearestPublicInterestTuksDistance.setValidators([Validators.required]);
    } else {
      nearestPublicInterestTuksCompany.setValue('TIDAK ADA');
      nearestPublicInterestTuksDistance.setValue(0);
      nearestPublicInterestTuksCompany.clearValidators();
      nearestPublicInterestTuksDistance.clearValidators();
    }
  }

  setupTuksDock(form: FormGroup): void {
    // Transform docks to tuks docks
    form
      .get('docks')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((docks: Dock[]) => {
        let tuksDocks: TuksDock[] = docks.map((e) => {
          return {
            dock: e,
            fkDockId: e.id,
            fkTuksId: form.get('id').value,
          };
        });

        form.get('tuksDocks').patchValue(tuksDocks as any);
      });

    // Disable custom properties to prevent sending to server
    form.get('docks').disable();
  }

  setupTuksKbli(form: FormGroup): void {
    // Transform kblis to tuks kblis
    form
      .get('kblis')
      .valueChanges.pipe(takeUntil(this.destroyed$))
      .subscribe((kblis: Kbli[]) => {
        let tuksKblis: TuksKbli[] = kblis.map((e) => {
          return {
            kbli: e,
            fkKbliId: e.id,
            fkTuksId: form.get('id').value,
          };
        });

        form.get('tuksKblis').patchValue(tuksKblis as any);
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

  serializeTuksDockCustomProperty(tuks: Tuks, form: FormGroup): void {
    tuks.tuksDocks &&
      form.get('docks').setValue(
        tuks.tuksDocks.map((e) => e.dock),
        { emitEvent: false }
      );
  }

  serializeTuksKbliCustomProperty(tuks: Tuks, form: FormGroup): void {
    tuks.tuksKblis &&
      form.get('kblis').setValue(
        tuks.tuksKblis.map((e) => e.kbli),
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
        let portId = this.tuksForm.get('fkPortId').value;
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

  setupUploadConfigurations(documents: TuksDocument[]): void {
    this.uploadConfigurations = getTuksDocumentConfigurations(
      this.tuksService,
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
    this.tuksForm.get('kblis').patchValue(kblis);
  }

  onDocksChange(docks: Dock[]): void {
    this.tuksForm.get('docks').patchValue(docks);
  }

  onBreakWaterCoordinatesChange(coordinates: ICoordinate[]): void {
    this.tuksForm.get('breakWaterCoordinates').patchValue(coordinates);
  }

  onFacilitiesChange(facilities: string[]): void {
    this.tuksForm.get('facilities').patchValue(facilities);
  }

  onSbnpFacilitiesChange(facilities: string[]): void {
    this.tuksForm.get('sbnpFacilities').patchValue(facilities);
  }

  onOtherTechnicalDataChange(data: string[]): void {
    this.tuksForm.get('otherTechnicalData').patchValue(data);
  }

  onDocumentUpload(
    document: ILayananDocument,
    config: DocumentUploadConfiguration<TuksDocumentType>
  ): void {
    documentUpload<TuksDocument, TuksDocumentType>(
      this.tuksForm,
      document,
      config
    );
  }

  onDocumentUploadRemove(upload: Upload): void {
    documentUploadRemove<TuksDocument>(this.tuksForm, upload);
  }

  onDocumentAdd(config: DocumentUploadConfiguration<TuksDocumentType>): void {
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
    config: DocumentUploadConfiguration<TuksDocumentType>
  ): void {
    if (config.data) {
      let tuksDocumentControl = this.tuksForm.get('documents');
      let tuksDocuments: TuksDocument[] = tuksDocumentControl.value;
      tuksDocumentControl.patchValue([
        ...tuksDocuments.filter((e) => e.fkUploadId !== config.data.fkUploadId),
      ]);
    }

    let index = this.uploadConfigurations.findIndex((e) => e.id === config.id);
    this.uploadConfigurations.splice(index, 1);
  }

  toggleTuksProperty(form: FormGroup, tuksEnabledProperty: number): void {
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
      !!(tuksEnabledProperty & TuksEnabledProperty.TechnicalData)
    );

    toggleControls(
      ['sbnpFacilities'],
      !!(tuksEnabledProperty & TuksEnabledProperty.SbnpFacilities)
    );

    toggleControls(
      ['address', 'fkRegionId'],
      !!(tuksEnabledProperty & TuksEnabledProperty.TuksLocation)
    );

    toggleControls(
      ['projectAddress', 'fkProjectRegionId'],
      !!(tuksEnabledProperty & TuksEnabledProperty.ProjectLocation)
    );

    toggleControls(
      [
        'distanceToPort',
        'northBorder',
        'westBorder',
        'southBorder',
        'eastBorder',
      ],
      !!(tuksEnabledProperty & TuksEnabledProperty.TuksPlan)
    );

    toggleControls(
      [
        'nearestSimilarCommodityTuksCompany',
        'nearestSimilarCommodityTuksDistance',
        'nearestPublicInterestTuksCompany',
        'nearestPublicInterestTuksDistance',
      ],
      !!(tuksEnabledProperty & TuksEnabledProperty.NearestTuks)
    );

    toggleControls(
      ['fkPortAuthorityId'],
      !!(tuksEnabledProperty & TuksEnabledProperty.PortAuthority)
    );

    toggleControls(
      ['fkNavigationDistrictId'],
      !!(tuksEnabledProperty & TuksEnabledProperty.NavigationDistrict)
    );

    toggleControls(
      ['fkPortId', 'fkTerminalId'],
      !!(tuksEnabledProperty & TuksEnabledProperty.Port)
    );

    toggleControls(
      ['docks', 'tuksDocks'],
      !!(tuksEnabledProperty & TuksEnabledProperty.Dock)
    );

    toggleControls(
      ['kblis', 'tuksKblis'],
      !!(tuksEnabledProperty & TuksEnabledProperty.Kbli)
    );

    toggleControls(
      ['documents'],
      !!(tuksEnabledProperty & TuksEnabledProperty.Document)
    );

    toggleControls(
      ['number', 'permitNumber', 'permitDate', 'permitExpiredDate'],
      !!(tuksEnabledProperty & TuksEnabledProperty.Permit)
    );
  }

  setupUpdate(): void {
    this.update$ &&
      this.update$.pipe(takeUntil(this.updateDestroyed$)).subscribe((tuks) => {
        if (this.tuksEnabledProperty & TuksEnabledProperty.TuksLocation) {
          this.regions = tuks.region ? [tuks.region] : [];
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.ProjectLocation) {
          this.projectRegions = tuks.projectRegion ? [tuks.projectRegion] : [];
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.Port) {
          this.ports = tuks.port ? [tuks.port] : [];
          this.terminals = tuks.terminal ? [tuks.terminal] : [];
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.PortAuthority) {
          this.portAuthorities = tuks.portAuthority ? [tuks.portAuthority] : [];
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.NearestTuks) {
          this.tuksForm.get('nearestSimilarCommodityTuksCompany').setValidators([Validators.required]);
          this.tuksForm.get('nearestSimilarCommodityTuksDistance').setValidators([Validators.required]);
          this.tuksForm.get('nearestPublicInterestTuksCompany').setValidators([Validators.required]);
          this.tuksForm.get('nearestPublicInterestTuksDistance').setValidators([Validators.required]);
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.Document) {
          this.setupUploadConfigurations(tuks.documents);
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.Dock) {
          this.serializeTuksDockCustomProperty(tuks, this.tuksForm);
        }
        if (this.tuksEnabledProperty & TuksEnabledProperty.Kbli) {
          this.serializeTuksKbliCustomProperty(tuks, this.tuksForm);
        }
      });
  }
}
