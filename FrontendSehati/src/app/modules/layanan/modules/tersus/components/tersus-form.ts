import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { TersusEnabledProperty } from "@app/core/models/gen/tersusEnabledProperty";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";

export function createTersusForm(formBuilder: FormBuilder): FormGroup {
  let form = formBuilder.group({
    id: [0, [Validators.required]],

    number: [null, [Validators.required]],
    permitNumber: [null, [Validators.required]],
    permitDate: [null, [Validators.required]],
    permitExpiredDate: [null, [Validators.required]],

    poolSize: [null, [Validators.required]],
    poolDepth: [null, [Validators.required]],
    channelLength: [null, [Validators.required]],
    channelWidth: [null, [Validators.required]],
    channelDepth: [null, [Validators.required]],
    breakWaterSize: [null, []],
    breakWaterConstruction: [null, []],
    otherTechnicalData: [[], []],

    distanceToPort: [null, [Validators.required]],
    westBorder: [null, [Validators.required]],
    eastBorder: [null, [Validators.required]],
    northBorder: [null, [Validators.required]],
    southBorder: [null, [Validators.required]],

    facilities: [[], []],
    sbnpFacilities: [[], []],

    nearestSimilarCommodityTersusCompany: [null, []],
    nearestSimilarCommodityTersusDistance: [null, []],
    nearestPublicInterestTersusCompany: [null, []],
    nearestPublicInterestTersusDistance: [null, []],

    address: [null, [Validators.required]],
    projectAddress: [null, [Validators.required]],
    distanceFromProject: [null, []],

    fkRegionId: [null, [Validators.required]],
    fkProjectRegionId: [null, [Validators.required]],
    fkPortId: [null, [Validators.required]],
    fkTerminalId: [null, []],
    fkPortAuthorityId: [null, [Validators.required]],
    fkNavigationDistrictId: [null, [Validators.required]],
    fkCompanyId: [null, [Validators.required]],
    fkOwnerId: [null, [Validators.required]],

    documents: [[], [documentValidator<TersusDocumentType>([
      TersusDocumentType.NibBerbasisResiko,
      TersusDocumentType.IzinUsaha,
      TersusDocumentType.DokumenHakTanah,
      TersusDocumentType.DokumenLingkunganHidup
    ])]],

    tersusKblis: [[], [ArrayValidators.minLength(1)]],
    tersusDocks: [[], [ArrayValidators.minLength(1)]],
    landWorkAreas: [[], [ArrayValidators.minLengthIfNotEmpty(4)]],
    waterWorkAreas: [[], [ArrayValidators.minLength(4)]],
    portInterestAreas: [[], [ArrayValidators.minLengthIfNotEmpty(4)]],
    breakWaterCoordinates: [[], [ArrayValidators.minLengthIfNotEmpty(4)]],

    // CUSTOM PROPERTY
    docks: [[], [ArrayValidators.minLength(1)]],
    kblis: [[], [ArrayValidators.minLength(1)]],
  });

  return form;
}

export function createTersusFormWithRelation(formBuilder: FormBuilder): FormGroup {
  let form = createTersusForm(formBuilder);
  form.addControl('port', formBuilder.control(null, []));
  form.addControl('terminal', formBuilder.control(null, []));
  form.addControl('region', formBuilder.control(null, []));
  form.addControl('projectRegion', formBuilder.control(null, []));
  form.addControl('portAuthority', formBuilder.control(null, []));
  return form;
}

export function createTersusDocumentForm(formBuilder: FormBuilder): FormGroup {
  let form = formBuilder.group({
    id: [0, [Validators.required]],
    documents: [[], []],
  });

  return form;
}

export function createTersusNavigationDistrictForm(formBuilder: FormBuilder): FormGroup {
  let form = formBuilder.group({
    poolSize: [null, [Validators.required]],
    poolDepth: [null, [Validators.required]],
    channelLength: [null, [Validators.required]],
    channelWidth: [null, [Validators.required]],
    channelDepth: [null, [Validators.required]],
    distanceFromProject: [null, [Validators.required]],
    otherTechnicalData: [null, []],
    sbnpFacilities: [[], [ArrayValidators.minLength(1)]],
  });

  return form;
}

export function createTersusPortAuthorityForm(formBuilder: FormBuilder): FormGroup {
  let form = formBuilder.group({
    nearestSimilarCommodityTersusCompany: [null, []],
    nearestSimilarCommodityTersusDistance: [null, []],
    nearestPublicInterestTersusCompany: [null, []],
    nearestPublicInterestTersusDistance: [null, []],
  });

  return form;
}

export function createTersusTemporaryForm(formBuilder: FormBuilder): FormGroup {
  let form = createTersusForm(formBuilder);
  form.addControl('port', formBuilder.control(null, []));
  form.addControl('terminal', formBuilder.control(null, []));
  form.addControl('region', formBuilder.control(null, []));
  form.addControl('projectRegion', formBuilder.control(null, []));
  form.addControl('portAuthority', formBuilder.control(null, []));
  return form;
}

export const EnableAllTersusProperty = TersusEnabledProperty.Port
  | TersusEnabledProperty.Dock
  | TersusEnabledProperty.BreakWaterArea
  | TersusEnabledProperty.LandWorkArea
  | TersusEnabledProperty.WaterWorkArea
  | TersusEnabledProperty.PortInterestArea
  | TersusEnabledProperty.TechnicalData
  | TersusEnabledProperty.SbnpFacilities
  | TersusEnabledProperty.Facilities
  | TersusEnabledProperty.TersusLocation
  | TersusEnabledProperty.ProjectLocation
  | TersusEnabledProperty.TersusPlan
  | TersusEnabledProperty.NearestTersus
  | TersusEnabledProperty.PortAuthority
  | TersusEnabledProperty.NavigationDistrict
  | TersusEnabledProperty.Document
  | TersusEnabledProperty.Kbli

export const EnableAllTersusPropertyExceptSbnpFacilities = EnableAllTersusProperty ^ TersusEnabledProperty.SbnpFacilities;
export const EnableAllTersusPropertyExceptDocument = EnableAllTersusProperty ^ TersusEnabledProperty.Document;
export const EnableTersusPropertyForTemporary = EnableAllTersusProperty | TersusEnabledProperty.Permit;
export const EnableTersusPropertyForCompany = EnableAllTersusProperty ^ TersusEnabledProperty.SbnpFacilities ^ TersusEnabledProperty.NearestTersus;
export const EnableTersusPropertyForPortAuthority = EnableAllTersusProperty ^ TersusEnabledProperty.SbnpFacilities ^ TersusEnabledProperty.TechnicalData;
export const EnableTersusPropertyForNavigationDistrict = TersusEnabledProperty.SbnpFacilities | TersusEnabledProperty.TechnicalData;
export const EnableTersusPropertyForDocumentOnly = TersusEnabledProperty.Document;





