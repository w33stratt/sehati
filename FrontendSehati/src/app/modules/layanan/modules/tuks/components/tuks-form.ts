import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { TuksEnabledProperty } from "@app/core/models/gen/tuksEnabledProperty";
import { ArrayValidators } from "@app/core/validators/array.validators";
import { documentValidator } from "@app/core/validators/document.validator";

export function createTuksForm(formBuilder: FormBuilder): FormGroup {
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

    nearestSimilarCommodityTuksCompany: [null, []],
    nearestSimilarCommodityTuksDistance: [null, []],
    nearestPublicInterestTuksCompany: [null, []],
    nearestPublicInterestTuksDistance: [null, []],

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

    documents: [[], [documentValidator<TuksDocumentType>([
      TuksDocumentType.NibBerbasisResiko,
      TuksDocumentType.IzinUsaha,
      TuksDocumentType.DokumenHakTanah,
      TuksDocumentType.DokumenLingkunganHidup
    ])]],

    tuksKblis: [[], [ArrayValidators.minLength(1)]],
    tuksDocks: [[], [ArrayValidators.minLength(1)]],
    breakWaterCoordinates: [[], [ArrayValidators.minLengthIfNotEmpty(4)]],

    // CUSTOM PROPERTY
    docks: [[], [ArrayValidators.minLength(1)]],
    kblis: [[], [ArrayValidators.minLength(1)]],
  });

  return form;
}

export function createTuksFormWithRelation(formBuilder: FormBuilder): FormGroup {
  let form = createTuksForm(formBuilder);
  form.addControl('port', formBuilder.control(null, []));
  form.addControl('terminal', formBuilder.control(null, []));
  form.addControl('region', formBuilder.control(null, []));
  form.addControl('projectRegion', formBuilder.control(null, []));
  form.addControl('portAuthority', formBuilder.control(null, []));
  return form;
}

export function createTuksDocumentForm(formBuilder: FormBuilder): FormGroup {
  let form = formBuilder.group({
    id: [0, [Validators.required]],
    documents: [[], []],
  });

  return form;
}

export function createTuksNavigationDistrictForm(formBuilder: FormBuilder): FormGroup {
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

export function createTuksPortAuthorityForm(formBuilder: FormBuilder): FormGroup {
  let form = formBuilder.group({
    nearestSimilarCommodityTuksCompany: [null, []],
    nearestSimilarCommodityTuksDistance: [null, []],
    nearestPublicInterestTuksCompany: [null, []],
    nearestPublicInterestTuksDistance: [null, []],
  });

  return form;
}

export function createTuksTemporaryForm(formBuilder: FormBuilder): FormGroup {
  let form = createTuksForm(formBuilder);
  form.addControl('port', formBuilder.control(null, []));
  form.addControl('terminal', formBuilder.control(null, []));
  form.addControl('region', formBuilder.control(null, []));
  form.addControl('projectRegion', formBuilder.control(null, []));
  form.addControl('portAuthority', formBuilder.control(null, []));
  return form;
}

export const EnableAllTuksProperty = TuksEnabledProperty.Port
  | TuksEnabledProperty.Dock
  | TuksEnabledProperty.BreakWaterArea
  | TuksEnabledProperty.TechnicalData
  | TuksEnabledProperty.SbnpFacilities
  | TuksEnabledProperty.Facilities
  | TuksEnabledProperty.TuksLocation
  | TuksEnabledProperty.ProjectLocation
  | TuksEnabledProperty.TuksPlan
  | TuksEnabledProperty.NearestTuks
  | TuksEnabledProperty.PortAuthority
  | TuksEnabledProperty.NavigationDistrict
  | TuksEnabledProperty.Document
  | TuksEnabledProperty.Kbli

export const EnableAllTuksPropertyExceptSbnpFacilities = EnableAllTuksProperty ^ TuksEnabledProperty.SbnpFacilities;
export const EnableAllTuksPropertyExceptDocument = EnableAllTuksProperty ^ TuksEnabledProperty.Document;
export const EnableTuksPropertyForTemporary = EnableAllTuksProperty | TuksEnabledProperty.Permit;
export const EnableTuksPropertyForCompany = EnableAllTuksProperty ^ TuksEnabledProperty.SbnpFacilities ^ TuksEnabledProperty.NearestTuks;
export const EnableTuksPropertyForPortAuthority = EnableAllTuksProperty ^ TuksEnabledProperty.SbnpFacilities ^ TuksEnabledProperty.TechnicalData;
export const EnableTuksPropertyForNavigationDistrict = TuksEnabledProperty.SbnpFacilities | TuksEnabledProperty.TechnicalData;
export const EnableTuksPropertyForDocumentOnly = TuksEnabledProperty.Document;





