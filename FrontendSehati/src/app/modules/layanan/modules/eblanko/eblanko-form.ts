import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { EblankoBerthingLocation } from "@app/core/models/gen/eblankoBerthingLocation";
import { EblankoCargoClassification } from "@app/core/models/gen/eblankoCargoClassification";
import { EblankoCargoDestinationType } from "@app/core/models/gen/eblankoCargoDestinationType";
import { EblankoCargoServiceType } from "@app/core/models/gen/eblankoCargoServiceType";
import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { EblankoCompanyType } from "@app/core/models/gen/eblankoCompanyType";
import { EblankoDocumentType } from "@app/core/models/gen/eblankoDocumentType";
import { EblankoPortType } from "@app/core/models/gen/eblankoPortType";
import { EblankoVesselServiceType } from "@app/core/models/gen/eblankoVesselServiceType";
import { documentValidator } from "@app/core/validators/document.validator";

export const EBLANKO_FORM_ATTRIBUTES = {
    vessel: 'vessel',
    cargoService: 'cargoService',
    port: 'port',
    cargoServiceInfos: 'cargoServiceInfos',
    vesselServiceInfos: 'vesselServiceInfos',
    sbnpServiceInfos: 'sbnpServiceInfos',
    equipmentServiceInfos: 'equipmentServiceInfos',
    portOtherServiceInfos: 'portOtherServiceInfos',
    concessionService: 'concessionService',
    concessionServiceInfos: 'concessionServiceInfos',
    vesselTrafficServiceInfos: 'vesselTrafficServiceInfos',
    pupServiceInfos: 'pupServiceInfos',
    pupService: 'pupService',
    berthingContributionService: 'berthingContributionService',
    berthingContributionServiceInfos: 'berthingContributionServiceInfos',
    stevedoringService: 'stevedoringService',
    masterCableService: 'masterCableService',
    stevedoringServiceInfos: 'stevedoringServiceInfos',
    globalService: 'globalService',
    globalServiceInfos: 'globalServiceInfos',
    waterwayUsageServiceInfos: 'waterwayUsageServiceInfos',
}

export const createEblankoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        id: [0, [Validators.required]],
        category: [null, [Validators.required, Validators.min(1)]],
        fkCompanyId: [null, [Validators.required]],
        fkOwnerId: [null, [Validators.required]],
        fkSatuanKerjaId: [null, [Validators.required]],
        submissionDate: [null],
        payment: [null, Validators.required],
        paymentDetails: [],
        documents: [
            [],
            [documentValidator<EblankoDocumentType>([
            ])],
        ],
        companyType: [EblankoCompanyType.User, [Validators.required]],
        businessSubject: [null, [Validators.required]],
        businessSubjectNpwp: [null, [Validators.required, Validators.pattern(/^\d{16}$/)]],
        note: [null, [Validators.required]],

        // CUSTOM PROPERTY
        categories: [[], []],
    });

    return form;
}

export const createEblankoVesselForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        name: [null, [Validators.required]],
        owner: [null, [Validators.required]],
        grossTonnage: [null, [Validators.required]],
        lengthOverall: [null, [Validators.required]],
        portOfOrigin: [null, [Validators.required]],
        portOfDestination: [null, [Validators.required]],
        arrivalDate: [null, [Validators.required]],
        departureDate: [null, [Validators.required]],
        voyageType: [null, Validators.required],
        pkkNumber: [null, Validators.required],
        flag: [null, Validators.required],
        callSign: [null, Validators.required],
    });

    return form;
}

export const createEblankoCargoServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        cargoName: [null, Validators.required],
        stackingStartDate: [null, Validators.required],
        stackingEndDate: [null, Validators.required],
    });

    return form;
}

export const createEblankoBerthingContributionServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
        subCategory: [null, [Validators.required]],
    });

    return form;
}

export const createEblankoMasterCableServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        berthingStartDate: [null, [Validators.required]],
        position: [null, [Validators.required]],
        sentDate: [null, [Validators.required]],
        captainNews: [null, [Validators.required]],
    });

    return form;
}

export const createEblankoPortForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [EblankoPortType.Tersus, [Validators.required]],
        name: [null, [Validators.required]]
    });

    return form;
}

export const createEblankoCargoServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [EblankoCargoServiceType.Dock, [Validators.required]],
        cargoType: [null, [Validators.required]],
        quantity: [0, [Validators.required]],
        unit: [null, [Validators.required]],
        destinationType: [EblankoCargoDestinationType.Export, [Validators.required]],
    });

    return form;
}

export const populateCargoServiceInfos = (eblankoForm: FormGroup, cargoServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.cargoServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    cargoServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            cargoType: new FormControl(info.cargoType),
            quantity: new FormControl(info.quantity),
            unit: new FormControl(info.unit),
            destinationType: new FormControl(info.destinationType),
        }));
    });
}

export const createEblankoVesselServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [EblankoVesselServiceType.Dock, [Validators.required]],
        facility: [null, [Validators.required]],
        visitQuantity: [0, [Validators.required]],
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
    });

    return form;
}

export const populateVesselServiceInfos = (eblankoForm: FormGroup, vesselServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.vesselServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    vesselServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            facility: new FormControl(info.facility),
            visitQuantity: new FormControl(info.visitQuantity),
            startDate: new FormControl(info.startDate),
            endDate: new FormControl(info.endDate),
        }));
    });
}

export const createEblankoSbnpServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        grossTonnage: [0, [Validators.required]],
        unit: [null, [Validators.required]],
    });

    return form;
}

export const populateSbnpServiceInfos = (eblankoForm: FormGroup, sbnpServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.sbnpServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    sbnpServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            grossTonnage: new FormControl(info.grossTonnage),
            unit: new FormControl(info.unit),
        }));
    });
}

export const createEblankoPupServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        quantity: [0, [Validators.required]],
        unit: [null, [Validators.required]],
    });

    return form;
}

export const populatePupServiceInfos = (eblankoForm: FormGroup, pupServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.pupServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    pupServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            quantity: new FormControl(info.quantity),
            unit: new FormControl(info.unit),
        }));
    });
}


export const createEblankoEquipmentServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        description: [null, [Validators.required]],
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
    });

    return form;
}

export const populateEquipmentServiceInfos = (eblankoForm: FormGroup, equipmentServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.equipmentServiceInfos) as FormArray;
    serviceInfosControl.clear();

    equipmentServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            description: new FormControl(info.description),
            startDate: new FormControl(info.startDate),
            endDate: new FormControl(info.endDate),
        }));
    });
}

export const createEblankoPortOtherServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        description: [null, [Validators.required]],
        quantity: [0, [Validators.required]],
        unit: [null, [Validators.required]],
    });

    return form;
}

export const populatePortOtherServiceInfos = (eblankoForm: FormGroup, portOtherServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.portOtherServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    portOtherServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            description: new FormControl(info.description),
            quantity: new FormControl(info.quantity),
            unit: new FormControl(info.unit),
        }));
    });
}


export const createEblankoWaterwayUsageServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        description: [null, [Validators.required]],
        quantity: [0, [Validators.required]],
        unit: [null, [Validators.required]],
    });

    return form;
}

export const populateWaterwayUsageServiceInfos = (eblankoForm: FormGroup, waterwayUsageServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.waterwayUsageServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    waterwayUsageServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            description: new FormControl(info.description),
            quantity: new FormControl(info.quantity),
            unit: new FormControl(info.unit),
        }));
    });
}

export const createEblankoConcessionServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
        legalEntityName: [null, [Validators.required]],
        legalEntityNpwp: [null, [Validators.required]],
        legalEntityAddress: [null, [Validators.required]],
    });

    return form;
}


export const createEblankoGlobalServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        payerName: [null, [Validators.required]],
        payerNpwp: [null, [Validators.required]],
        payerPhoneNumber: [null, [Validators.required]],
        payerAddress: [null, [Validators.required]],
    });

    return form;
}

export const createEblankoConcessionServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        grossIncome: [null, [Validators.required]],
        unit: [null, [Validators.required]],
    });

    return form;
}

export const populateConcessionServiceInfos = (eblankoForm: FormGroup, concessionServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.concessionServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    concessionServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            grossIncome: new FormControl(info.grossIncome),
            unit: new FormControl(info.unit),
        }));
    });
}

export const createEblankoVesselTrafficServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        type: [null, [Validators.required]],
        vesselQuantity: [0, [Validators.required]],
        unit: [null, [Validators.required]],
    });

    return form;
}

export const populateVesselTrafficServiceInfos = (eblankoForm: FormGroup, vesselTrafficServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.vesselTrafficServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    vesselTrafficServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            type: new FormControl(info.type),
            vesselQuantity: new FormControl(info.vesselQuantity),
            unit: new FormControl(info.unit),
        }));
    });
}

export const createEblankoPupServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        fkPupId: [null, [Validators.required]]
    });

    return form;
}

export const createEblankoBerthingContributionServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        vesselName: [null, [Validators.required]],
        shipName: [null, [Validators.required]],
        noInvoice: [null, [Validators.required]],
        noPKK: [null, [Validators.required]],
        entryTime: [null, [Validators.required]],
        exitTime: [null, [Validators.required]],
        totalManeuver: [null, [Validators.required]],
        agent: [null, [Validators.required]],
        lengthOverall: [0, [Validators.required]],
        grossTonnage: [0, [Validators.required]],
        country: [null, [Validators.required]],
        destinationType: [null, [Validators.required]],
        fee: [null, [Validators.required]],
        fivePercentFee: [null, [Validators.required]],
    });

    return form;
}

export const populateBerthingContributionServiceInfos = (eblankoForm: FormGroup, berthingContributionServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.berthingContributionServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    berthingContributionServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            vesselName: new FormControl(info.vesselName),
            shipName: new FormControl(info.shipName),
            noInvoice: new FormControl(info.noInvoice),
            noPKK: new FormControl(info.noPKK),
            entryTime: new FormControl(info.entryTime),
            exitTime: new FormControl(info.exitTime),
            totalManeuver: new FormControl(info.totalManeuver),
            agent: new FormControl(info.agent),
            lengthOverall: new FormControl(info.lengthOverall),
            grossTonnage: new FormControl(info.grossTonnage),
            country: new FormControl(info.country),
            destinationType: new FormControl(info.destinationType),
            fee: new FormControl(info.fee),
            fivePercentFee: new FormControl(info.fivePercentFee),
        }));
    });
}


export const createEblankoGlobalServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        vehicleType: [null],
        ticketNumber: [null, [Validators.required]],
        category: [null, [Validators.required]],
        entryTime: [null],
        exitTime: [null],
        parkingFee: [null, [Validators.required]],
        fivePercentParkingFee: [null, [Validators.required]],
    });

    return form;
}

export const populateGlobalServiceInfos = (eblankoForm: FormGroup, ServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.globalServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    ServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            vehicleType: new FormControl(info.vehicleType),
            ticketNumber: new FormControl(info.ticketNumber),
            category: new FormControl(info.category),
            entryTime: new FormControl(info.entryTime),
            exitTime: new FormControl(info.exitTime),
            parkingFee: new FormControl(info.parkingFee),
            fivePercentParkingFee: new FormControl(info.fivePercentParkingFee),
        }));
    });
}


export const createEblankoStevedoringServiceForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        startDate: [null, [Validators.required]],
        endDate: [null, [Validators.required]],
        berthingLocation: [EblankoBerthingLocation.ShipToShip, [Validators.required]],
    });

    return form;
}

export const createEblankoStevedoringServiceInfoForm = (formBuilder: FormBuilder) => {
    let form = formBuilder.group({
        cargoClassification: [EblankoCargoClassification.LiquidBulk, [Validators.required]],
        cargoName: [null, [Validators.required]],
        cargoQuantity: [0, [Validators.required]],
        workerQuantity: [null, [Validators.required]],
        equipment: [null, [Validators.required]],
        isLoading: [false, [Validators.required]],
    });

    return form;
}

export const populateStevedoringServiceInfos = (eblankoForm: FormGroup, stevedoringServiceInfos: any[]): void => {
    const serviceInfosControl = eblankoForm.get(EBLANKO_FORM_ATTRIBUTES.stevedoringServiceInfos) as FormArray;
    serviceInfosControl.clear(); // Clear existing entries

    stevedoringServiceInfos.forEach(info => {
        serviceInfosControl.push(new FormGroup({
            cargoClassification: new FormControl(info.cargoClassification),
            cargoName: new FormControl(info.cargoName),
            cargoQuantity: new FormControl(info.cargoQuantity),
            workerQuantity: new FormControl(info.workerQuantity),
            equipment: new FormControl(info.equipment),
            isLoading: new FormControl(info.isLoading),
        }));
    });
}

export const EnableAllEBlankoProperty =
    EblankoCategory.JasaAlat |
    EblankoCategory.JasaBarang |
    EblankoCategory.JasaKapal |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKepelabuhananLainnya |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaKonsesi |
    EblankoCategory.JasaPerkapalanDanKepelautan |
    EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal
    EblankoCategory.JasaPenggunaanPerairan


export const hasVessel =
    EblankoCategory.JasaKapal |
    EblankoCategory.JasaBongkarMuat |
    EblankoCategory.JasaBarang |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaPerkapalanDanKepelautan |
    EblankoCategory.JasaMasterKabel


export const hasCargoService = EblankoCategory.JasaBarang

export const hasPort = EnableAllEBlankoProperty;

export const hasCargoServiceInfo = EblankoCategory.JasaBarang
export const hasVesselServiceInfo = EblankoCategory.JasaKapal
export const hasSbnpServiceInfo = EblankoCategory.JasaKenavigasianUangRambu
export const hasEquipmentServiceInfo = EblankoCategory.JasaAlat
export const hasPortOtherServiceInfo = EblankoCategory.JasaKepelabuhananLainnya
export const hasConcessionService = EblankoCategory.JasaKonsesi
export const hasConcessionServiceInfo = EblankoCategory.JasaKonsesi
export const hasVesselTrafficServiceInfo = EblankoCategory.JasaKenavigasianVesselTrafficService
export const hasPupServiceInfo = EblankoCategory.JasaPerkapalanDanKepelautan
export const hasWaterwayUsageServiceInfo = EblankoCategory.JasaPenggunaanPerairan

export const hasVesselOwner = EblankoCategory.JasaKapal |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaBongkarMuat

export const hasVesselGrossTonnage = EblankoCategory.JasaBongkarMuat |
    EblankoCategory.JasaKapal |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaPerkapalanDanKepelautan |
    EblankoCategory.JasaMasterKabel

export const hasVesselLengthOverall = EblankoCategory.JasaKapal |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaPerkapalanDanKepelautan

export const hasVesselVoyageType = EblankoCategory.JasaKapal |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaMasterKabel

export const hasVesselFlag = EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaMasterKabel | EblankoCategory.JasaBongkarMuat

export const hasVesselCallSign = EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaMasterKabel

export const hasVesselPortOfOrigin = EblankoCategory.JasaBarang | EblankoCategory.JasaMasterKabel | EblankoCategory.JasaBongkarMuat
export const hasVesselPortOfDestination = EblankoCategory.JasaMasterKabel

export const hasVesselArrivalDate = EblankoCategory.JasaBarang |
    EblankoCategory.JasaKapal | EblankoCategory.JasaBongkarMuat

export const hasVesselDepartureDate = EblankoCategory.JasaBarang |
    EblankoCategory.JasaKapal

export const hasSubmissionDate = EblankoCategory.JasaKapal |
    EblankoCategory.JasaKenavigasianUangRambu |
    EblankoCategory.JasaKenavigasianVesselTrafficService |
    EblankoCategory.JasaPerkapalanDanKepelautan |
    EblankoCategory.Global |
    EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal

export const hasPupService = EblankoCategory.JasaPerkapalanDanKepelautan

export const hasBerthingContributionService = EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal
export const hasBerthingContributionServiceInfo = EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal

export const hasStevedoringService = EblankoCategory.JasaBongkarMuat
export const hasMasterCableService = EblankoCategory.JasaMasterKabel
export const hasStevedoringServiceInfo = EblankoCategory.JasaBongkarMuat
export const hasGlobalService = EblankoCategory.Global
export const hasGlobalServiceInfo = EblankoCategory.Global
